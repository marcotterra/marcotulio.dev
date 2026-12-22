import { describe, expect, it } from "vitest";
import { getAlternateUrl, getLocaleFromUrl, getLocalizedPath } from "@/i18n/ui";

describe("i18n routing helpers", () => {
  it("detects locale from URL pathname", () => {
    expect(getLocaleFromUrl(new URL("https://marcotulio.dev/"))).toBe("en");
    expect(getLocaleFromUrl(new URL("https://marcotulio.dev/blog"))).toBe("en");
    expect(getLocaleFromUrl(new URL("https://marcotulio.dev/pt/"))).toBe("pt");
    expect(getLocaleFromUrl(new URL("https://marcotulio.dev/pt/blog"))).toBe("pt");
  });

  it("builds localized paths without prefixing default locale", () => {
    expect(getLocalizedPath("/", "en")).toBe("/");
    expect(getLocalizedPath("/blog", "en")).toBe("/blog");
    expect(getLocalizedPath("/", "pt")).toBe("/pt/");
    expect(getLocalizedPath("/blog", "pt")).toBe("/pt/blog");
  });

  it("switches between English and Portuguese alternate URLs", () => {
    expect(getAlternateUrl(new URL("https://marcotulio.dev/projects"), "pt")).toBe("/pt/projects");
    expect(getAlternateUrl(new URL("https://marcotulio.dev/pt/projects"), "en")).toBe("/projects");
  });
});
