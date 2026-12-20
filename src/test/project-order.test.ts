import { describe, expect, it } from "vitest";
import { projects } from "@/lib/site-data";

describe("Featured project order", () => {
  it("puts Stralt first", () => {
    expect(projects[0]?.slug).toBe("stralt");
  });

  it("puts Vogelsang immediately after Stralt", () => {
    expect(projects[1]?.slug).toBe("vogelsang");
  });
});
