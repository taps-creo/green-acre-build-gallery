import { afterEach, describe, expect, it, vi } from "vitest";
import { contactSubmissionSchema } from "@/lib/contact";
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
  afterEach(() => vi.unstubAllGlobals());
  it("goes to the Green Acre inbox with a name and topic subject", () => {
    const { url, body } = buildOwnerAlert("r1", input);
    expect(url).toBe("https://formsubmit.co/ajax/info@greenacredesigns.co.za");
    expect(body._subject).toBe("John Doe made an enquiry about Exhibition stand");
    expect(body._replyto).toBe("test@example.com");
  });
  it("does not throw when the relay fails", async () => {
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("down")));
    expect(await notifyContactOwner("r1", input)).toEqual({ sent: false });
  });
});
