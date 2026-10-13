import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { SPECIALS, type Special } from "@/data/specials";

const BUTTON =
  "group flex items-center justify-between gap-6 rounded-lg border border-border bg-card px-6 py-8 shadow-[var(--shadow-soft)] transition hover:border-primary hover:bg-blush sm:px-10 sm:py-10";

function SpecialLink({ special }: { special: Special }) {
  const inner = (
    <>
      <span className="flex min-w-0 items-center gap-5 sm:gap-8">
        <img
          src={special.image}
          alt={special.imageAlt}
          loading="lazy"
          width={1024}
          height={1024}
          className="size-24 shrink-0 rounded-md object-cover sm:size-36"
        />
        <span className="min-w-0">
          <span className="block font-display text-3xl leading-tight text-foreground sm:text-5xl">{special.title}</span>
          <span className="mt-2 block text-sm leading-relaxed text-muted-foreground sm:text-base">{special.teaser}</span>
        </span>
      </span>
      <ArrowRight
        className="size-6 shrink-0 text-primary transition group-hover:translate-x-1"
        aria-hidden
      />
    </>
  );

  if (special.to) {
    return (
      <Link to={special.to} className={BUTTON}>
        {inner}
      </Link>
    );
  }

  return (
    <Link to="/specials/$slug" params={{ slug: special.slug }} className={BUTTON}>
      {inner}
    </Link>
  );
}

/** The specials as big full-width buttons, stacked one under the other. */
export function SpecialButtons() {
  return (
    <div className="mt-8">
      <p className="max-w-2xl text-lg leading-relaxed text-muted-foreground">
        Alles, was nicht in eine Schnittart passt. Bei einzelnen Specials stehen Inhalt, Termin und Preis noch fest.
      </p>
      <ul className="mt-6 flex flex-col gap-4">
        {SPECIALS.map((special) => (
          <li key={special.slug}>
            <SpecialLink special={special} />
          </li>
        ))}
      </ul>
    </div>
  );
}
