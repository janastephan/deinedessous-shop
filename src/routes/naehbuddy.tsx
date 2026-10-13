import { createFileRoute, Link } from "@tanstack/react-router";
import { FaWhatsapp, FaHeart, FaRegEnvelope } from "react-icons/fa6";
import { useState } from "react";
import { toast } from "sonner";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Todo } from "@/components/shop/LegalPage";

export const Route = createFileRoute("/naehbuddy")({
  head: () => ({
    meta: [
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { title: "Nähbuddy – Buddy, dein bester Freund beim Nähen | Deine Dessous" },
      {
        name: "description",
        content:
          "Buddy ist dein Nähbuddy und immer für dich da: Was brauche ich für mein Projekt? Wie individualisiere ich mein Paket? Was nähe ich als Erstes? Schreib einfach per WhatsApp.",
      },
      { property: "og:title", content: "Nähbuddy – Buddy ist immer für dich da | Deine Dessous" },
      {
        property: "og:description",
        content:
          "Dein bester Freund in Sachen Nähen: Buddy beantwortet deine Fragen per WhatsApp – und Jana schreibt dir bei persönlichen Passformfragen.",
      },
    ],
  }),
  component: NaehbuddyPage,
});

const TEAM_EMAIL = "frage@deine.dessous.de";

const QUESTIONS = [
  {
    q: "Was brauche ich für mein Projekt?",
    a: "Buddy sagt dir, welche Materialien dein Schnitt wirklich braucht – von Spitze über Powernet bis zum Verschluss – und was du weglassen kannst.",
  },
  {
    q: "Wie kann ich mein Paket individualisieren?",
    a: "Farbe, Stoff, Trägerbreite oder Bügelgröße: Buddy zeigt dir, was du tauschen kannst und was zusammenpasst, damit dein Paket wirklich keins von der Stange ist.",
  },
  {
    q: "Was sollte ich als erstes nähen?",
    a: "Sag Buddy, wie viel Erfahrung du hast und worauf du Lust hast – dann sucht dir ein Projekt aus, bei dem du schnell ein Ergebnis in den Händen hältst.",
  },
];

const CHAT: { from: "user" | "buddy"; text: string }[] = [
  { from: "user", text: "Hi Buddy! Was brauche ich für meinen ersten BH mit Bügel?" },
  {
    from: "buddy",
    text: "Hallo! ♡ Du brauchst ein Schnittmuster, Spitze oder Tricot, Powernet, Unterbrust- und Picotgummi, Bügelband, Bügel, einen Verschluss sowie Ringe & Schieber. Am einfachsten ist unser Nähpaket „Dein erster BH“ – da ist alles abgestimmt.",
  },
  { from: "user", text: "Und wie kann ich mein Paket individualisieren?" },
  {
    from: "buddy",
    text: "Ganz einfach: Bei jedem Material kannst du auf „Austauschen“ klicken und deine Spitze, Farbe oder Trägerbreite wählen. Ich sag dir vorher, was zusammenpasst. ♡",
  },
  { from: "user", text: "Was sollte ich als erstes nähen?" },
  {
    from: "buddy",
    text: "Nimm ein Projekt, das dir richtig Lust macht. Ein Höschen ist schnell genäht und gibt dir Sicherheit – danach traut man sich auch an den Bügel-BH. Soll ich dir was raussuchen?",
  },
];

function notConnected(what: string) {
  toast(`${what} ist noch nicht angebunden`, {
    description:
      "WhatsApp läuft im Prototyp noch nicht – hier öffnet sich noch nichts. Sobald Buddy live ist, geht es mit einem Klick direkt weiter.",
  });
}

function ContactForm() {
  const [firstName, setFirstName] = useState("");
  const [email, setEmail] = useState("");
  const [question, setQuestion] = useState("");

  return (
    <form
      className="mt-10 border-t border-border pt-8"
      onSubmit={(e) => {
        e.preventDefault();
        toast("Kontaktformular ist noch nicht angebunden", {
          description: `Deine Frage wird aktuell noch nicht verschickt oder gespeichert. Schreib uns bis dahin direkt an ${TEAM_EMAIL}.`,
        });
      }}
    >
      <p className="eyebrow">Oder gleich hier fragen</p>
      <h3 className="mt-2 font-display text-2xl leading-snug text-foreground">Kontaktformular</h3>
      <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted-foreground">
        <Todo>Platzhalter – Formular ist noch nicht angebunden</Todo> Es wird noch nichts verschickt oder gespeichert.
      </p>

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <div>
          <Label htmlFor="nb-vorname">Vorname</Label>
          <Input
            id="nb-vorname"
            className="mt-2"
            required
            maxLength={50}
            autoComplete="given-name"
            placeholder="Dein Vorname"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
          />
        </div>
        <div>
          <Label htmlFor="nb-email">E-Mail-Adresse</Label>
          <Input
            id="nb-email"
            type="email"
            className="mt-2"
            required
            maxLength={255}
            autoComplete="email"
            placeholder="deine@email.de"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
      </div>

      <div className="mt-5">
        <Label htmlFor="nb-frage">Deine Frage</Label>
        <Textarea
          id="nb-frage"
          className="mt-2 min-h-32"
          required
          maxLength={1000}
          placeholder="Was möchtest du Jana oder dem Team fragen?"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
        />
      </div>

      <button
        type="submit"
        className="mt-6 inline-flex items-center gap-3 rounded-md bg-primary px-7 py-4 text-sm font-medium uppercase tracking-[0.15em] text-primary-foreground transition hover:bg-primary/90"
      >
        <FaRegEnvelope className="size-4" aria-hidden />
        Frage abschicken
      </button>
    </form>
  );
}

