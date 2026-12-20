import { describe, expect, it } from "vitest";
import { OWNER_NOTIFICATION_EMAIL, contactSubmissionSchema } from "@/lib/contact";

const valid = {
  name: "Thabo Mokoena",
  email: "thabo@example.com",
  phone: "+27 65 000 0000",
  type: "Exhibition Stands",
  budget: "R50k+",
  timeline: "Flexible",
  description: "Need a stand for an expo",
  privacyAcknowledged: true,
};

describe("Contact policy", () => {
  it("sends owner notifications to the Green Acre inbox", () => {
    expect(OWNER_NOTIFICATION_EMAIL).toBe("info@greenacredesigns.co.za");
  });

  it("requires the privacy notice acknowledgement", () => {
    expect(
      contactSubmissionSchema.safeParse({ ...valid, privacyAcknowledged: false }).success,
    ).toBe(false);
  });
});
