import { EmailAPIError } from "@lovable.dev/email-js";
import { beforeEach, describe, expect, it, vi } from "vitest";

const send = vi.fn();
vi.mock("@lovable.dev/email-js", async (original) => ({
  ...(await original<typeof import("@lovable.dev/email-js")>()),
  sendLovableEmail: (...args: unknown[]) => send(...args),
}));

import { deliverAlerts, type SavedEnquiry } from "@/lib/contact-notification.server";

const enquiry = (id: string): SavedEnquiry => ({
  id,
  name: "John Doe",
  company: null,
  email: "john@example.com",
  phone: "+27 65 000 0000",
  project_type: "Exhibition stand",
  budget: "Under R50k",
  timeline: "Flexible",
  description: "Testing the owner alert",
});

describe("Contact owner alerts", () => {
  const markSent = vi.fn(async () => {});
  beforeEach(() => {
    send.mockReset();
    markSent.mockClear();
    vi.stubEnv("LOVABLE_API_KEY", "test");
    vi.spyOn(console, "warn").mockImplementation(() => {});
  });

  it("emails the business inbox who enquired and about what", async () => {
    send.mockResolvedValue({});
    await deliverAlerts([enquiry("a")], markSent);
    expect(send).toHaveBeenCalledTimes(1);
    expect(send.mock.calls[0]?.[0]).toMatchObject({
      to: "info@greenacredesigns.co.za",
      subject: "John Doe made an enquiry about Exhibition stand",
      reply_to: "john@example.com",
      text: expect.stringContaining("Testing the owner alert"),
    });
    expect(markSent).toHaveBeenCalledWith("a");
  });

  it("tries again after a temporary failure without sending two emails", async () => {
    send.mockRejectedValueOnce(new EmailAPIError(503, "busy", null)).mockResolvedValue({});
    await deliverAlerts([enquiry("a")], markSent);
    const keys = send.mock.calls.map(
      (call) => (call[0] as { idempotency_key: string }).idempotency_key,
    );
    expect(keys).toHaveLength(2);
    expect(new Set(keys).size).toBe(1);
    expect(markSent).toHaveBeenCalledTimes(1);
  });

  it("keeps alerts waiting when email is not active yet then sends them all", async () => {
    send.mockRejectedValueOnce(new EmailAPIError(403, "no", null, "domain_not_verified"));
    await deliverAlerts([enquiry("b"), enquiry("a")], markSent);
    expect(markSent).not.toHaveBeenCalled();
    send.mockResolvedValue({});
    await deliverAlerts([enquiry("b"), enquiry("a")], markSent);
    expect(markSent.mock.calls).toEqual([["b"], ["a"]]);
  });
});
