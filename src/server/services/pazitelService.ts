// „Scamly Пазител“: the ringing-call guardian (IDEAS.md #22, BUILD_PLAN 5c).
//
// A separate native Android app (not built here; branch `feature/pazitel-android`)
// watches the phone's call state and classifies every ring into Silent / Unknown /
// Reported / Hidden, all on the phone itself, before she answers. This file is the
// backend half: two small, mostly-read calls the app makes over the SAME paired-
// device session the PWA already uses (it replays the cookies from
// POST /api/pairing/redeem, so there is no new auth system to build or defend):
//
//   lookupNumber()  POST /api/pazitel/lookup-number  "has this number been reported?"
//   sendRingAlert() POST /api/pazitel/ring-alert      "tell the family, maybe"
//
// Security (BUILD_PLAN section 0, "never trust the client"):
//   * the phone never reads the `reports` table itself (RLS lets only moderators
//     select it, migration …000004) — this service asks with the ADMIN client,
//     only after requireRole(["protected"]) has already checked who is calling;
//   * the phone never decides its own rate limit: the "Unknown" tier's 10-minute
//     throttle is enforced here, in the database, exactly like every other limit
//     in rateLimit.ts.
//
// Like checkService.ts and identityCheckService.ts, the outside world comes in one
// `deps` object, so the tests can pass in-memory fakes (dependency injection).

import "server-only";
import { bg } from "@/i18n/bg";
import { ROUTES } from "@/config/routes";
import { getServerEnv } from "@/lib/env";
import type { RingAlertInput } from "@/schemas/pazitel";
import type { Actor } from "@/server/auth/actor";
import { forbidden } from "@/server/http/errors";
import { createRealPushDeps, sendPushToUser } from "@/server/notifications/pushChannel";
import type { PushMessage } from "@/server/notifications/pushSender";
import type { ContactRef } from "@/server/services/alertService";
import { listContacts } from "@/server/repositories/contactsRepository";
import { countApprovedReportsWithHash } from "@/server/repositories/moderationRepository";
import { findPersonById } from "@/server/repositories/personsRepository";
import { hmacSha256 } from "@/server/security/hash";
import {
  databaseHitCounter,
  enforceRateLimit,
  hitRateLimit,
  RATE_LIMITS,
  type HitCounter,
} from "@/server/security/rateLimit";
import type { DbClient } from "@/server/supabase/userClient";

// Everything the service needs from the outside world.
export type PazitelDeps = {
  hashPepper: string;
  hitCounter: HitCounter;
  countApprovedWithHash: (hash: string) => Promise<number>;
  findPersonForCaller: (personId: string) => Promise<{ display_name: string } | null>;
  listContactsForCaller: (personId: string) => Promise<ContactRef[]>;
  // Service role: other users' push subscriptions.
  sendPush: (userId: string, message: PushMessage) => Promise<void>;
};

// The paired phone of the caller (requireRole(["protected"]) runs first; safety net
// in case this service is ever called from the wrong route — same pattern as
// identityCheckService.ts's deviceOf()).
function deviceOf(actor: Actor): { id: string; protectedPersonId: string } {
  if (actor.role !== "protected" || actor.device === null) {
    throw forbidden();
  }
  return actor.device;
}

// A push must never fail the request: the banner on her own phone already did its
// job locally, with or without the family hearing about it. We only log the problem
// (same reasoning as identityCheckService.ts's pushQuietly()).
async function pushQuietly(deps: PazitelDeps, userId: string, message: PushMessage): Promise<void> {
  try {
    await deps.sendPush(userId, message);
  } catch (error) {
    const description = error instanceof Error ? `${error.name}: ${error.message}` : String(error);
    console.error("[pazitel] push failed:", description);
  }
}

function fillText(template: string, values: { [key: string]: string }): string {
  let text = template;
  for (const [key, value] of Object.entries(values)) {
    text = text.replaceAll(`{${key}}`, value);
  }
  return text;
}

