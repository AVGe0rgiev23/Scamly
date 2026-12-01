// Unit tests for „Scamly Пазител“ (pazitelService.ts, IDEAS.md #22, BUILD_PLAN 5c).
// Like identityCheckService.test.ts, the service gets an in-memory "fake world":
// plain maps instead of the database. The RLS side (only a paired protected phone
// may call these, never a family/moderator/admin account or a guest) is checked by
// requireRole() in the route, not here — see route.test.ts for that boundary.

import { beforeEach, describe, expect, it } from "vitest";
import type { Actor } from "@/server/auth/actor";
import { ApiError } from "@/server/http/errors";
import type { PushMessage } from "@/server/notifications/pushSender";
import type { ContactRef } from "@/server/services/alertService";
import {
  lookupNumber,
  ringAlertMessage,
  sendRingAlert,
  type PazitelDeps,
} from "@/server/services/pazitelService";

function actorOf(userId: string, role: Actor["role"], device: Actor["device"]): Actor {
  return {
    userId,
    role,
    profile: {
      id: userId,
      role,
      display_name: `profile-${userId}`,
      email_alerts: true,
      created_at: "",
    },
    device,
  };
}
const PHONE = actorOf("user-phone", "protected", {
  id: "device-1",
  protectedPersonId: "person-maria",
});
const FAMILY = actorOf("user-ivan", "family", null);

type World = {
  reportCountsByHash: Map<string, number>;
  personNames: Map<string, string>;
  contacts: Map<string, ContactRef[]>;
  pushes: { userId: string; message: PushMessage }[];
  hits: Map<string, number>;
  blockKeys: Set<string>; // keys that are already over their limit
};

function newWorld(): World {
  return {
    reportCountsByHash: new Map(),
    personNames: new Map([["person-maria", "Мария"]]),
    contacts: new Map([
      [
        "person-maria",
        [
          { user_id: "user-ivan", display_name: "Иван", phone: "+359888000001", priority: 1 },
          { user_id: null, display_name: "Съсед", phone: "+359888000002", priority: 2 },
        ],
      ],
    ]),
    pushes: [],
    hits: new Map(),
    blockKeys: new Set(),
  };
}

function deps(world: World): PazitelDeps {
  return {
    hashPepper: "test-pepper-at-least-32-characters-long",
    hitCounter: async (key, maxHits) => {
      if (world.blockKeys.has(key)) {
        return false;
      }
      const count = (world.hits.get(key) ?? 0) + 1;
      world.hits.set(key, count);
      return count <= maxHits;
    },
    countApprovedWithHash: async (hash) => world.reportCountsByHash.get(hash) ?? 0,
    findPersonForCaller: async (personId) => {
      const name = world.personNames.get(personId);
      return name === undefined ? null : { display_name: name };
    },
    listContactsForCaller: async (personId) => world.contacts.get(personId) ?? [],
    sendPush: async (userId, message) => {
      world.pushes.push({ userId, message });
    },
  };
}

let world: World;
beforeEach(() => {
  world = newWorld();
});

describe("lookupNumber", () => {
  it("hashes the number and answers with the approved report count", async () => {
    // Same hmacSha256(value, pepper) the public report form already computes; we
    // only check that SOME count comes back for a number the fake world "knows".
    const first = await lookupNumber(deps(world), PHONE, "+359888999001");
    expect(first.reportCount).toBe(0);
  });

  it("refuses a family account (not a paired phone)", async () => {
    await expect(lookupNumber(deps(world), FAMILY, "+359888999001")).rejects.toBeInstanceOf(
      ApiError,
    );
  });

  it("stops after 60 lookups from the same device in an hour", async () => {
    const d = deps(world);
    for (let i = 0; i < 60; i += 1) {
      await lookupNumber(d, PHONE, "+359888999001");
    }
    await expect(lookupNumber(d, PHONE, "+359888999001")).rejects.toMatchObject({
      status: 429,
      code: "rate_limited",
    });
  });
});

describe("ringAlertMessage", () => {
  it("names the protected person and falls back when the name is unknown", () => {
    const hidden = ringAlertMessage("hidden", "Мария", null);
    expect(hidden.body).toContain("Мария");
    const fallback = ringAlertMessage("unknown", null, null);
    expect(fallback.body).toContain("Близкият ви");
  });

  it("shows the count only for the reported tier", () => {
    const reported = ringAlertMessage("reported", "Мария", 7);
    expect(reported.body).toContain("7");
    const unknown = ringAlertMessage("unknown", "Мария", 7);
    expect(unknown.body).not.toContain("7");
  });
});

describe("sendRingAlert", () => {
  it("pushes every family member with an account, never the phone-only contact", async () => {
    const result = await sendRingAlert(deps(world), PHONE, { tier: "hidden" });
    expect(result.sent).toBe(true);
    expect(world.pushes).toHaveLength(1);
    expect(world.pushes[0]?.userId).toBe("user-ivan");
  });

  it("rate-limits the unknown tier to once per 10 minutes, but never hidden or reported", async () => {
    const d = deps(world);
    const key = "pazitel-ring-unknown:person:person-maria";
    world.blockKeys.add(key);

    const skipped = await sendRingAlert(d, PHONE, { tier: "unknown" });
    expect(skipped.sent).toBe(false);
    expect(world.pushes).toHaveLength(0);

    const hidden = await sendRingAlert(d, PHONE, { tier: "hidden" });
    expect(hidden.sent).toBe(true);
    const reported = await sendRingAlert(d, PHONE, { tier: "reported", reportCount: 3 });
    expect(reported.sent).toBe(true);
    expect(world.pushes).toHaveLength(2);
  });

  it("refuses a family account (not a paired phone)", async () => {
    await expect(sendRingAlert(deps(world), FAMILY, { tier: "hidden" })).rejects.toBeInstanceOf(
      ApiError,
    );
  });
});
