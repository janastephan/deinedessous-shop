import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Input } from "@/components/ui/input";
import { Todo } from "@/components/shop/LegalPage";
import {
  CURRENT_EDITION,
  EVENINGS,
  FAQ,
  HERO_FACTS,
  KURS_THEMEN,
  MATERIALIERS,
  PHASES,
  VORTEILE,
  WEGE,
  registrationView,
} from "@/data/sew-a-week";

import heroImg from "@/assets/sew-a-week-hero.jpg";
import materialienImg from "@/assets/sew-a-week-materialien.jpg";
import projektImg from "@/assets/sew-a-week-projekt.jpg";
import janaImg from "@/assets/ueber-uns-jana.jpg";

export const Route = createFileRoute("/sew-a-week")({
  head: () => ({
    meta: [
      { title: "SEW A WEEK – Deinen ersten BH selber nähen | Deine Dessous" },
      {
        name: "description",
        content:
          "Lerne in unserer kostenlosen SEW A WEEK, wie du deinen eigenen BH nähst. Dein Körper, dein Schnitt, dein BH – gemeinsam und Schritt für Schritt.",
      },
      { property: "og:type", content: "website" },
      { property: "og:title", content: "SEW A WEEK – Deinen ersten BH selber nähen" },
      {
        property: "og:description",
        content:
          "Drei gemeinsame Live-Termine, ein BH-Projekt und 0 € Teilnahme. Wir begleiten dich von deinen Maßen bis zu deinem selbstgenähten BH.",
      },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: SewAWeek,
});

const btnPrimary =
  "inline-flex items-center justify-center gap-2 rounded-full bg-primary px-7 py-3 text-sm font-medium tracking-wide text-primary-foreground transition hover:bg-primary/90";
const btnSecondary =
  "inline-flex items-center justify-center gap-2 rounded-full border border-border bg-card px-7 py-3 text-sm font-medium tracking-wide text-foreground transition hover:border-primary/40 hover:text-primary";

function SewAWeek() {
  const view = registrationView(CURRENT_EDITION);
  const projectSlug = CURRENT_EDITION.projectSlug;
  const [vorname, setVorname] = useState("");
  const [email, setEmail] = useState("");
  const [newsletter, setNewsletter] = useState(false);
  const [done, setDone] = useState(false);

  return (
    <div className="pb-24 md:pb-0">
      {/* 1 – HERO */}
      <section className="bg-blush">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 lg:grid-cols-[1.05fr_1fr] lg:px-8 lg:py-24">
          <div>
            <p className="eyebrow">Deine Dessous präsentiert</p>
            <h1 className="mt-4 font-display text-6xl leading-none lg:text-8xl">SEW A WEEK</h1>
            <p className="mt-4 font-display text-2xl text-primary lg:text-3xl">
              Dein Körper. Dein Schnitt. Dein BH.
            </p>
            <p className="mt-6 max-w-xl leading-relaxed text-muted-foreground">
              Du wolltest schon immer deinen eigenen BH nähen, wusstest aber nicht, wo du anfangen sollst?
              Dann bist du hier genau richtig. In unserer SEW A WEEK begleiten wir dich Schritt für Schritt –
              von deinen Maßen über deinen individuellen Schnitt bis zu deinem selbstgenähten BH.
            </p>

            <img
              src={heroImg}
              width={1600}
              height={912}
              alt="Selbstgenähter BH aus bordeauxfarbener Spitze mit Maßband, Schnittmusterpapier und Bügeln (Beispielbild)"
              className="mt-8 aspect-[16/10] w-full rounded-2xl object-cover shadow-soft lg:hidden"
            />

            <ul className="mt-8 flex flex-wrap gap-2">
              {HERO_FACTS.map((f) => (
                <li
                  key={f}
                  className="rounded-full border border-border bg-card px-4 py-2 text-xs tracking-wide text-foreground"
                >
                  {f}
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a href="#anmeldung" className={btnPrimary}>
                Kostenlos auf die Warteliste
              </a>
              {projectSlug ? (
                <Link to="/projekte/$slug" params={{ slug: projectSlug }} className={btnSecondary}>
                  Das Projekt ansehen
                </Link>
              ) : (
                <Link to="/projekte" className={btnSecondary}>
                  Alle Projekte ansehen
                </Link>
              )}
            </div>
            <p className="mt-3 text-sm text-muted-foreground">
              Kostenlos teilnehmen. Materialien nur kaufen, wenn du sie brauchst.
            </p>

            <div className="mt-8 rounded-2xl border border-border bg-card p-5">
              <p className="eyebrow">{view.statusLabel}</p>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {view.headline} {view.text}
              </p>
              <p className="mt-3 text-xs text-muted-foreground">
                Termine Abend 1: <Todo>noch nicht hinterlegt</Todo> · Abend 2: <Todo>noch nicht hinterlegt</Todo> ·
                Abend 3: <Todo>noch nicht hinterlegt</Todo>
              </p>
            </div>
          </div>

          <img
            src={heroImg}
            width={1600}
            height={912}
            alt="Selbstgenähter BH aus bordeauxfarbener Spitze mit Maßband, Schnittmusterpapier und Bügeln (Beispielbild)"
            className="hidden aspect-[16/10] w-full rounded-2xl object-cover shadow-soft lg:block"
          />
        </div>
      </section>

      {/* 2 – DAS PROBLEM */}
      <section className="bg-ink py-20 text-ink-foreground">
        <div className="mx-auto max-w-3xl px-4 text-center lg:px-8">
          <h2 className="font-display text-4xl leading-tight lg:text-5xl">
            120 BHs anprobiert. Keiner hat gepasst.
          </h2>
          <div className="mt-6 space-y-3 leading-relaxed opacity-90">
            <p>Zu enge Bügel. Rutschende Träger. Abstehende Cups. Einschneidende Unterbrustbänder.</p>
            <p>
              Vielleicht kennst du das auch: Du probierst einen BH nach dem anderen an und trotzdem sitzt keiner
              so, wie du es dir wünschst.
            </p>
            <p>Genau so ging es mir. Irgendwann habe ich beschlossen, meinen BH einfach selbst zu nähen.</p>
            <p>Und heute möchte ich dir zeigen, wie du das auch schaffen kannst.</p>
          </div>
          <p className="mt-8 font-display text-2xl italic text-rose lg:text-3xl">
            „Nicht dein Körper muss zum BH passen. Dein BH muss zu deinem Körper passen.“
          </p>
          <div className="mt-8">
            <a href="#anmeldung" className={btnPrimary}>
              Kostenlos auf die Warteliste
            </a>
          </div>
        </div>
      </section>

      {/* 3 – WAS IST SEW A WEEK? */}
      <section className="mx-auto max-w-6xl px-4 py-20 lg:px-8">
        <h2 className="font-display text-4xl leading-tight lg:text-5xl">Drei Termine. Eine Woche. Dein BH.</h2>
        <p className="mt-5 max-w-2xl leading-relaxed text-muted-foreground">
          In unserer SEW A WEEK nehmen wir uns gemeinsam Zeit für etwas, das beim BH-Kauf oft viel zu kurz
          kommt: deinen Körper und deine individuelle Passform. Wir messen, verstehen, passen an und nähen.
          Nicht einfach drauflos, sondern Schritt für Schritt.
        </p>
        <ol className="mt-12 grid gap-8 md:grid-cols-3">
          {PHASES.map((p, i) => (
            <li key={p.title} className="border-t border-border pt-5">
              <div className="flex items-baseline gap-3">
                <span className="font-display text-5xl text-primary">{p.no}</span>
                <span className="text-2xl" aria-hidden="true">{p.emoji}</span>
              </div>
              <p className="mt-3 font-display text-2xl uppercase tracking-wide">{p.title}</p>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.sub}</p>
              {i < PHASES.length - 1 && (
                <p className="mt-4 text-xs uppercase tracking-[0.2em] text-muted-foreground">
                  ↓ darauf aufbauend
                </p>
              )}
            </li>
          ))}
        </ol>
      </section>

      {/* 4 – DIE DREI LIVE-TERMINE IM DETAIL */}
      <section id="abende" className="bg-card py-20">
        <div className="mx-auto max-w-6xl px-4 lg:px-8">
          <p className="eyebrow">Die drei Live-Termine</p>
          <h2 className="mt-3 font-display text-4xl leading-tight lg:text-5xl">
            Was an den drei Abenden passiert
          </h2>
          <div className="mt-12 space-y-14">
            {EVENINGS.map((e) => (
              <article key={e.no} className="grid gap-8 border-t border-border pt-8 lg:grid-cols-[220px_1fr]">
                <div>
                  <p className="font-display text-5xl text-primary">0{e.no}</p>
                  <p className="mt-2 font-display text-2xl uppercase tracking-wide">
                    {e.emoji} {e.title}
                  </p>
                  <p className="mt-2 text-xs uppercase tracking-[0.18em] text-muted-foreground">
                    Abend {e.no} · Live via Zoom
                  </p>
                </div>
                <div>
                  <h3 className="font-display text-2xl leading-snug lg:text-3xl">{e.headline}</h3>
                  <ul className="mt-5 grid gap-2 sm:grid-cols-2">
                    {e.contents.map((c) => (
                      <li key={c} className="flex gap-2 text-sm leading-relaxed text-muted-foreground">
                        <span className="mt-0.5 text-primary">•</span>
                        {c}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-5 text-sm font-medium text-foreground">
                    Ziel: {e.goal}
                  </p>
                  {e.note && (
                    <p className="mt-4 rounded-xl border border-border bg-background p-4 text-sm leading-relaxed text-muted-foreground">
                      Wichtig: {e.note}
                    </p>
                  )}
                  {e.transparency && (
                    <p className="mt-4 rounded-xl bg-rose-soft p-4 text-sm leading-relaxed text-foreground">
                      {e.transparency}
                    </p>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5 – DEIN BH-NÄHPROJEKT */}
      <section className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-20 lg:grid-cols-2 lg:px-8">
        <img
          src={projektImg}
          loading="lazy"
          width={1200}
          height={1200}
          alt="Selbstgenähter Bügel-BH aus schwarzer Spitze mit roséfarbenen Cups an einem Holzbügel (Beispielbild)"
          className="aspect-square w-full rounded-2xl object-cover shadow-soft"
        />
        <div>
          <p className="eyebrow">Dein BH-Nähprojekt</p>
          <h2 className="mt-3 font-display text-4xl leading-tight lg:text-5xl">
            Wir nähen {CURRENT_EDITION.projectName}.
          </h2>
          <p className="mt-5 leading-relaxed text-muted-foreground">{CURRENT_EDITION.projectNote}</p>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            {CURRENT_EDITION.projectName} ist unser gemeinsames BH-Projekt. Du lernst, wie du eine passende
            Ausgangsgröße findest, deinen Schnitt anpasst und daraus Schritt für Schritt deinen eigenen BH
            nähst.
          </p>
          <div className="mt-7">
            {projectSlug ? (
              <Link to="/projekte/$slug" params={{ slug: projectSlug }} className={btnPrimary}>
                {CURRENT_EDITION.projectName} entdecken
              </Link>
            ) : (
              <Link to="/projekte" className={btnPrimary}>
                {CURRENT_EDITION.projectName} entdecken
              </Link>
            )}
          </div>
          <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
            Der Knopf führt zur Rose-Projektseite im Shop – nicht direkt in den Warenkorb.
          </p>
        </div>
      </section>

      {/* 6 – WAS BRAUCHE ICH? */}
      <section id="materialien" className="bg-card py-20">
        <div className="mx-auto max-w-6xl px-4 lg:px-8">
          <h2 className="font-display text-4xl leading-tight lg:text-5xl">
            Alles, was du brauchst. Nichts, was du nicht brauchst.
          </h2>
          <p className="mt-5 max-w-2xl leading-relaxed text-muted-foreground">
            Du musst nicht dein ganzes Nähzimmer neu ausstatten, um deinen ersten BH zu nähen. Schau zuerst,
            was du bereits zu Hause hast. Alles andere findest du bei uns.
          </p>
          <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {MATERIALIERS.map((m) => (
              <li key={m.title} className="rounded-2xl border border-border bg-background p-6">
                <p className="font-display text-2xl leading-snug">{m.title}</p>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{m.text}</p>
              </li>
            ))}
            <li className="rounded-2xl bg-rose-soft p-6">
              <img
                src={materialienImg}
                loading="lazy"
                width={1408}
                height={1008}
                alt="Aufgestellte Materialien für einen BH: Spitze, Lycra, Powernet, Körbchenfutter, Gummis, Träger, Verschluss, Bügel, Maßband und Schnittmusterpapier (Beispielbild)"
                className="aspect-[4/3] w-full rounded-xl object-cover"
              />
              <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
                Preise, Farben und Verfügbarkeit stehen bewusst nicht auf dieser Seite – sie kommen direkt aus
                dem Shop. <Todo>Shopify-Anbindung folgt</Todo>
              </p>
            </li>
          </ul>
          <div className="mt-10">
            {projectSlug ? (
              <Link to="/projekte/$slug" params={{ slug: projectSlug }} className={btnPrimary}>
                {CURRENT_EDITION.projectName} für die SEW A WEEK individuell zusammenstellen
              </Link>
            ) : (
              <Link to="/projekte" className={btnPrimary}>
                {CURRENT_EDITION.projectName} für die SEW A WEEK individuell zusammenstellen
              </Link>
            )}
          </div>
        </div>
      </section>

      {/* 7 – MATERIALIEN INDIVIDUELL */}
      <section className="mx-auto max-w-6xl px-4 py-20 lg:px-8">
        <h2 className="font-display text-4xl leading-tight lg:text-5xl">Du entscheidest, was du brauchst.</h2>
        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {WEGE.map((w, i) => (
            <div key={w.title} className="border-t border-border pt-5">
              <span className="font-display text-5xl text-primary">{i + 1}.</span>
              <p className="mt-2 font-display text-2xl leading-snug">{w.title}</p>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{w.text}</p>
            </div>
          ))}
        </div>
        <p className="mt-10 max-w-3xl rounded-xl border border-border bg-card p-5 text-sm leading-relaxed text-muted-foreground">
          Die Materialbestellung ist niemals Voraussetzung für die kostenlose Anmeldung. Verfügbare Farben
          übernehmen wir aus dem Shop – wir zeigen dir nur Farben, die wir tatsächlich liefern können.
        </p>
      </section>

      {/* 8 – ONLINEKURS */}
      <section className="bg-blush py-20">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 lg:grid-cols-2 lg:px-8">
          <div>
            <h2 className="font-display text-4xl leading-tight lg:text-5xl">
              Und wenn du einen Schritt nochmal sehen möchtest?
            </h2>
            <div className="mt-6 space-y-3 leading-relaxed text-muted-foreground">
              <p>Manchmal reicht es nicht, etwas einmal erklärt zu bekommen.</p>
              <p>
                Vielleicht möchtest du einen Arbeitsschritt anhalten, zurückspulen oder erst am nächsten Tag in
                Ruhe nachnähen. Genau deshalb entwickeln wir zu unseren BH-Nähprojekten ergänzende Onlinekurse
                mit den wichtigsten Arbeitsschritten.
              </p>
            </div>
            <p className="mt-6 font-display text-2xl text-primary">
              Anschauen. Pausieren. Zurückspulen. Nachnähen.
            </p>
            <div className="mt-7">
              <Link to="/projektkurse" className={btnSecondary}>
                Alle Projektkurse ansehen
              </Link>
            </div>
          </div>
          <div className="rounded-2xl border border-border bg-card p-7">
            <p className="eyebrow">Mögliche Kursthemen</p>
            <ul className="mt-4 grid gap-2 sm:grid-cols-2">
              {KURS_THEMEN.map((t) => (
                <li key={t} className="flex gap-2 text-sm leading-relaxed text-muted-foreground">
                  <span className="mt-0.5 text-primary">•</span>
                  {t}
                </li>
              ))}
            </ul>
            <p className="mt-5 border-t border-border pt-4 text-xs leading-relaxed text-muted-foreground">
              Der passende Onlinekurs zu einem Schnittmuster wird kostenlos angeboten. Der Kurs zu Rose ist
              fertig und liegt automatisch im Paket, sobald das Schnittmuster Rose dabei ist – Häkchen gesetzt
              und abwählbar. Die Kurse zu den anderen Schnitten produzieren wir gerade.
            </p>
          </div>
        </div>
      </section>

      {/* 9 – ÜBER JANA */}
      <section className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-20 lg:grid-cols-[0.85fr_1fr] lg:px-8">
        <img
          src={janaImg}
          loading="lazy"
          width={768}
          height={960}
          alt="Jana im Nähstudio (Beispielbild)"
          className="aspect-[4/5] w-full rounded-2xl object-cover shadow-soft"
        />
        <div>
          <h2 className="font-display text-4xl leading-tight lg:text-5xl">Hi, ich bin Jana. 👋</h2>
          <p className="mt-3 font-display text-2xl text-primary">Deine BH-Näh-Expertin.</p>
          <div className="mt-6 space-y-3 leading-relaxed text-muted-foreground">
            <p>Ich habe über 120 BHs anprobiert. Keiner hat wirklich gepasst.</p>
            <p>
              Irgendwann hatte ich genug von drückenden Bügeln, rutschenden Trägern und Cups, die einfach nicht
              zu meinem Körper passen wollten.
            </p>
            <p>
              Also habe ich angefangen, mich intensiv mit BH-Schnitten, Materialien und Passform zu beschäftigen.
            </p>
            <p>Heute möchte ich dir zeigen, dass BH-Nähen keine unüberwindbare Königsdisziplin ist.</p>
            <p>Du musst nicht schon alles können. Du musst nur bereit sein, anzufangen.</p>
            <p>Den Rest lernen wir Schritt für Schritt.</p>
          </div>
          <div className="mt-7">
            <Link to="/ueber-uns" className={btnSecondary}>
              Mehr über uns
            </Link>
          </div>
        </div>
      </section>

      {/* 10 – WARUM SEW A WEEK? */}
      <section className="bg-card py-20">
        <div className="mx-auto max-w-6xl px-4 lg:px-8">
          <h2 className="font-display text-4xl leading-tight lg:text-5xl">
            Gemeinsam macht Nähen einfach mehr Spaß.
          </h2>
          <p className="mt-5 max-w-2xl leading-relaxed text-muted-foreground">
            Du sitzt nicht allein vor einer Anleitung und fragst dich, was du jetzt machen sollst. Wir treffen
            uns live, arbeiten an unserem gemeinsamen Projekt und lernen voneinander. Du kannst Fragen stellen,
            deine Fortschritte teilen und erleben, dass andere Frauen vor ganz ähnlichen Herausforderungen
            stehen.
          </p>
          <ul className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {VORTEILE.map((v) => (
              <li key={v.title} className="border-t border-border pt-5">
                <p className="font-display text-2xl leading-snug">{v.title}</p>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{v.text}</p>
              </li>
            ))}
          </ul>
          <p className="mt-10 max-w-3xl rounded-xl bg-rose-soft p-5 text-sm leading-relaxed text-foreground">
            Transparent gesagt: Die Live-Termine bilden den gemeinsamen Rahmen. Die individuelle
            Schnittanpassung und das Fertigstellen können zusätzliche Zeit erfordern.
          </p>
        </div>
      </section>

      {/* 11 – FAQ */}
      <section id="faq" className="mx-auto max-w-3xl px-4 py-20 lg:px-8">
        <h2 className="font-display text-4xl leading-tight lg:text-5xl">Häufige Fragen</h2>
        <Accordion type="single" collapsible className="mt-8">
          {FAQ.map((f, i) => (
            <AccordionItem key={f.q} value={`q${i}`}>
              <AccordionTrigger className="text-left">{f.q}</AccordionTrigger>
              <AccordionContent className="text-muted-foreground">{f.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
        <p className="mt-8 text-sm text-muted-foreground">
          Noch etwas offen?{" "}
          <Link to="/naehbuddy" className="text-primary underline-offset-4 hover:underline">
            Frag Buddy, deinen besten BH-Nähfreund
          </Link>
          .
        </p>
      </section>

      {/* 12 – ANMELDUNG */}
      <section id="anmeldung" className="bg-ink py-20 text-ink-foreground">
        <div className="mx-auto max-w-xl px-4 lg:px-8">
          <div className="text-center">
            <p className="eyebrow text-rose">{view.statusLabel}</p>
            <h2 className="mt-3 font-display text-4xl leading-tight lg:text-5xl">
              Bist du bereit für deinen eigenen BH? 👙
            </h2>
            <p className="mt-5 leading-relaxed opacity-90">
              Dann komm zur nächsten SEW A WEEK. Drei gemeinsame Termine. Ein BH-Projekt. Und ganz viel Wissen,
              das du auch für deine nächsten Dessous-Projekte nutzen kannst.
            </p>
          </div>

          {done ? (
            <div className="mt-10 rounded-2xl border border-rose/40 bg-ink-foreground/5 p-7">
              <p className="font-display text-3xl">Danke{vorname ? `, ${vorname}` : ""}! ❤️</p>
              <p className="mt-4 text-sm leading-relaxed opacity-90">
                So soll es später laufen: Du bekommst eine Bestätigungs-E-Mail mit Double-Opt-in, danach deine
                Termine, die Vorbereitungshinweise für Abend 1 und rechtzeitig vor jedem Termin den Zoom-Link.
              </p>
              <p className="mt-4 rounded-xl bg-rose-soft p-4 text-xs leading-relaxed text-foreground">
                Diese Anmeldung ist noch nicht angebunden. Es wurde nichts gespeichert und keine E-Mail
                verschickt – <Todo>ActiveCampaign-Anbindung folgt</Todo>.
              </p>
              <button
                type="button"
                onClick={() => setDone(false)}
                className="mt-5 text-sm underline underline-offset-4"
              >
                Weitere Person eintragen
              </button>
            </div>
          ) : (
            <form
              className="mt-10 space-y-4"
              onSubmit={(e) => {
                e.preventDefault();
                setDone(true);
                toast(view.mode === "anmeldung" ? "Anmeldung ist noch nicht angebunden" : "Warteliste ist noch nicht angebunden", {
                  description:
                    "Es wurde nichts gespeichert und keine E-Mail verschickt. Sobald die Anbindung steht, trägst du dich hier wirklich ein.",
                });
              }}
            >
              <div>
                <label htmlFor="saw-vorname" className="text-xs uppercase tracking-[0.18em] opacity-80">
                  Vorname
                </label>
                <Input
                  id="saw-vorname"
                  required
                  value={vorname}
                  onChange={(e) => setVorname(e.target.value)}
                  placeholder="Dein Vorname"
                  className="mt-2 bg-ink-foreground text-ink"
                />
              </div>
              <div>
                <label htmlFor="saw-email" className="text-xs uppercase tracking-[0.18em] opacity-80">
                  E-Mail-Adresse
                </label>
                <Input
                  id="saw-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="deine@email.de"
                  className="mt-2 bg-ink-foreground text-ink"
                />
              </div>
              <label className="flex items-start gap-3 text-sm leading-relaxed opacity-90">
                <input
                  type="checkbox"
                  checked={newsletter}
                  onChange={(e) => setNewsletter(e.target.checked)}
                  className="mt-1 h-4 w-4 shrink-0 accent-primary"
                />
                Ja, ich möchte auch den BRA LETTER mit Nähtipps, Passformwissen und Neuigkeiten von Deine
                Dessous erhalten.
              </label>
              <button type="submit" className={btnPrimary + " w-full"}>
                {view.cta}
              </button>
              <p className="text-center text-sm opacity-80">{view.hint}</p>
              <p className="text-center text-xs opacity-70">
                Event-Anmeldung und Newsletter behandeln wir getrennt. Für die Teilnahme am Event ist keine
                Kaufverpflichtung nötig.
              </p>
            </form>
          )}
        </div>
      </section>

      <p className="mx-auto max-w-3xl px-4 pb-10 text-center text-xs leading-relaxed text-muted-foreground lg:px-8">
        Hinweis: Alle Bilder auf dieser Seite sind computergenerierte Beispielbilder. Termine, Zoom-Links,
        Preise und Kurse werden erst angezeigt, wenn sie tatsächlich feststehen.
      </p>

      {/* Sticky CTA für Mobilgeräte */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-card/95 p-3 backdrop-blur md:hidden">
        <a href="#anmeldung" className={btnPrimary + " w-full"}>
          Kostenlos auf die Warteliste
        </a>
      </div>
    </div>
  );
}
