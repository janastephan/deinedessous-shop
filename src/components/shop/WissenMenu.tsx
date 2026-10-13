import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { ChevronDown } from "lucide-react";
import naehbox from "@/assets/naehbox.jpg";
import { FIRST_PROJECT_TYPES, TOPICS, firstProjectSteps, type Article } from "@/data/wissen";
import { cn } from "@/lib/utils";

const ArticleLink = ({ x }: { x: Article }) => (
  <Link to="/wissen/$slug" params={{ slug: x.slug }} className="block text-sm text-muted-foreground hover:text-primary">{x.title}</Link>
);

export function WissenMenu() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("");
  const [openTopic, setOpenTopic] = useState<string>("");
  const type = FIRST_PROJECT_TYPES.find((t) => t.id === active);
  const topic = TOPICS.find((t) => t.id === openTopic);

  const selectType = (id: string) => {
    setActive(id);
    setOpenTopic("");
  };
  const toggleTopic = (id: string) => {
    setOpenTopic((prev) => (prev === id ? "" : id));
    setActive("");
  };

  const item = (id: string, label: string, sub = false) => (
    <button
      key={id}
      type="button"
      onMouseEnter={() => selectType(id)}
      onFocus={() => selectType(id)}
      onClick={() => selectType(id)}
      className={cn("block w-full text-left hover:text-primary", sub ? "pl-3 text-sm" : "font-display text-xl", active === id && "text-primary")}
    >
      {label}
    </button>
  );

  return (
    <div className="grid gap-6 lg:grid-cols-[200px_1fr_240px]">
      <div className="space-y-2">
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls="wissen-erstes-projekt"
          className="flex w-full items-center justify-between gap-2 text-left font-display text-xl hover:text-primary"
        >
          Dein erstes Projekt
          <ChevronDown className={cn("h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200", open && "rotate-180")} />
        </button>
        {open && (
          <div id="wissen-erstes-projekt" className="space-y-1">
            {FIRST_PROJECT_TYPES.map((t) => item(t.id, t.label, true))}
          </div>
        )}
        <div className="space-y-2 pt-3">
          {TOPICS.map((t) => {
            const isOpen = openTopic === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => toggleTopic(t.id)}
                aria-expanded={isOpen}
                aria-controls={`wissen-topic-${t.id}`}
                className={cn(
                  "flex w-full items-center justify-between gap-2 text-left font-display text-xl hover:text-primary",
                  isOpen && "text-primary",
                )}
              >
                {t.label}
                <ChevronDown className={cn("h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200", isOpen && "rotate-180")} />
              </button>
            );
          })}
        </div>
        <div className="space-y-1 border-t border-border pt-3">
          <Link to="/projektkurse" className="block text-sm font-medium hover:text-primary">Alle Projektkurse</Link>
          <Link to="/wissenswelt" search={{}} className="block text-sm font-medium hover:text-primary">Alle Wissensartikel</Link>
        </div>
      </div>


      <div className="lg:border-l lg:border-border lg:pl-6">
        {!type && !topic && (
          <div className="space-y-3">
            <p className="text-sm font-medium">Dein erstes Projekt:</p>
            <ul className="space-y-2">
              {FIRST_PROJECT_TYPES.map((t) => (
                <li key={t.id}>
                  <button type="button" onClick={() => setActive(t.id)} className="text-left font-display text-lg hover:text-primary">{t.label}</button>
                </li>
              ))}
            </ul>
          </div>
        )}
        {type && (
          <div className="space-y-2">
            <p className="text-sm font-medium">Dein erstes Projekt: {type.label}</p>
            <ol className="space-y-2">
              {firstProjectSteps(type).map((x, i) => (
                <li key={x.slug} className="flex gap-2"><span className="font-display text-primary">{i + 1}.</span><ArticleLink x={x} /></li>
              ))}
            </ol>
          </div>
        )}
        {topic && (
          <div className="grid gap-6 sm:grid-cols-2">
            <div className="space-y-2">
              <p className="text-sm font-medium">Das Wichtigste zu {topic.label}</p>
              {topic.mainArticles.map((x) => <ArticleLink key={x.slug} x={x} />)}
            </div>
            <div className="space-y-2">
              <p className="text-sm font-medium">Weiteres zum Thema {topic.label}</p>
              {topic.moreArticles.map((x) => <ArticleLink key={x.slug} x={x} />)}
              <Link to="/wissenswelt" search={{ kat: topic.category }} className="block pt-1 text-sm font-medium hover:text-primary">Alle Artikel zu {topic.label} →</Link>
            </div>
          </div>
        )}
      </div>

      <div className="space-y-2 lg:border-l lg:border-border lg:pl-6">
        <p className="font-display text-lg">Alles in einem Projekt</p>
        <img src={naehbox} alt="Offene Nähbox mit Stoffstücken, Schnittmuster, Schere, Garn und Maßband" className="h-28 w-full rounded-md border border-border object-cover" loading="lazy" width={1024} height={768} />
        <p className="text-sm text-muted-foreground">Projekt wählen, Farbe aussuchen, Lieblingsstoff hinzufügen, los nähen.</p>
        <Link to="/projekte" className="inline-block text-sm font-medium hover:text-primary">Jetzt dein Projekt wählen</Link>
      </div>
    </div>
  );
}
