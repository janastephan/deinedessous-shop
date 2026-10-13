import { describe, expect, it } from "vitest";
import { PRODUCTS } from "@/data/catalog";
import { averageRating, reviewsForProduct } from "@/data/reviews";

describe("product reviews (test examples)", () => {
  it("gives every product exactly three demo reviews", () => {
    expect(PRODUCTS.length).toBeGreaterThan(0);
    for (const product of PRODUCTS) {
      const reviews = reviewsForProduct(product);
      expect(reviews, product.id).toHaveLength(3);
      expect(new Set(reviews.map((r) => r.text)).size).toBe(3);
    }
  });

  it("uses valid ratings and dates and is deterministic", () => {
    for (const product of PRODUCTS) {
      const first = reviewsForProduct(product);
      for (const r of first) {
        expect(r.rating).toBeGreaterThanOrEqual(1);
        expect(r.rating).toBeLessThanOrEqual(5);
        expect(Number.isNaN(Date.parse(r.date))).toBe(false);
        expect(r.text.length).toBeGreaterThan(10);
        expect(r.author.length).toBeGreaterThan(2);
      }
      expect(reviewsForProduct(product)).toEqual(first);
    }
  });

  it("varies across products and averages correctly", () => {
    const texts = new Set(PRODUCTS.flatMap((p) => reviewsForProduct(p).map((r) => r.text)));
    expect(texts.size).toBeGreaterThan(3);
    expect(averageRating([{ rating: 5, author: "a", title: "t", text: "x", date: "2026-01-01" }, { rating: 4, author: "b", title: "t", text: "y", date: "2026-01-02" }])).toBe(4.5);
    expect(averageRating([])).toBe(0);
  });
});
