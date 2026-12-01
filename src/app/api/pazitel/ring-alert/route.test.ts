// Route test for /api/pazitel/ring-alert: checks the origin, the role and the
// input, then hands over to the service. The service itself is tested in
// pazitelService.test.ts.
import { beforeEach, describe, expect, it, vi } from "vitest";
import { POST } from "./route";

const fakes = vi.hoisted(() => ({
  requireRole: vi.fn(),
  sendRingAlert: vi.fn(),
}));

vi.mock("@/server/auth/requireRole", () => ({ requireRole: fakes.requireRole }));
vi.mock("@/server/supabase/userClient", () => ({ createUserClient: async () => ({}) }));
vi.mock("@/server/supabase/adminClient", () => ({ createAdminClient: () => ({}) }));
vi.mock("@/server/services/pazitelService", () => ({
  createPazitelDeps: () => ({}),
  sendRingAlert: fakes.sendRingAlert,
}));

const phone = { userId: "phone", role: "protected" };

function send(body: unknown) {
  return new Request("https://scamly.test/api/pazitel/ring-alert", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(body),
  });
}

beforeEach(() => {
  vi.resetAllMocks();
});

describe("POST /api/pazitel/ring-alert", () => {
  it("accepts one of the three tiers and reports whether it was sent", async () => {
    fakes.requireRole.mockResolvedValue(phone);
    fakes.sendRingAlert.mockResolvedValue({ sent: true });
    const response = await POST(send({ tier: "hidden" }));
    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({ sent: true });
    expect(fakes.sendRingAlert).toHaveBeenCalledWith({}, phone, { tier: "hidden" });
  });

  it("passes the report count through for the reported tier", async () => {
    fakes.requireRole.mockResolvedValue(phone);
    fakes.sendRingAlert.mockResolvedValue({ sent: true });
    await POST(send({ tier: "reported", reportCount: 9 }));
    expect(fakes.sendRingAlert).toHaveBeenCalledWith({}, phone, {
      tier: "reported",
      reportCount: 9,
    });
  });

  it("rejects a tier that is not one of the three", async () => {
    fakes.requireRole.mockResolvedValue(phone);
    const response = await POST(send({ tier: "spam" }));
    expect(response.status).toBe(400);
    expect(fakes.sendRingAlert).not.toHaveBeenCalled();
  });
});
