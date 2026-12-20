import { describe, expect, it } from "vitest";
import { contact } from "@/lib/site-data";

describe("Company contact details", () => {
  it("uses the LinkedIn company destination supplied by the client", () => {
    expect(contact.linkedin).toBe("https://www.linkedin.com/company/green-acre-designs/home");
  });

  it("leaves the Cape Town address empty until the client provides it", () => {
    expect(contact.capeTownAddress).toBe("");
  });
});
