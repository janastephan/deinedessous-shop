import { describe, expect, it } from "vitest";
import { activeArticleChapter, articleReadingLine } from "../lib/article-chapters";

describe("article chapter tracking", () => {
  it("marks 05 rather than 04 when 05 is in the upper reading area", () => {
    expect(activeArticleChapter([
      { id: "kapitel-4", top: -600 },
      { id: "kapitel-5", top: 200 },
      { id: "kapitel-6", top: 600 },
    ], articleReadingLine(777, 96))).toBe("kapitel-5");
  });

  it("does not jump to 06 when it is only visible further down", () => {
    expect(activeArticleChapter([
      { id: "kapitel-5", top: -100 },
      { id: "kapitel-6", top: 450 },
    ], articleReadingLine(777, 96))).toBe("kapitel-5");
  });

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