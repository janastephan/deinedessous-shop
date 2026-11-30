/** The upper third is the reading area, not the very top hidden by navigation. */
export function articleReadingLine(viewportHeight: number, anchorOffset: number): number {
  return Math.max(anchorOffset, viewportHeight / 3);
}

/** Keep the current chapter until the next chapter reaches the reading line. */
export function activeArticleChapter(
  chapters: readonly { id: string; top: number }[],
  readingLine: number,
): string | undefined {
  let active = chapters[0]?.id;
  for (const chapter of chapters) {
    if (chapter.top > readingLine) break;
    active = chapter.id;
  }
  return active;
}