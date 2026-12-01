import { describe, expect, it } from "vitest";
import { articleTextParts } from "@/lib/article-links";
import { ARTICLES } from "@/data/wissen";

describe("inline article links", () => {
  it("resolves two independent links in the same sentence", () => {
    const parts = articleTextParts('„[X](/wissen/x)“ und „[Y](/wissen/y)“.');
    expect(parts.filter((part) => part.slug).map((part) => part.slug)).toEqual(["x", "y"]);
  });

  it("does not interpret editorial placeholders or external URLs as article links", () => {
    expect(articleTextParts("[Eure Stoffempfehlung ergänzen]")).toEqual([{ text: "[Eure Stoffempfehlung ergänzen]" }]);
    expect(articleTextParts("[X](https://example.com)").some((part) => part.slug)).toBe(false);
    expect(articleTextParts("[Platzhalter] „[X](/wissen/x)“")).toEqual([{ text: "[Platzhalter] „" }, { text: "X", slug: "x" }, { text: "“" }]);
  });

  it("all explicit inline destinations resolve to the exact named article", () => {
    const scoped = ARTICLES.filter((article) => article.category === "Kurse" || article.category === "Materialwissen");
    const links = [...JSON.stringify(scoped).matchAll(/\[([^\[\]]+)\]\(\/wissen\/([a-z0-9-]+)\)/g)];
    expect(links.length).toBe(31);
    for (const link of links) {
      const destination = ARTICLES.find((article) => article.slug === link[2]);
      expect(destination?.title).toBe(link[1]);
    }
  });
});