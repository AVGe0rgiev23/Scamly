// Input rules (Zod schemas) for „Scamly Пазител“ (IDEAS.md #22, BUILD_PLAN 5c): the
// two small calls the native Android app makes to our server over the SAME paired-
// device session the PWA already uses (no new auth system — see pazitelService.ts).
//
//   LookupNumberSchema  POST /api/pazitel/lookup-number  "has this number been reported?"
//   RingAlertSchema     POST /api/pazitel/ring-alert     "tell the family, maybe"
//
// Like other schemas/*.ts files, this is the FIRST of the two locks (BUILD_PLAN
// section 0); the service checks the rules again. A Zod schema is like a Pydantic
// model in Python: it both validates and gives us a TypeScript type for free.

import { z } from "@/lib/zod";
import { bg } from "@/i18n/bg";

// The raw number is read once to compute a hash (pazitelService.ts) and then
// thrown away: never stored, never logged. Same bounds as the `contacts.phone`
// and the public report form's number field (3–30 characters).
export const LookupNumberSchema = z.object(
  { phone: z.string().trim().min(3).max(30) },
  { error: bg.errors.validation },
);
export type LookupNumberInput = z.infer<typeof LookupNumberSchema>;

// The three tiers the native app classifies a ring into (BUILD_PLAN 5c). "Silent"
// (a saved contact) never reaches the server at all — there is nothing to ask.
export const RING_ALERT_TIERS = ["hidden", "reported", "unknown"] as const;
export type RingAlertTier = (typeof RING_ALERT_TIERS)[number];

export const RingAlertSchema = z.object(
  {
    tier: z.enum(RING_ALERT_TIERS, { error: bg.errors.validation }),
    // Only meaningful for "reported": the phone's own last lookup-number answer, so
    // the family push can say "7 пъти" without the server looking it up again.
    reportCount: z.number().int().min(0).max(1_000_000).optional(),
  },
  { error: bg.errors.validation },
);
export type RingAlertInput = z.infer<typeof RingAlertSchema>;
