import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Todo } from "@/components/shop/LegalPage";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import roseImg from "@/assets/rose-hero.jpg";
import setImg from "@/assets/set-black.jpg";
import pantyImg from "@/assets/panty-cream.jpg";
import sewingImg from "@/assets/rose-sewing.jpg";
import heroImg from "@/assets/community-hero.jpg";
import wissenImg from "@/assets/wissen.jpg";
import step1 from "@/assets/step-1.jpg";
import step2 from "@/assets/step-2.jpg";
import step3 from "@/assets/step-3.jpg";
import step4 from "@/assets/step-4.jpg";
import { FaInstagram, FaFacebookF, FaTiktok, FaYoutube, FaPinterestP } from "react-icons/fa6";

export const Route = createFileRoute("/community")({
  head: () => ({
    meta: [
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { title: "Community – insieme nähen | Deine Dessous" },
      { name: "description", content: "Fragen teilen, Fortschritte zeigen und gemeinsam Dessous nähen." },
      { property: "og:title", content: "Community – Deine Dessous" },
      { property: "og:description", content: "Fragen teilen, Fortschritte zeigen und gemeinsam Dessous nähen." },
    ],
  }),
  component: CommunityPage,
});

const SOCIALS = [
  { n: "Instagram", Icon: FaInstagram },
  { n: "Facebook", Icon: FaFacebookF },
  { n: "TikTok", Icon: FaTiktok },
  { n: "YouTube", Icon: FaYoutube },
  { n: "Pinterest", Icon: FaPinterestP },
];
const REVIEWS = [
  { q: "Ich hatte nie gedacht, dass ich einen BH nähen kann. Mit dem Guide hat es beim ersten Mal geklappt – und er sitzt perfekt!", n: "Anna, Beispiel-Bewertung" },
  { q: "Die Materialliste ist so übersichtlich. Alles kam zusammen an, ich musste nichts mehr suchen. Ich bin begeistert.", n: "Miriam, Beispiel-Bewertung" },
  { q: "Die Community ist unglaublich lieb. Wenn ich nicht weiterkam, hatte ich innerhalb kurzer Zeit eine Antwort.", n: "Sophie, Beispiel-Bewertung" },
];
const GALLERY = [
  { img: roseImg, t: "BH Rose" },
  { img: setImg, t: "Set in Schwarz" },
  { img: pantyImg, t: "Höschen in Creme" },
  { img: sewingImg, t: "Beim Nähen" },
];

