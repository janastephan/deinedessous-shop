import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { getArticle } from "@/data/wissen";
import { ArticleComments } from "@/components/shop/ArticleComments";
import { Todo } from "@/components/shop/LegalPage";

export const Route = createFileRoute("/wissen/$slug")({
  loader: ({ params }) => {
    const article = getArticle(params.slug);
    if (!article) throw notFound();
    return { article };
  },
  head: ({ loaderData }) => {
    if (!loaderData) return { meta: [{ title: "Beitrag nicht gefunden" }, { name: "robots", content: "noindex" }] };
    const t = `${loaderData.article.title} | Wissenswelt Deine Dessous`;
    const d = `Wissenswelt-Beitrag aus dem Bereich ${loaderData.article.category}.`;
    return { meta: [{ title: t }, { name: "description", content: d }, { property: "og:title", content: t }, { property: "og:description", content: d }, { property: "og:type", content: "article" }, { name: "twitter:card", content: "summary" }] };
  },
  notFoundComponent: () => <p className="mx-auto max-w-3xl px-4 py-16">Diesen Beitrag gibt es nicht.</p>,
  component: ArticlePage,
});

function ArticlePage() {
  const { article } = Route.useLoaderData();
  return (
    <article className="mx-auto max-w-3xl px-4 py-16 lg:px-8">
      <Link to="/wissenswelt" search={{ kat: article.category }} className="eyebrow hover:text-primary">← {article.category}</Link>
      <h1 className="mt-2 text-5xl">{article.title}</h1>
      <img
        src={article.image}
        alt={article.imageAlt}
        width={1024}
        height={640}
        className="mt-8 aspect-[16/10] w-full rounded-lg object-cover"
      />
      {article.body ? (
        <div className="mt-8 space-y-5 text-lg leading-relaxed">
          {article.body.map((block, i) => {
            switch (block.type) {
              case "h2":
                return <h2 key={i} className="pt-4 text-3xl">{block.text}</h2>;
              case "ul":
                return (
                  <ul key={i} className="list-disc space-y-2 pl-6">
                    {block.items.map((item, j) => <li key={j}>{item}</li>)}
                  </ul>
                );
              case "note":
                return (
                  <p key={i} className="rounded-lg border border-dashed bg-card px-4 py-3 text-base">
                    <Todo>{block.text}</Todo>
                  </p>
                );
              case "links":
                return (
                  <div key={i} className="flex flex-wrap gap-3 pt-4">
                    {block.items.map((l) => (
                      <Link key={l.to + l.label} to={l.to}
                        className="rounded-full border border-primary px-5 py-2 text-sm hover:bg-primary hover:text-primary-foreground">
                        {l.label}
                      </Link>
                    ))}
                  </div>
                );
              default:
                return <p key={i}>{block.text}</p>;
            }
          })}
        </div>
      ) : (
        <p className="mt-6 text-muted-foreground"><Todo>Beitragstext folgt</Todo></p>
      )}
      <ArticleComments />
    </article>
  );
}
