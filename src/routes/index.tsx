import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { ArrowRight, CalendarDays, Gift, GraduationCap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { PROJECTS } from "@/data/projects";
import { ProjectCard } from "@/components/shop/ProjectCard";
import { ARTICLES } from "@/data/wissen";
import roseHero from "@/assets/rose-hero.jpg";
import materials from "@/assets/rose-materials.jpg";
import janaImg from "@/assets/ueber-uns-haende.jpg";
import sewAWeekHero from "@/assets/sew-a-week-hero.jpg";
import clubBox from "@/assets/club-box.jpg";

const SEW_A_WEEK_CTA = "Kostenlos auf die Warteliste";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { title: "Deine Dessous – Du kannst BH nähen. Wir zeigen dir, wie." },
      { name: "description", content: "Projekt wählen, Farben und Größen einstellen, Materialien zusammenstellen: Schnittmuster, Spitze, Gummis, kostenlose SEW A WEEK und dein Nähbuddy." },
      { property: "og:title", content: "Deine Dessous – Selbst nähen beginnt hier" },
      { property: "og:description", content: "Schnittmuster, Materialpakete, kostenlose SEW A WEEK, Wissenswelt und dein Nähbuddy – alles für deinen ersten selbstgenähten BH." },
    ],
  }),
  component: Index,
});

/** Drei Wissenswelt-Teaser-Artikel: Maßnehmen, Bügel finden, Materialkunde. */
const wissenTeaser = (() => {
  const picks = [
    ARTICLES.find((a) => /messe/i.test(a.title)),
    ARTICLES.find((a) => /bügel/i.test(a.title)),
    ARTICLES.find((a) => /material|lycra|spitze/i.test(a.title)),
  ];
  const filled = picks.filter(Boolean) as typeof ARTICLES;
  for (const a of ARTICLES) {
    if (filled.length >= 3) break;
    if (!filled.includes(a)) filled.push(a);
  }
  return filled.slice(0, 3);
})();

function BraLetterForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [privacy, setPrivacy] = useState(false);
  return (
    <form
      id="bra-letter"
      className="scroll-mt-28"
      onSubmit={(e) => {
        e.preventDefault();
        if (!name.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) || !privacy) {
          toast.error("Bitte Vorname, gültige E-Mail-Adresse und Einwilligung angeben.");
          return;
        }
        toast.success("Demo: Es wird noch nichts gespeichert oder verschickt.");
        setName("");
        setEmail("");
        setPrivacy(false);
      }}
    >
      <p className="eyebrow">Newsletter</p>
      <h2 className="mt-2 text-4xl sm:text-5xl">BRA LETTER</h2>
      <p className="mt-3 max-w-xl leading-relaxed text-muted-foreground">
        Nähtipps, Passformwissen &amp; Neuigkeiten – direkt in dein Postfach.
      </p>
      <div className="mt-8 grid max-w-xl gap-3 sm:grid-cols-2">
        <Input value={name} onChange={(e) => setName(e.target.value)} placeholder="Vorname" aria-label="Vorname" maxLength={100} autoComplete="given-name" />
        <Input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="E-Mail-Adresse" aria-label="E-Mail-Adresse" maxLength={255} autoComplete="email" />
      </div>
      <label className="mt-4 flex max-w-xl cursor-pointer items-start gap-3 text-sm text-muted-foreground">
        <Checkbox className="size-6 shrink-0 rounded-md" checked={privacy} onCheckedChange={(c) => setPrivacy(c === true)} />
        <span>
          Ich bin einverstanden, dass ich den BRA LETTER erhalte. Meine Daten werden nur für den Newsletter genutzt –{" "}
          <Link to="/datenschutz" className="text-primary underline-offset-4 hover:underline">Datenschutz</Link>.
        </span>
      </label>
      <Button type="submit" size="lg" className="mt-6 h-12 rounded-full px-8">BRA LETTER abonnieren</Button>
      <p className="mt-3 text-xs text-muted-foreground">Demo: Die Anmeldung ist noch nicht angebunden (keine E-Mail-Versendung).</p>
    </form>
  );
}

