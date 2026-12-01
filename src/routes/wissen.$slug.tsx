import { useEffect, useMemo, useState } from "react";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Check, ChevronDown, Info, Share2, ThumbsUp, ThumbsDown } from "lucide-react";
import { toast } from "sonner";
import { ARTICLES, getArticle, type ArticleBlock } from "@/data/wissen";
import { ArticleComments } from "@/components/shop/ArticleComments";
import { ArticleText } from "@/components/shop/ArticleText";
import { Todo } from "@/components/shop/LegalPage";
import { activeArticleChapter, articleReadingLine } from "@/lib/article-chapters";

export const Route = createFileRoute("/wissen/$slug")({
  loader: ({ params }) => {
    const article = getArticle(params.slug);
    if (!article) throw notFound();
    return { article };
  },
  head: ({ loaderData }) => {
    if (!loaderData) return { meta: [{ title: "Beitrag nicht gefunden" }, { name: "robots", content: "noindex" }] };
    const t = loaderData.article.seoTitle ?? `${loaderData.article.title} | Wissenswelt Deine Dessous`;
    const d = loaderData.article.description ?? `Wissenswelt-Beitrag aus dem Bereich ${loaderData.article.category}.`;
    return { meta: [{ title: t }, { name: "description", content: d }, { property: "og:title", content: loaderData.article.pinTitle ?? t }, { property: "og:description", content: d }, { property: "og:type", content: "article" }, { name: "twitter:card", content: "summary" }] };
  },
  notFoundComponent: () => <p className="mx-auto max-w-3xl px-4 py-16">Diesen Beitrag gibt es nicht.</p>,
  component: ArticlePage,
});

type Chapter = { id: string; title: string; blocks: ArticleBlock[] };

/** Splits the body at h2 blocks: text before the first h2 becomes the intro, each h2 opens a numbered chapter. */
function splitBody(body: ArticleBlock[]) {
  const intro: ArticleBlock[] = [];
  const chapters: Chapter[] = [];
  for (const b of body) {
    if (b.type === "h2") chapters.push({ id: `kapitel-${chapters.length + 1}`, title: b.text, blocks: [] });
    else {
      const chapter = chapters[chapters.length - 1];
      if (chapter) chapter.blocks.push(b);
      else intro.push(b);
    }
  }
  return { intro, chapters };
}

const words = (body: ArticleBlock[]) =>
  body.map((b) => ("text" in b ? b.text : b.items.map((i) => (typeof i === "string" ? i : "label" in i ? i.label : `${i.title} ${i.text}`)).join(" "))).join(" ").split(/\s+/).length;

const pad = (n: number) => String(n).padStart(2, "0");

function Block({ block }: { block: ArticleBlock }) {
  switch (block.type) {
    case "ul":
      return <ul className="list-disc space-y-2 pl-6">{block.items.map((item, j) => <li key={j}><ArticleText text={item} /></li>)}</ul>;
    case "ol":
      return (
        <ol className="space-y-3">
          {block.items.map((item, j) => (
            <li key={j} className="flex gap-4"><span className="grid size-8 shrink-0 place-items-center rounded-full bg-primary text-sm text-primary-foreground">{j + 1}</span><span className="min-w-0 pt-0.5"><ArticleText text={item} /></span></li>
          ))}
        </ol>
      );
    case "check":
      return (
        <ul className="space-y-3 rounded-3xl bg-card p-6 text-base">
          {block.items.map((item, j) => <li key={j} className="flex gap-3"><Check className="mt-1 size-4 shrink-0 text-primary" /><span className="min-w-0"><ArticleText text={item} /></span></li>)}
        </ul>
      );
    case "cards":
      return (
        <div className="grid gap-4 sm:grid-cols-2">
          {block.items.map((c) => <div key={c.title} className="rounded-3xl bg-card p-5 text-base"><p className="font-medium"><ArticleText text={c.title} /></p>{c.text && <p className="mt-1 text-muted-foreground"><ArticleText text={c.text} /></p>}</div>)}
        </div>
      );
    case "info":
      return <p className="flex gap-3 rounded-3xl bg-blush p-5 text-base"><Info className="mt-1 size-4 shrink-0" /><span className="min-w-0"><ArticleText text={block.text} /></span></p>;
    case "note":
      return <p className="rounded-lg border border-dashed bg-card px-4 py-3 text-base"><Todo><ArticleText text={block.text} /></Todo></p>;
    case "links":
      return (
        <div className="flex flex-wrap gap-3 pt-2">
          {block.items.map((l) => (
            <Link key={l.to + l.label} to={l.to} className="rounded-full border border-primary px-5 py-2 text-sm hover:bg-primary hover:text-primary-foreground">{l.label}</Link>
          ))}
        </div>
      );
    default:
      return <p>{"text" in block ? <ArticleText text={block.text} /> : ""}</p>;
  }
}

