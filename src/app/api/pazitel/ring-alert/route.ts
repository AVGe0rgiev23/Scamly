// /api/pazitel/ring-alert („Scamly Пазител“, IDEAS.md #22, BUILD_PLAN 5c)
//   POST { tier, reportCount? } -> 200 { sent }: the native Android app tells the
//          server a call just rang with this tier (hidden / reported / unknown), so
//          the family can be pushed with no tap from the protected person. Only the
//          "unknown" tier is rate-limited (once per protected person per 10 min) —
//          "hidden" and "reported" always go through. Phone only (role "protected").
//          `sent: false` is not an error: the native app's own banner still shows.

import { RingAlertSchema } from "@/schemas/pazitel";
import { requireRole } from "@/server/auth/requireRole";
import { handleApiError, json } from "@/server/http/errors";
import { readJsonBody } from "@/server/http/request";
import { assertSameOrigin } from "@/server/security/origin";
import { createPazitelDeps, sendRingAlert } from "@/server/services/pazitelService";
import { createAdminClient } from "@/server/supabase/adminClient";
import { createUserClient } from "@/server/supabase/userClient";

export async function POST(request: Request) {
  try {
    assertSameOrigin(request); // 0. from our own site? (CSRF)
    const client = await createUserClient();
    const actor = await requireRole(["protected"], client); // 1. who are you? (401/403)
    const input = RingAlertSchema.parse(await readJsonBody(request)); // 2. valid? (400)
    const deps = createPazitelDeps(client, createAdminClient());
    const result = await sendRingAlert(deps, actor, input); // 3. rate limit + push
    return json(result); // 4. respond
  } catch (error) {
    return handleApiError(error);
  }
}
