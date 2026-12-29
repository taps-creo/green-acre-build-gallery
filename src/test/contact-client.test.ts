import { afterEach, describe, expect, it, vi } from "vitest";
import { contactSubmissionSchema } from "@/lib/contact";
import { postEnquiry } from "@/lib/contact-client";

const data = contactSubmissionSchema.parse({
  name: "John Doe",
  email: "test@example.com",
  phone: "+27 65 000 0000",
  type: "Exhibition stand",
  budget: "Under R50k",
  timeline: "Flexible",
  description: "Testing the form",
  privacyAcknowledged: true,
});
const reply = (status: number, body: string) =>
  vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response(body, { status })));

describe("Enquiries on the client's own hosting", () => {
  afterEach(() => vi.unstubAllGlobals());
  it("thanks the visitor only when the enquiry was saved", async () => {
    reply(200, '{"ok":true,"id":"abc"}');
    expect(await postEnquiry("/api/contact.php", data)).toEqual({ id: "abc" });
  });
  it("reports a failure when saving failed or the host sent a page instead", async () => {
    reply(500, '{"ok":false}');
    await expect(postEnquiry("/api/contact.php", data)).rejects.toThrow();
    reply(200, "<html></html>");
    await expect(postEnquiry("/api/contact.php", data)).rejects.toThrow();
  });
});