function Index() {
  return (
    <>
      {/* 1 – Hero */}
      <section className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-10 lg:grid-cols-2 lg:gap-16 lg:px-8 lg:py-16">
        <div className="order-2 lg:order-1">
          <p className="eyebrow">Dessous selbst nähen</p>
          <h1 className="mt-4 text-6xl leading-[0.95] sm:text-8xl">Du kannst BH nähen.<br /><em className="text-primary">Wir zeigen dir, wie.</em></h1>
          <p className="mt-6 max-w-md leading-relaxed text-muted-foreground">Such dir dein Projekt aus – wir kümmern uns darum, dass du alles hast: Schnittmuster, Spitze, Gummis, Verschlüsse und eine Anleitung, die dich ans Ziel bringt.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg" className="h-12 rounded-full px-8"><Link to="/projekte">Alle Projekte entdecken</Link></Button>
            <Button asChild size="lg" variant="outline" className="h-12 rounded-full px-8"><Link to="/sew-a-week">Kostenlos zur SEW A WEEK</Link></Button>
          </div>
        </div>
        <img src={roseHero} alt="Selbstgenähter BH Rose in Bordeaux (Beispielbild)" width={1280} height={1536} className="order-1 aspect-[4/5] w-full rounded-lg object-cover lg:order-2" />
      </section>

      {/* 1b – Neu hier? So startest du */}
      <section className="bg-blush py-16">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <p className="eyebrow">Neu hier?</p>
          <h2 className="mt-2 max-w-2xl text-4xl leading-tight sm:text-5xl">So startest du als Anfängerin – in zwei Schritten</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <div className="rounded-lg border border-border bg-card p-8">
              <span className="font-display text-5xl text-primary">1</span>
              <h3 className="mt-4 text-2xl">Projekt aussuchen</h3>
              <p className="mt-2 leading-relaxed text-muted-foreground">
                Wähle in der Projektwelt ein Modell, das dir gefällt. Für den Anfang empfehlen wir ein Projekt mit dem Badge „Erstes Projekt" oder „Anfänger" – zum Beispiel ein Höschen oder einen BH ohne Bügel.
              </p>
              <Button asChild variant="outline" className="mt-6 rounded-full px-6"><Link to="/projekte">Zur Projektwelt</Link></Button>
            </div>
            <div className="rounded-lg border border-border bg-card p-8">
              <span className="font-display text-5xl text-primary">2</span>
              <h3 className="mt-4 text-2xl">Set bestellen</h3>
              <p className="mt-2 leading-relaxed text-muted-foreground">
                Auf der Projektseite stellst du Farbe, Größe und Optionen ein – wir setzen daraus automatisch dein komplettes Materialset zusammen: Schnittmuster, Stoff, Spitze, Gummis und Verschlüsse in den richtigen Mengen. Dein kostenloser Nähkurs liegt schon im Paket.
              </p>
              <Button asChild className="mt-6 rounded-full px-6"><Link to="/projekte/$slug" params={{ slug: "bh-rose" }}>Beispiel: BH Rose zusammenstellen</Link></Button>
            </div>
          </div>
          <p className="mt-6 max-w-2xl text-sm text-muted-foreground">
            Danach heißt es nur noch: nähen. Begleitet wirst du vom kostenlosen Kurs, der Wissenswelt und deinem Nähbuddy – du bist nie allein.
          </p>
        </div>
      </section>

      {/* 2 – Wähle dein Nähprojekt (mit Schwierigkeits-Badge je Karte) */}
      <section className="mx-auto max-w-7xl px-4 py-16 lg:px-8">
        <div className="flex items-end justify-between">
          <h2 className="text-4xl sm:text-5xl">Wähle dein Nähprojekt</h2>
          <Link to="/projekte" className="hidden text-sm text-primary sm:block">Alle Projekte →</Link>
        </div>
        <div className="mt-10 grid grid-cols-2 gap-4 sm:gap-8 lg:grid-cols-4">
          {PROJECTS.slice(0, 4).map((p) => <ProjectCard key={p.slug} project={p} />)}
        </div>
      </section>

      {/* 3 – So funktioniert's */}
      <section className="bg-blush py-16">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 lg:grid-cols-2 lg:px-8">
          <img src={materials} alt="Materialien für einen BH (Beispielbild)" loading="lazy" className="w-full rounded-lg object-cover" />
          <ol className="space-y-8">
            {[
              ["Projekt wählen", "Such dir dein Schnittmuster aus – vom ersten Höschen bis zum Bügel-BH."],
              ["Set bestellen", "Farbe und Größe festlegen – wir stellen dein komplettes Materialset zusammen."],
              ["Nähen – mit Begleitung", "Mit Onlinekurs, Wissenswelt und deinem Nähbuddy."],
            ].map(([t, d], i) => (
              <li key={t} className="flex gap-5">
                <span className="font-display text-5xl text-primary">{i + 1}</span>
                <div><h3 className="text-2xl">{t}</h3><p className="mt-1 text-muted-foreground">{d}</p></div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 4 – Story von Jana */}
      <section className="mx-auto max-w-7xl px-4 py-16 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="eyebrow">Unsere Geschichte</p>
            <h2 className="mt-4 text-4xl leading-tight sm:text-6xl">120 BHs anprobiert.<br />Keiner hat gepasst.</h2>
            <div className="mt-6 max-w-xl space-y-3 leading-relaxed text-muted-foreground">
              <p>Zu enge Bügel, rutschende Träger, Cups, die einfach nicht zu meinem Körper passen wollten – ich habe sie alle anprobiert.</p>
              <p>Irgendwann hatte ich genug und habe meinen BH einfach selbst genäht. Heute zeige ich dir, wie du das auch schaffst: Schritt für Schritt, mit Wissen über Passform, Materialien und Schnitte.</p>
            </div>
            <Link to="/ueber-uns" className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-primary underline-offset-4 hover:underline">
              Mehr über uns <ArrowRight className="size-4" strokeWidth={1.5} />
            </Link>
          </div>
          <div>
            <img src={janaImg} alt="Hände beim Nähen an Spitze – Platzhalter für ein echtes Foto" loading="lazy" width={1024} height={768} className="aspect-[4/3] w-full rounded-lg object-cover" />
            <p className="mt-2 text-xs text-muted-foreground">Beispielbild – Platzhalter für ein echtes Foto.</p>
          </div>
        </div>
      </section>

      {/* 5 – Wissenswelt-Teaser */}
      <section className="bg-blush py-16">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow">Wissenswelt</p>
              <h2 className="mt-2 text-4xl sm:text-5xl">Kostenloses Wissen rund ums BH-Nähen</h2>
            </div>
            <Link to="/wissenswelt" className="inline-flex items-center gap-2 text-sm font-medium text-primary underline-offset-4 hover:underline">
              Zur Wissenswelt <ArrowRight className="size-4" strokeWidth={1.5} />
            </Link>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-3">
            {wissenTeaser.map((a) => (
              <Link key={a.slug} to="/wissen/$slug" params={{ slug: a.slug }} className="group block overflow-hidden rounded-lg border border-border bg-card">
                <img src={a.image} alt={a.imageAlt} loading="lazy" className="aspect-[16/10] w-full object-cover transition duration-700 group-hover:scale-105" />
                <div className="p-5">
                  <p className="eyebrow">{a.category}</p>
                  <h3 className="mt-2 text-2xl leading-snug">{a.title}</h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 6 – SEW-A-WEEK-Teaser */}
      <section className="mx-auto max-w-7xl px-4 py-16 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <img src={sewAWeekHero} alt="Selbstgenähter BH aus bordeauxfarbener Spitze mit Nähzubehör (Beispielbild)" loading="lazy" width={1600} height={912} className="aspect-[16/10] w-full rounded-lg object-cover" />
          <div>
            <p className="eyebrow">SEW A WEEK</p>
            <h2 className="mt-2 text-4xl leading-tight sm:text-5xl">Eine Woche ein BH: Dein Körper. Dein Schnitt. Dein BH.</h2>
            <ul className="mt-6 flex flex-wrap gap-2 text-xs">
              {["3 Live-Abende", "0 € Teilnahme", "Anfängerinnen willkommen"].map((f) => (
                <li key={f} className="flex items-center gap-1.5 rounded-full border border-border bg-card px-4 py-2"><CalendarDays className="size-3.5 text-primary" strokeWidth={1.5} />{f}</li>
              ))}
            </ul>
            <p className="mt-4 max-w-md leading-relaxed text-muted-foreground">Gemeinsam messen, schnitten und nähen – Schritt für Schritt begleitet von Jana.</p>
            <Button asChild size="lg" className="mt-6 h-12 rounded-full px-8"><Link to="/sew-a-week">{SEW_A_WEEK_CTA}</Link></Button>
          </div>
        </div>
      </section>

      {/* 7 – Club-Teaser */}
      <section className="bg-blush py-16">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 lg:grid-cols-2 lg:gap-16 lg:px-8">
          <div>
            <p className="eyebrow">BRA SEWING CLUB</p>
            <h2 className="mt-2 text-4xl leading-tight sm:text-5xl">Überraschungsbox alle 6 Wochen</h2>
            <p className="mt-4 max-w-xl leading-relaxed text-muted-foreground">
              Alle sechs Wochen eine frisch zusammengestellte Box mit Stoffen, Spitze und Kurzwaren für dein nächstes Dessous-Projekt – als FIRST TO SEW bist du dabei, bevor das Projekt im Shop erscheint.
            </p>
            <Button asChild size="lg" variant="outline" className="mt-6 h-12 rounded-full px-8"><Link to="/abo">Club entdecken</Link></Button>
          </div>
          <img src={clubBox} alt="Geöffnete Überraschungsbox mit Dessous-Materialien (Beispielbild)" loading="lazy" width={1024} height={768} className="aspect-[4/3] w-full rounded-lg object-cover" />
        </div>
      </section>

      {/* 8 – Testimonials (Platzhalter) */}
      <section className="mx-auto max-w-7xl px-4 py-16 lg:px-8">
        <p className="eyebrow">Platzhalter</p>
        <h2 className="mt-2 text-4xl sm:text-5xl">Das sagen unsere Näherinnen</h2>
        <p className="mt-3 text-sm text-muted-foreground">Platzhalter: Echte Stimmen von Näherinnen folgen.</p>
        <div className="mt-10 grid gap-6 sm:grid-cols-3">
          {[0, 1, 2].map((i) => (
            <figure key={i} className="rounded-lg border border-dashed border-border bg-card p-6">
              <span className="inline-block rounded-full bg-blush px-3 py-1 text-[11px] uppercase tracking-wider text-foreground/70">Platzhalter</span>
              <blockquote className="mt-4 font-display text-2xl leading-snug text-muted-foreground">
                „Hier steht bald die Stimme einer unserer Näherinnen.“
              </blockquote>
              <figcaption className="mt-4 text-sm text-muted-foreground">Vorname N. · Name folgt</figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* 9 – BRA LETTER */}
      <section className="mx-auto max-w-7xl px-4 pb-8 lg:px-8">
        <div className="rounded-xl bg-ink p-8 text-ink-foreground sm:p-12">
          <BraLetterForm />
        </div>
      </section>

      {/* Abschluss – Hinweis auf kostenlosen Kurs */}
      <section className="mx-auto max-w-7xl px-4 py-12 lg:px-8">
        <div className="grid items-center gap-8 rounded-xl border border-border bg-card p-8 sm:grid-cols-[auto_1fr_auto] sm:gap-10">
          <GraduationCap className="size-10 text-primary" strokeWidth={1.5} />
          <div>
            <h2 className="font-display text-2xl leading-snug sm:text-3xl">Schnittmuster gewählt? Dann liegt dein kostenloser Nähkurs automatisch im Paket.</h2>
            <p className="mt-2 text-sm text-muted-foreground">Auf jeder Projektseite – abwählbar, wie alles andere auch.</p>
          </div>
          <Gift className="hidden size-8 text-primary/40 sm:block" strokeWidth={1.5} />
        </div>
      </section>
    </>
  );
}
