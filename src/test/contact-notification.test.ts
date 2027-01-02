import { beforeEach, describe, expect, it, vi } from "vitest";
import { contactSubmissionSchema } from "@/lib/contact";

const notifyOwnerMock = vi.fn();
vi.mock("@lovable.dev/email-js", () => ({
  notifyOwner: (...args: unknown[]) => notifyOwnerMock(...args),
}));

import { buildOwnerAlert, notifyContactOwner } from "@/lib/contact-notification.server";

const input = contactSubmissionSchema.parse({
  name: "John Doe",
  email: "test@example.com",
  phone: "+27 65 000 0000",
  type: "Exhibition stand",
  budget: "Under R50k",
  timeline: "Flexible",
  description: "Testing the owner alert",
  privacyAcknowledged: true,
});

describe("Contact owner alerts", () => {
  beforeEach(() => notifyOwnerMock.mockReset());
  it("builds a fixed-subject plain-text alert with visitor replyTo", () => {
    const alert = buildOwnerAlert("r1", input);
    expect(alert.subject).toBe("New contact form enquiry");
    expect(alert.replyTo).toBe("test@example.com");
    expect(alert.text).toContain("Name: John Doe");
    expect(alert.text).toContain("Project type: Exhibition stand");
    expect(alert.text).toContain("Reference: r1");
  });
  it("calls notifyOwner with an idempotency key derived from the submission id", async () => {
    notifyOwnerMock.mockResolvedValue({ sent: true });
    expect(await notifyContactOwner("r1", input)).toEqual({ sent: true });
    expect(notifyOwnerMock).toHaveBeenCalledWith(
      expect.objectContaining({
        subject: "New contact form enquiry",
        replyTo: "test@example.com",
      }),
      expect.objectContaining({ idempotencyKey: "contact-r1" }),
    );
  });
});
