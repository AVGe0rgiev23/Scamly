// Route test for /api/pazitel/lookup-number: checks the origin, the role and the
// input, then hands over to the service. The service itself is tested in
// pazitelService.test.ts.
import { beforeEach, describe, expect, it, vi } from "vitest";
import { ApiError } from "@/server/http/errors";
import { POST } from "./route";

const fakes = vi.hoisted(() => ({
  requireRole: vi.fn(),
  lookupNumber: vi.fn(),
}));

vi.mock("@/server/auth/requireRole", () => ({ requireRole: fakes.requireRole }));
vi.mock("@/server/supabase/userClient", () => ({ createUserClient: async () => ({}) }));
vi.mock("@/server/supabase/adminClient", () => ({ createAdminClient: () => ({}) }));
vi.mock("@/server/services/pazitelService", () => ({
  createPazitelDeps: () => ({}),
  lookupNumber: fakes.lookupNumber,
}));

const phone = { userId: "phone", role: "protected" };

function send(body: unknown) {
  return new Request("https://scamly.test/api/pazitel/lookup-number", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(body),
  });
}

beforeEach(() => {
  vi.resetAllMocks();
});

describe("POST /api/pazitel/lookup-number", () => {
  it("answers with the report count for a valid number", async () => {
    fakes.requireRole.mockResolvedValue(phone);
    fakes.lookupNumber.mockResolvedValue({ reportCount: 4 });
    const response = await POST(send({ phone: "+359888000111" }));
    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({ reportCount: 4 });
    expect(fakes.requireRole).toHaveBeenCalledWith(["protected"], expect.anything());
    expect(fakes.lookupNumber).toHaveBeenCalledWith({}, phone, "+359888000111");
  });

  it("rejects a number that is too short, before asking the service", async () => {
    fakes.requireRole.mockResolvedValue(phone);
    const response = await POST(send({ phone: "1" }));
    expect(response.status).toBe(400);
    expect(fakes.lookupNumber).not.toHaveBeenCalled();
  });

  it("passes on the service's error (e.g. a family account, not a phone)", async () => {
    fakes.requireRole.mockResolvedValue(phone);
    fakes.lookupNumber.mockRejectedValue(new ApiError(403, "forbidden", "no"));
    const response = await POST(send({ phone: "+359888000111" }));
    expect(response.status).toBe(403);
  });
});