function ArticlePage() {
  const { article } = Route.useLoaderData();
  const body = article.body ?? [];
  const { intro, chapters } = useMemo(() => splitBody(body), [body]);
  const summary = intro.find((b) => b.type === "ul") ?? chapters.flatMap((c) => c.blocks).find((b) => b.type === "ul");
  const lead = intro.find((b) => b.type === "p");
  const minutes = article.readMinutes ?? Math.max(1, Math.round(words(body) / 200));
  const related = article.relatedSlugs
    ? article.relatedSlugs.flatMap((s) => ARTICLES.filter((x) => x.slug === s))
    : ARTICLES.filter((x) => x.category === article.category && x.slug !== article.slug).slice(0, 3);
  const [active, setActive] = useState(chapters[0]?.id);
  const [tocOpen, setTocOpen] = useState(false);
  const [feedback, setFeedback] = useState<"ja" | "nein" | null>(null);

  useEffect(() => {
    setFeedback(null);
    const els = chapters.map((c) => document.getElementById(c.id)).filter((e): e is HTMLElement => !!e);
    let frame = 0;
    const update = () => {
      frame = 0;
      const anchorOffset = Number.parseFloat(getComputedStyle(els[0] ?? document.documentElement).scrollMarginTop) || 96;
      const readingLine = articleReadingLine(window.innerHeight, anchorOffset);
      setActive(activeArticleChapter(
        els.map((el) => ({ id: el.id, top: el.getBoundingClientRect().top })),
        readingLine + 1,
      ));
    };
    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    const resizeObserver = new ResizeObserver(schedule);
    els.forEach((el) => resizeObserver.observe(el));
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      resizeObserver.disconnect();
    };
  }, [chapters]);

  const share = async () => {
    const url = window.location.href;
    if (navigator.share) { try { await navigator.share({ title: article.title, url }); } catch { /* abgebrochen */ } return; }
    await navigator.clipboard.writeText(url);
    toast.success("Link kopiert");
  };

  const toc = (
    <nav aria-label="Inhaltsverzeichnis" className="rounded-3xl bg-card p-5">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="font-medium">In diesem Beitrag</p>
          <p className="text-sm text-muted-foreground">{chapters.length} Kapitel</p>
        </div>
        <button type="button" onClick={() => setTocOpen((o) => !o)} aria-expanded={tocOpen} aria-label="Inhaltsverzeichnis ein- oder ausklappen"
          className="grid size-11 shrink-0 place-items-center rounded-full border lg:hidden">
          <ChevronDown className={`size-4 transition-transform ${tocOpen ? "rotate-180" : ""}`} />
        </button>
      </div>
      <ol className={`mt-4 space-y-1 ${tocOpen ? "" : "hidden lg:block"}`}>
        {chapters.map((c, i) => (
          <li key={c.id}>
            <a href={`#${c.id}`} aria-current={active === c.id ? "location" : undefined} onClick={(e) => { e.preventDefault(); document.getElementById(c.id)?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" }); }}
              className={`block rounded-xl px-3 py-2 text-sm ${active === c.id ? "bg-blush font-medium" : "hover:bg-muted"}`}>
              {pad(i + 1)} · {c.title}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );

  return (
    <article className="mx-auto max-w-[1180px] px-6 py-12">
      <nav aria-label="Brotkrumen" className="text-sm text-muted-foreground">
        <Link to="/wissenswelt" className="hover:text-primary">Wissenswelt</Link> ›{" "}
        <Link to="/wissenswelt" search={{ kat: article.category }} className="hover:text-primary">{article.category}</Link> ›{" "}
        <span className="text-foreground">{article.title}</span>
      </nav>

      <header className="mt-8 grid items-center gap-10 lg:grid-cols-2">
        <div>
          <div className="flex flex-wrap gap-2 text-sm">
            <span className="rounded-full bg-blush px-4 py-1">{article.category}</span>
            <span className="rounded-full bg-card px-4 py-1">{minutes} Min. Lesezeit</span>
          </div>
          <h1 className="mt-5 text-5xl leading-tight">{article.h1 ?? article.title}</h1>
          {lead && "text" in lead && <p className="mt-5 text-xl text-muted-foreground"><ArticleText text={lead.text} /></p>}
          <p className="mt-6 text-sm text-muted-foreground">von <Todo>Autorin folgt</Todo> · aktualisiert am <Todo>Datum folgt</Todo></p>
          <button type="button" onClick={share} className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-full border px-5 text-sm hover:bg-card">
            <Share2 className="size-4" /> Teilen
          </button>
        </div>
        <img src={article.image} alt={article.imageAlt} width={800} height={1000} className="aspect-[4/5] w-full rounded-[28px] object-cover" />
      </header>

      {body.length === 0 ? (
        <p className="mt-12 text-muted-foreground"><Todo>Beitragstext folgt</Todo></p>
      ) : (
        <div className="mt-16 grid gap-10 lg:grid-cols-[300px_minmax(0,1fr)]">
          <aside className="space-y-5 lg:sticky lg:top-24 lg:self-start">
            {chapters.length > 0 && toc}
            <div className="rounded-3xl bg-blush p-5">
              <p className="font-medium">Lieber persönlich?</p>
              <p className="mt-1 text-sm">Frag unseren Nähbuddy, wenn du an einer Stelle hängst.</p>
              <Link to="/naehbuddy" className="mt-4 inline-flex min-h-11 items-center rounded-full bg-primary px-5 text-sm text-primary-foreground">Nähbuddy fragen</Link>
            </div>
          </aside>

          <div className="max-w-[760px] space-y-14 text-lg leading-relaxed">
            {summary && summary.type === "ul" && (
              <section className="rounded-3xl bg-card p-6">
                <p className="font-medium">Kurz &amp; knapp</p>
                <ul className="mt-3 list-disc space-y-1 pl-6 text-base">{summary.items.slice(0, 4).map((x, i) => <li key={i}><ArticleText text={x} /></li>)}</ul>
              </section>
            )}
            {intro.filter((b) => b !== lead && b !== summary).map((b, i) => <Block key={i} block={b} />)}
            {chapters.map((c, i) => (
              <section key={c.id} id={c.id} className="scroll-mt-24 space-y-5">
                <p className="text-sm text-muted-foreground">{pad(i + 1)}</p>
                <h2 className="-mt-3 text-3xl">{c.title}</h2>
                {c.blocks.filter((b) => b !== summary).map((b, j) => <Block key={j} block={b} />)}
              </section>
            ))}

            {article.faq && (
              <section className="space-y-3">
                <h2 className="text-3xl">fragen &amp; antworten</h2>
                {article.faq.map((f) => (
                  <details key={f.q} className="group rounded-2xl bg-card px-5 py-4 text-base">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-3 font-medium"><ArticleText text={f.q} /><ChevronDown className="size-4 shrink-0 transition group-open:rotate-180" /></summary>
                    <p className="mt-3 text-muted-foreground"><ArticleText text={f.a} /></p>
                  </details>
                ))}
              </section>
            )}
            {article.fazit && (
              <section className="rounded-3xl bg-blush p-6">
                <h2 className="text-3xl">fazit</h2>
                <p className="mt-3"><ArticleText text={article.fazit} /></p>
                <div className="mt-5 flex flex-wrap gap-3 text-base">
                  <Link to="/materialien" className="inline-flex min-h-11 items-center rounded-full bg-primary px-5 text-primary-foreground">Materialien ansehen</Link>
                  <Link to="/wissenswelt" className="inline-flex min-h-11 items-center rounded-full border border-primary px-5">Mehr Wissen</Link>
                </div>
              </section>
            )}

            <section className="flex flex-wrap items-center gap-3 rounded-3xl bg-card p-6 text-base">
              {feedback ? <p>Danke für dein Feedback!</p> : (
                <>
                  <p className="mr-2 font-medium">War dieser Beitrag hilfreich?</p>
                  <button type="button" onClick={() => setFeedback("ja")} className="inline-flex min-h-11 items-center gap-2 rounded-full border px-5"><ThumbsUp className="size-4" /> Ja, total</button>
                  <button type="button" onClick={() => setFeedback("nein")} className="inline-flex min-h-11 items-center gap-2 rounded-full border px-5"><ThumbsDown className="size-4" /> Nicht wirklich</button>
                </>
              )}
            </section>
          </div>
        </div>
      )}

      {related.length > 0 && (
        <section className="mt-16">
          <h2 className="text-3xl">Das könnte dich auch interessieren</h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((r) => (
              <Link key={r.slug} to="/wissen/$slug" params={{ slug: r.slug }} className="group">
                <img src={r.image} alt={r.imageAlt} loading="lazy" width={600} height={400} className="aspect-[3/2] w-full rounded-[20px] object-cover" />
                <p className="mt-3 text-sm text-muted-foreground">{r.category}</p>
                <p className="font-medium group-hover:text-primary">{r.title}</p>
              </Link>
            ))}
          </div>
        </section>
      )}
      <div className="mx-auto max-w-[760px]"><ArticleComments /></div>
    </article>
  );
}