function CommunityPage() {
  return (
    <div>
      <section className="bg-blush/50">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 lg:grid-cols-2 lg:px-8 lg:py-20">
          <div>
            <p className="eyebrow">Community</p>
            <h1 className="mt-2 text-5xl lg:text-6xl">Schritt für Schritt zur eigenen Unterwäsche- und Bademoden-Garderobe.</h1>
            <p className="mt-6 max-w-2xl text-lg text-muted-foreground">Gemeinsam nähen, statt allein zweifeln.</p>
            <Link to="/club" className="mt-8 inline-block rounded-full bg-primary px-7 py-3 text-sm font-medium text-primary-foreground">
              Komm in den BRA SEWING CLUB ❤️
            </Link>
          </div>
          <img src={heroImg} alt="Beim Nähen eines BHs aus rosa Spitze" width={1200} height={1008} className="aspect-[6/5] w-full rounded-lg object-cover" />
        </div>
      </section>

      <section id="erfolgsstories" className="scroll-mt-24 mx-auto max-w-5xl px-4 py-16 lg:px-8">
        <p className="eyebrow">Stimmen</p>
        <h2 className="mt-2 text-4xl">Das sagen unsere Kundinnen</h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          {REVIEWS.map((r) => (
            <div key={r.n} className="rounded-lg bg-blush p-6">
              <p className="text-lg text-primary" aria-label="5 von 5 Sternen">★★★★★</p>
              <p className="mt-2 font-display text-xl">„{r.q}“</p>
              <p className="mt-4 text-xs text-muted-foreground">{r.n}</p>
            </div>
          ))}
        </div>
        <p className="mt-4 text-xs text-muted-foreground"><Todo>Platzhalter-Bewertungen – vor Livegang durch echte Kundinnenstimmen ersetzen</Todo></p>
      </section>

      <section id="social" className="scroll-mt-24 bg-card py-16">
        <div className="mx-auto max-w-5xl px-4 lg:px-8">
          <h2 className="text-4xl">Hier findest du uns im Netz</h2>
          <div className="mt-8 flex flex-wrap gap-3">
            {SOCIALS.map(({ n, Icon }) => (
              <span key={n} className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-2 text-sm text-foreground">
                <Icon className="h-4 w-4 text-black" aria-hidden /> {n} <span className="text-xs text-muted-foreground">· Link folgt</span>
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 py-16 lg:px-8">
        <p className="eyebrow">Galerie</p>
        <h2 className="mt-2 text-4xl">Eure genähten Projekte</h2>
        <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {GALLERY.map((g) => (
            <figure key={g.t}>
              <img src={g.img} alt={g.t} loading="lazy" className="aspect-[3/4] w-full rounded-lg object-cover" />
              <figcaption className="mt-2 text-sm">{g.t}</figcaption>
              <p className="text-xs text-muted-foreground">Beispielbild · <Todo>Instagram der Näherin</Todo></p>
            </figure>
          ))}
        </div>

        <GalleryUpload />
      </section>

      <section className="mx-auto max-w-5xl px-4 pb-20 lg:px-8">
        <div className="rounded-lg border border-border p-8">
          <p className="eyebrow">Los geht's</p>
          <h2 className="mt-2 text-3xl">Starte dein erstes Projekt: So geht's</h2>
          <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ["Projekt auswählen, auf das du Lust hast", step1],
              ["Farbe bestimmen", step2],
              ["Lieblingsstoffe finden", step3],
              ["Bestellen und los nähen", step4],
            ].map(([s, img], i) => (
              <li key={s} className="overflow-hidden rounded-lg bg-blush/50">
                <img src={img} alt="" width={800} height={640} loading="lazy" className="aspect-[5/4] w-full object-cover" />
                <div className="p-5">
                <span className="font-display text-3xl text-primary">{i + 1}</span>
                <p className="mt-2 text-sm">{s}</p>
                </div>
              </li>
            ))}
          </ol>
          <Link to="/projekte" className="mt-6 inline-block rounded-full bg-primary px-7 py-3 text-sm font-medium text-primary-foreground">
            Jetzt dein Projekt wählen
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 pb-20 lg:px-8">
        <div className="overflow-hidden rounded-lg border border-border">
          <img src={wissenImg} alt="Nähbücher, Schnittmuster und Maßband auf einem Tisch" width={1600} height={800} loading="lazy" className="aspect-[2/1] w-full object-cover" />
          <div className="p-8">
          <h2 className="text-3xl">Alles, was du wissen musst – an einem Ort.</h2>
          <p className="mt-2 text-muted-foreground">Anleitungen, Materialkunde und Antworten in der Wissenswelt.</p>
          <Link to="/wissenswelt" className="mt-4 inline-block text-primary underline-offset-4 hover:underline">
            Zur Wissenswelt →
          </Link>
          </div>
        </div>
      </section>

      <section id="faq" className="scroll-mt-24 mx-auto max-w-5xl px-4 pb-20 lg:px-8">
        <p className="eyebrow">FAQ</p>
        <h2 className="mt-2 text-4xl">Häufige Fragen</h2>
        <Accordion type="single" collapsible className="mt-6">
          {[
            {
              q: "Brauche ich Vorkenntnisse?",
              a: (
                <>
                  Nein. Du suchst dir ein Projekt, das dir gefällt, und folgst dem Nähguide Schritt für
                  Schritt. Zum Modell Rose gibt es einen kostenlosen Nähkurs, sobald das Schnittmuster
                  Rose im Warenkorb liegt.
                </>
              ),
            },
            {
              q: "Wie finde ich meine BH-Größe?",
              a: (
                <>
                  Du misst ein paar Körperwerte und liest deine Größe in der Cup-Tabelle ab.{" "}
                  <Link className="text-primary underline-offset-4 hover:underline" to="/mass-nehmen">
                    So findest du deine Größe →
                  </Link>
                </>
              ),
            },
            {
              q: "Kann ich Materialien austauschen?",
              a: (
                <>
                  Ja. In der Materialliste ist alles vorausgewählt, was du für das Projekt brauchst.
                  Mit „Austauschen“ wählst du für jedes Teil eine Alternative.
                </>
              ),
            },
            {
              q: "Welche Nähmaschine und welches Zubehör brauche ich?",
              a: <Todo>Antwort noch festlegen</Todo>,
            },
            {
              q: "Wie lange dauert mein erstes Projekt?",
              a: <Todo>Antwort noch festlegen</Todo>,
            },
            {
              q: "Wo frage ich, wenn ich nicht weiterkomme?",
              a: (
                <>
                  In der Community und beim Nähbuddy. <Todo>Plattform und Zugang noch festlegen</Todo>{" "}
                  <Link className="text-primary underline-offset-4 hover:underline" to="/naehbuddy">
                    Zum Nähbuddy →
                  </Link>
                </>
              ),
            },
            {
              q: "Was, wenn ein Material nicht passt?",
              a: <Todo>Umtausch und Rückgabe noch festlegen</Todo>,
            },
          ].map((f, i) => (
            <AccordionItem key={f.q} value={`q${i}`}>
              <AccordionTrigger className="text-left">{f.q}</AccordionTrigger>
              <AccordionContent className="text-muted-foreground">{f.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
        <div className="mt-10 text-center">
          <Link
            to="/naehbuddy"
            className="inline-block rounded-full bg-primary px-7 py-3 text-sm font-medium text-primary-foreground"
          >
            Du hast weitere Fragen? Dann frag Buddy, deinen besten BH-Nähfreund
          </Link>
        </div>
      </section>
    </div>
  );
}

function GalleryUpload() {
  const [sent, setSent] = useState(false);
  const [fileName, setFileName] = useState("");
  const cls = "mt-1 w-full rounded-md border border-border bg-background px-3 py-2 text-sm";
  return (
    <div className="mt-10 rounded-lg border border-border bg-blush/40 p-6 lg:p-8">
      <h3 className="text-2xl">Zeig uns dein genähtes Projekt</h3>
      <p className="mt-1 text-sm text-muted-foreground">Lade ein Foto deines Ergebnisses hoch und erzähl uns, wie es dir gefallen hat.</p>
      {sent ? (
        <p className="mt-6 rounded-md bg-card p-4 text-sm" role="status">
          Danke! Das ist ein Demo-Formular – es wurde nichts gespeichert oder verschickt.
        </p>
      ) : (
        <form className="mt-6 grid gap-4 sm:grid-cols-2" onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
          <label className="text-sm">Dein Name
            <input required name="name" className={cls} />
          </label>
          <label className="text-sm">Dein Social-Media-Account (Instagram)
            <input name="instagram" placeholder="@deinname" className={cls} />
          </label>
          <label className="text-sm sm:col-span-2">Welches Set / Projekt hast du genäht?
            <input required name="projekt" placeholder="z. B. Set Hannah + Liv" className={cls} />
          </label>
          <label className="text-sm sm:col-span-2">Dein Foto
            <input required type="file" accept="image/*" onChange={(e) => setFileName(e.target.files?.[0]?.name ?? "")} className={cls} />
            {fileName && <span className="mt-1 block text-xs text-muted-foreground">{fileName}</span>}
          </label>
          <label className="text-sm sm:col-span-2">Dein Feedback
            <textarea required name="feedback" rows={4} className={cls} />
          </label>
          <div className="sm:col-span-2">
            <button type="submit" className="rounded-full bg-primary px-7 py-3 text-sm font-medium text-primary-foreground">Ergebnis einsenden</button>
            <p className="mt-2 text-xs text-muted-foreground">Demo: Das Formular speichert und verschickt noch nichts.</p>
          </div>
        </form>
      )}
    </div>
  );
}
