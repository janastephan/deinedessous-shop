import { describe, expect, it } from "vitest";
import { ARTICLES, WISSEN_CATEGORIES, filterArticles } from "@/data/wissen";

describe("Wissenswelt articles", () => {
  it("gives every article a picture and an alt text", () => {
    expect(ARTICLES.length).toBeGreaterThan(0);
    for (const article of ARTICLES) {
      expect(article.image, article.title).toMatch(/^\/(src\/assets|assets)\//);
      expect(article.imageAlt.length, article.title).toBeGreaterThan(10);
    }
  });

  it("shows different pictures inside one category", () => {
    const images = filterArticles("Kurse").map((x) => x.image);
    expect(new Set(images).size).toBeGreaterThan(1);
  });

  it("keeps every category's articles picture-complete", () => {
    for (const category of WISSEN_CATEGORIES) {
      const list = filterArticles(category);
      expect(list.every((x) => x.image.length > 0 && x.imageAlt.length > 10), category).toBe(true);
    }
    expect(ARTICLES.every((x) => WISSEN_CATEGORIES.includes(x.category))).toBe(true);
  });
});