function NaehbuddyPage() {
  return (
    <>
      <section className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 lg:grid-cols-2 lg:gap-16 lg:px-8">
        <div>
          <p className="eyebrow">Dein Freund und Helfer – Buddy</p>
          <h1 className="mt-2 font-display text-5xl leading-tight text-foreground sm:text-6xl">
            Der beste Freund, der dir immer hilft, wenn du Hilfe brauchst.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
            Buddy ist an deiner Seite – vom ersten Maßband-Griff bis zum fertigen Verschluss. Ob du nicht weißt, welches
            Powernet zu deinem Schnitt passt, wie viel Spitze du brauchst oder ob dir einfach der Mut fehlt: Buddy ist da
            und antwortet meist in unter einer Minute. Bei persönlichen Passformfragen schreibt dir Jana selbst.
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
            <button
              type="button"
              onClick={() => notConnected("WhatsApp")}
              className="inline-flex items-center justify-center gap-3 rounded-md bg-primary px-7 py-4 text-sm font-medium uppercase tracking-[0.15em] text-primary-foreground transition hover:bg-primary/90"
            >
              <FaWhatsapp className="size-5" aria-hidden />
              Per WhatsApp fragen
            </button>
            <Link
              to="/projekte"
              className="inline-flex items-center justify-center gap-3 rounded-md border border-foreground bg-transparent px-7 py-4 text-sm font-medium uppercase tracking-[0.15em] text-foreground transition hover:bg-rose-soft/60"
            >
              <FaHeart className="size-4" aria-hidden />
              Jetzt dein Projekt wählen
            </Link>
          </div>

          <p className="mt-6 max-w-xl text-sm leading-relaxed text-muted-foreground">
            Antworten kommen von unserem Buddy (KI). Persönliche Fragen und Fotos beantwortet Jana selbst. Mit dem
            Klick öffnest du WhatsApp (Meta); es gelten unsere{" "}
            <Link to="/datenschutz" className="underline underline-offset-4 hover:text-foreground">
              Datenschutzhinweise
            </Link>
            .
          </p>
        </div>

        <div className="justify-self-center w-full max-w-md">
          <div className="overflow-hidden rounded-lg border border-border bg-card shadow-[var(--shadow-soft)]">
            <div className="border-b border-border px-6 py-4">
              <p className="flex items-center gap-2 font-medium text-foreground">
                <FaHeart className="size-3.5 text-primary" aria-hidden />
                Deine Dessous
              </p>
              <p className="mt-0.5 text-sm text-muted-foreground">Buddy · dein Nähbuddy (KI)</p>
            </div>
            <div className="flex flex-col gap-4 px-6 py-6">
              {CHAT.map((m, i) => (
                <div key={i} className={m.from === "user" ? "flex justify-end" : "flex justify-start"}>
                  <p
                    className={
                      m.from === "user"
                        ? "max-w-[85%] rounded-md bg-primary px-4 py-3 text-sm leading-relaxed text-primary-foreground"
                        : "max-w-[85%] rounded-md bg-rose-soft px-4 py-3 text-sm leading-relaxed text-foreground"
                    }
                  >
                    {m.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
          <p className="mt-4 text-right text-sm text-muted-foreground">
            Beispiel-Unterhaltung&ensp;·&ensp;powered by <span className="font-medium text-foreground">fein:ro</span>
          </p>
        </div>
      </section>

      <section className="border-t border-border bg-card/40">
        <div className="mx-auto max-w-6xl px-4 py-16 lg:px-8">
          <h2 className="font-display text-4xl leading-tight text-foreground">
            Drei Fragen, die du Buddy einfach schicken kannst
          </h2>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            Buddy kennt deine Projekte, deine Materialien und deine Größe. Schreib die Frage so, wie sie dir einfällt –
            auf gut Deutsch, mit Foto oder einfach nur mit „keine Ahnung“.
          </p>

          <ul className="mt-10 grid gap-6 sm:grid-cols-3">
            {QUESTIONS.map((item) => (
              <li
                key={item.q}
                className="flex flex-col rounded-lg border border-border bg-background p-6 shadow-[var(--shadow-soft)]"
              >
                <FaHeart className="size-4 text-primary" aria-hidden />
                <h3 className="mt-4 font-display text-2xl leading-snug text-foreground">{item.q}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.a}</p>
                <button
                  type="button"
                  onClick={() => notConnected("WhatsApp")}
                  className="mt-6 inline-flex items-center gap-2 self-start text-sm font-medium uppercase tracking-[0.15em] text-primary transition hover:text-foreground"
                >
                  <FaWhatsapp className="size-4" aria-hidden />
                  Buddy fragen
                </button>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 py-16 lg:px-8">
        <p className="eyebrow">FAQ</p>
        <h2 className="mt-2 font-display text-4xl leading-tight text-foreground">
          Die wichtigsten Fragen an Buddy
        </h2>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted-foreground">
          Hier findest du die Antworten schwarz auf weiß. Ist deine Frage nicht dabei? Buddy freut sich über jede
          Nachricht.
        </p>

        <Accordion type="single" collapsible className="mt-6">
          {[
            {
              q: "Was brauche ich für mein Projekt?",
              a: (
                <>
                  In der Materialliste deines Projekts ist alles vorausgewählt, was du brauchst – Stoff, Gummi,
                  Bügelband, Verschluss, Ringe und Schieber. Buddy sagt dir zusätzlich, was du getrost weglassen
                  kannst und was du besser doppelt nimmst.{" "}
                  <Link className="text-primary underline-offset-4 hover:underline" to="/projekte">
                    Projekt ansehen →
                  </Link>
                </>
              ),
            },
            {
              q: "Wie kann ich mein Paket individualisieren?",
              a: (
                <>
                  Bei jedem Material in der Liste steht ein „Austauschen“-Knopf. Dort wählst du Spitze, Farbe,
                  Trägerbreite oder Bügelgröße – Buddy prüft für dich, was zusammenpasst, damit am Ende alles
                  passt.
                </>
              ),
            },
            {
              q: "Was sollte ich als erstes nähen?",
              a: (
                <>
                  Am besten etwas, das dir richtig Lust macht. Ein Höschen ist schnell genäht und gibt Sicherheit,
                  der BH mit Bügel fällt danach leichter. Zum Modell Rose gibt es einen kostenlosen Nähkurs.{" "}
                  <Link className="text-primary underline-offset-4 hover:underline" to="/mass-nehmen">
                    So findest du deine Größe →
                  </Link>
                </>
              ),
            },
            {
              q: "Antwortet mir ein Mensch oder eine KI?",
              a: (
                <>
                  Buddy ist eine KI und kennt unsere Projekte, Materialien und Größen. Persönliche Passformfragen
                  und Fotos beantwortet Jana selbst.
                </>
              ),
            },
            {
              q: "Kann ich Buddy auch ein Foto schicken?",
              a: (
                <>
                  Ja – ein Foto von deinem Nähstück ist oft schneller erklärt als drei Absätze Text.{" "}
                  <Todo>Antwort noch festlegen</Todo>
                </>
              ),
            },
            {
              q: "Wann hat Buddy Zeit und was kostet das?",
              a: (
                <>
                  <Todo>Antwort noch festlegen</Todo>
                </>
              ),
            },
            {
              q: "Welche Nähmaschine und welches Zubehör brauche ich?",
              a: <Todo>Antwort noch festlegen</Todo>,
            },
          ].map((f, i) => (
            <AccordionItem key={f.q} value={`nb${i}`}>
              <AccordionTrigger className="text-left">{f.q}</AccordionTrigger>
              <AccordionContent className="text-muted-foreground">{f.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>

      <section className="border-t border-border bg-card/40">
        <div className="mx-auto max-w-5xl px-4 py-16 lg:px-8">
          <div className="rounded-lg border border-border bg-background p-8 shadow-[var(--shadow-soft)] sm:p-10">
            <div className="flex flex-col items-start gap-8 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="eyebrow">Lieber persönlich?</p>
                <h2 className="mt-2 font-display text-3xl leading-snug text-foreground sm:text-4xl">
                  Du möchtest lieber Jana oder jemanden aus unserem Team fragen?
                </h2>
                <p className="mt-4 max-w-xl text-lg leading-relaxed text-muted-foreground">
                  Dann schreib uns eine E-Mail – wir melden uns.
                </p>
              </div>
              <a
                href={`mailto:${TEAM_EMAIL}`}
                className="inline-flex shrink-0 items-center gap-3 rounded-md bg-primary px-7 py-4 text-sm font-medium uppercase tracking-[0.15em] text-primary-foreground transition hover:bg-primary/90"
              >
                <FaRegEnvelope className="size-4" aria-hidden />
                {TEAM_EMAIL}
              </a>
            </div>

            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
