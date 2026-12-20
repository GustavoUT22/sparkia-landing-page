import { describe, expect, it } from "vitest";

import { absoluteUrl } from "@/config/site";

import robots from "./robots";
import sitemap from "./sitemap";

describe("sitemap", () => {
  it("lists every URL only once", () => {
    const urls = sitemap().map((entry) => entry.url);

    expect(new Set(urls).size).toBe(urls.length);
  });

  it("includes the courses hub", () => {
    const urls = sitemap().map((entry) => entry.url);

    expect(urls).toContain(absoluteUrl("/cursos"));
  });

  it("omits hreflang alternates on a single-language site", () => {
    const entriesWithAlternates = sitemap().filter((entry) => entry.alternates);

    expect(entriesWithAlternates).toEqual([]);
  });
});

describe("robots", () => {
  it("does not emit the non-standard Host directive", () => {
    expect(robots()).not.toHaveProperty("host");
  });
});