// The push text for one tier. {person} = the protected person's name (or a
// fallback when it is somehow unknown); {count} only matters for "reported".
export function ringAlertMessage(
  tier: RingAlertInput["tier"],
  personName: string | null,
  reportCount: number | null,
): PushMessage {
  const person = personName === null || personName.trim() === "" ? bg.pazitel.someone : personName;
  const url = ROUTES.familyAlerts;
  if (tier === "hidden") {
    return {
      title: bg.pazitel.hiddenTitle,
      body: fillText(bg.pazitel.hiddenBody, { person }),
      url,
      tag: "pazitel-hidden",
    };
  }
  if (tier === "reported") {
    const count = reportCount === null ? "" : String(reportCount);
    return {
      title: bg.pazitel.reportedTitle,
      body: fillText(bg.pazitel.reportedBody, { person, count }),
      url,
      tag: "pazitel-reported",
    };
  }
  return {
    title: bg.pazitel.unknownTitle,
    body: fillText(bg.pazitel.unknownBody, { person }),
    url,
    tag: "pazitel-unknown",
  };
}

// ---------------------------------------------------------------------------------
// 1. POST /api/pazitel/lookup-number (phone): "has this number been reported?"
// ---------------------------------------------------------------------------------
export async function lookupNumber(
  deps: PazitelDeps,
  actor: Actor,
  phone: string,
): Promise<{ reportCount: number }> {
  const device = deviceOf(actor);

  // Generous: a real phone can ring many times a day. This only stops abuse.
  const rule = RATE_LIMITS.pazitelLookupPerDevice;
  await enforceRateLimit(deps.hitCounter, rule, `${rule.name}:${device.id}`);

  // The raw number is used once, here, and then thrown away: never stored, never
  // logged. The same keyed fingerprint (hmacSha256 + HASH_PEPPER) the public report
  // form already computes (reportService.ts), so a reported scam number matches.
  const hash = hmacSha256(phone, deps.hashPepper);
  const reportCount = await deps.countApprovedWithHash(hash);
  return { reportCount };
}

// ---------------------------------------------------------------------------------
// 2. POST /api/pazitel/ring-alert (phone): tell the family, with no tap from her
// ---------------------------------------------------------------------------------
export async function sendRingAlert(
  deps: PazitelDeps,
  actor: Actor,
  input: RingAlertInput,
): Promise<{ sent: boolean }> {
  const device = deviceOf(actor);

  if (input.tier === "unknown") {
    // At most once per protected person every 10 min, so an ordinary unknown
    // caller (a courier, a doctor's office) does not spam the family. "sent: false"
    // is not an error: the native app's own banner still shows regardless.
    const rule = RATE_LIMITS.pazitelRingUnknownPerPerson;
    const result = await hitRateLimit(
      deps.hitCounter,
      rule,
      `${rule.name}:${device.protectedPersonId}`,
    );
    if (result === "blocked") {
      return { sent: false };
    }
  }

  const person = await deps.findPersonForCaller(device.protectedPersonId);
  const contacts = await deps.listContactsForCaller(device.protectedPersonId);
  const message = ringAlertMessage(
    input.tier,
    person?.display_name ?? null,
    input.reportCount ?? null,
  );

  const recipients = contacts.filter(
    (contact): contact is ContactRef & { user_id: string } => contact.user_id !== null,
  );
  await Promise.all(recipients.map((contact) => pushQuietly(deps, contact.user_id, message)));
  return { sent: recipients.length > 0 };
}

// ---------------------------------------------------------------------------------
// The real deps. `user` = the caller's own client (RLS still applies to it where it
// is used), `admin` = the service role (the reports lookup, rate limit, other
// users' push subscriptions — see the security note at the top of this file).
// ---------------------------------------------------------------------------------
export function createPazitelDeps(user: DbClient, admin: DbClient): PazitelDeps {
  const push = createRealPushDeps(admin); // null when push is switched off
  return {
    hashPepper: getServerEnv().HASH_PEPPER,
    hitCounter: databaseHitCounter(admin),
    countApprovedWithHash: (hash) => countApprovedReportsWithHash(admin, hash),
    findPersonForCaller: (personId) => findPersonById(user, personId),
    listContactsForCaller: (personId) => listContacts(user, personId),
    sendPush: async (userId, message) => {
      if (push !== null) {
        await sendPushToUser(push, userId, message);
      }
    },
  };
}
