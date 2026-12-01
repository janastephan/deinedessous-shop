export type ArticleTextPart = { text: string; slug?: string };

/** Only explicit internal article links are interpreted; editorial placeholders stay plain text. */
export function articleTextParts(text: string): ArticleTextPart[] {
  const parts: ArticleTextPart[] = [];
  const pattern = /\[([^\[\]\n]+)\]\(\/wissen\/([a-z0-9-]+)\)/g;
  let start = 0;
  for (const match of text.matchAll(pattern)) {
    const label = match[1];
    const slug = match[2];
    if (label === undefined || slug === undefined) continue;
    if (match.index > start) parts.push({ text: text.slice(start, match.index) });
    parts.push({ text: label, slug });
    start = match.index + match[0].length;
  }
  if (start < text.length) parts.push({ text: text.slice(start) });
  return parts;
}