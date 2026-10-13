import type { ReactNode } from "react";

/** Shared layout for legal / info pages (Impressum, Datenschutz, Widerruf, AGB). */
export function LegalPage({
  title,
  intro,
  children,
}: {
  title: string;
  intro?: string;
  children: ReactNode;
}) {
  return (
    <article className="mx-auto max-w-3xl px-4 py-16 lg:px-8">
      <p className="eyebrow">Rechtliches</p>
      <h1 className="mt-2 font-display text-5xl text-foreground">{title}</h1>
      {intro ? <p className="mt-4 max-w-2xl text-muted-foreground">{intro}</p> : null}
      <div className="mt-10 space-y-8 text-sm leading-relaxed text-muted-foreground">{children}</div>
      <p className="mt-12 rounded-md border border-dashed border-border p-4 text-xs">
        Entwurf für den Prototyp und noch nicht rechtlich geprüft. Die markierten Felder bitte durch
        deine echten Angaben ersetzen, bevor die Seite live geht.
      </p>
    </article>
  );
}

export function LegalSection({ heading, children }: { heading: string; children: ReactNode }) {
  return (
    <section>
      <h2 className="font-display text-2xl text-foreground">{heading}</h2>
      <div className="mt-2 space-y-2">{children}</div>
    </section>
  );
}

/** Marks a value Jana still has to fill in. */
export function Todo({ children }: { children: ReactNode }) {
  return (
    <span className="rounded bg-blush px-1.5 py-0.5 font-medium text-primary">{children}</span>
  );
}

export function LegalLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} className="text-primary underline-offset-4 hover:underline">
      {children}
    </a>
  );
}
