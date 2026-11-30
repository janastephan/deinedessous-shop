import { describe, expect, it } from "vitest";
import { activeArticleChapter } from "../lib/article-chapters";

describe("article chapter tracking", () => {
  it("keeps chapter 05 active while chapter 06 is visible below the reading line", () => {
    expect(activeArticleChapter([
      { id: "kapitel-5", top: -200 },
      { id: "kapitel-6", top: 180 },
    ], 96)).toBe("kapitel-5");
  });

  it("switches to chapter 06 only when its start reaches the reading line", () => {
    expect(activeArticleChapter([
      { id: "kapitel-5", top: -400 },
      { id: "kapitel-6", top: 96 },
    ], 96)).toBe("kapitel-6");
  });

  it("returns to chapter 05 when scrolling upward past chapter 06", () => {
    expect(activeArticleChapter([
      { id: "kapitel-5", top: -300 },
      { id: "kapitel-6", top: 97 },
    ], 96)).toBe("kapitel-5");
  });

  it("handles the intro and articles without chapters", () => {
    expect(activeArticleChapter([{ id: "kapitel-1", top: 800 }], 96)).toBe("kapitel-1");
    expect(activeArticleChapter([], 96)).toBeUndefined();
  });
});