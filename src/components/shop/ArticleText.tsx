import { Link } from "@tanstack/react-router";
import { articleTextParts } from "@/lib/article-links";

export function ArticleText({ text }: { text: string }) {
  return <>{articleTextParts(text).map((part, index) => part.slug
    ? <Link key={index} to="/wissen/$slug" params={{ slug: part.slug }} className="underline underline-offset-2 hover:text-primary">{part.text}</Link>
    : part.text)}</>;
}