// /api/pazitel/lookup-number („Scamly Пазител“, IDEAS.md #22, BUILD_PLAN 5c)
//   POST { phone } -> 200 { reportCount }: the native Android app's call-state
//          listener asks "has this number been reported, and how many times" for
//          the "Reported" banner tier. The raw number is hashed and thrown away
//          on the server, never stored or logged. Phone only (role "protected").
//          429 after 60 lookups per device per hour (abuse only; a real phone
//          rings many times a day).

import { LookupNumberSchema } from "@/schemas/pazitel";
import { requireRole } from "@/server/auth/requireRole";
import { handleApiError, json } from "@/server/http/errors";
import { readJsonBody } from "@/server/http/request";
import { assertSameOrigin } from "@/server/security/origin";
import { createPazitelDeps, lookupNumber } from "@/server/services/pazitelService";
import { createAdminClient } from "@/server/supabase/adminClient";
import { createUserClient } from "@/server/supabase/userClient";

export async function POST(request: Request) {
  try {
    assertSameOrigin(request); // 0. from our own site? (CSRF)
    const client = await createUserClient();
    const actor = await requireRole(["protected"], client); // 1. who are you? (401/403)
    const input = LookupNumberSchema.parse(await readJsonBody(request)); // 2. valid? (400)
    const deps = createPazitelDeps(client, createAdminClient());
    const result = await lookupNumber(deps, actor, input.phone); // 3. hash + count
    return json(result); // 4. respond
  } catch (error) {
    return handleApiError(error);
  }
}
