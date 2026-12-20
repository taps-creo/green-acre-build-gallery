import { describe, expect, it } from "vitest";
import { sitemapXML } from "../lib/sitemap";

describe("public sitemap", () => {
  it("uses the public domain and deduplicates page URLs", () => {
    const xml = sitemapXML("https://greenacredesigns.co.za", [
      { path: "/" },
      { path: "/portfolio/stralt" },
      { path: "/portfolio/stralt" },
    ]);
    expect(xml.match(/<loc>/g)).toHaveLength(2);
    expect(xml).toContain("<loc>https://greenacredesigns.co.za/portfolio/stralt</loc>");
    expect(xml).not.toContain("<lastmod>");
  });

  it("rejects external URLs and unsafe page paths", () => {
    for (const path of [
      "https://example.com",
      "//example.com",
      "/about?draft=true",
      "/about#private",
    ]) {
      expect(() => sitemapXML("https://greenacredesigns.co.za", [{ path }])).toThrow(
        "Invalid sitemap path",
      );
    }
  });
});
