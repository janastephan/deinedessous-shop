import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Check, Gift, Sparkles, Star, Play } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { PROJECTS } from "@/data/projects";
import { JINGLE_BRA, JINGLE_CONTENTS, JINGLE_DOORS, JINGLE_FAQ, publicDoorContent, type JingleColor, type JingleDoor } from "@/data/jingle-bra";
// Placeholder images (computer-generated) until real product photos exist.
import heroImg from "@/assets/jingle-bra-hero.jpg";
import setImg from "@/assets/jingle-bra-set.jpg";
import imgBordeaux from "@/assets/jingle-bra-bordeaux.jpg";
import imgBlau from "@/assets/jingle-bra-blau.jpg";
import imgGruen from "@/assets/jingle-bra-gruen.jpg";
import logo from "@/assets/logo.png";

const TITLE = "Jingle Bra Adventskalender 2026 | BH & Höschen selber nähen | Deine Dessous";
const DESC = "24 Türchen, ein selbstgenähtes Dessous-Set. Entdecke den Jingle Bra Adventskalender 2026 mit Spitze, Stoffen, Nähzubehör und kreativer Begleitung.";

export const Route = createFileRoute("/adventskalender")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { name: "keywords", content: "BH Adventskalender, Näh Adventskalender, Dessous Adventskalender, BH selber nähen, Höschen nähen, Dessous nähen, Adventskalender für Näherinnen, Nähgeschenk Weihnachten, Jingle Bra, Deine Dessous" },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "product" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: JingleBraPage,
});

const COLOR_IMG: Record<JingleColor, string> = { bordeaux: imgBordeaux, mitternachtsblau: imgBlau, tannengruen: imgGruen };
const STORE_KEY = "dd-jingle-bra-choice";
const TILE_TONES = ["bg-xmas-bordeaux", "bg-xmas-green", "bg-xmas-blue"];
const eur = (n: number) => n.toLocaleString("de-DE", { style: "currency", currency: "EUR" });
const bras = PROJECTS.filter((p) => p.type === "bh");
const panties = PROJECTS.filter((p) => p.type === "hoeschen");

const goldBtn = "inline-flex items-center justify-center gap-2 rounded-full bg-xmas-bordeaux px-7 py-3.5 text-sm font-medium tracking-wide text-xmas-cream shadow-lg transition hover:opacity-90";
const ghostBtn = "inline-flex items-center justify-center rounded-full border border-xmas-bordeaux px-7 py-3.5 text-sm font-medium text-xmas-bordeaux transition hover:bg-xmas-bordeaux/5";

function JingleBraPage() {
  const [color, setColor] = useState<JingleColor | null>(null);
  const [bra, setBra] = useState("");
  const [panty, setPanty] = useState("");
  const [door, setDoor] = useState<JingleDoor | null>(null);

  useEffect(() => {
    try {
      const s = JSON.parse(sessionStorage.getItem(STORE_KEY) ?? "{}");
      if (s.color) setColor(s.color);
      if (s.bra) setBra(s.bra);
      if (s.panty) setPanty(s.panty);
    } catch { /* ignore */ }
  }, []);
  useEffect(() => {
    sessionStorage.setItem(STORE_KEY, JSON.stringify({ color, bra, panty }));
  }, [color, bra, panty]);

  const chosen = JINGLE_BRA.colors.find((c) => c.id === color);
  const pickColor = (c: JingleColor) => {
    setColor(c);
    document.getElementById("bestellen")?.scrollIntoView({ behavior: "smooth" });
  };
  const order = () => {
    if (!color) {
      toast.error("Bitte wähle zuerst deine Farbvariante.");
      document.getElementById("farben")?.scrollIntoView({ behavior: "smooth" });
      return;
    }
    toast("Demo – Shopify ist noch nicht verbunden", { description: `Deine Auswahl (${chosen?.name}) wurde nicht bestellt.` });
  };

  return (
    <div className="bg-xmas-cream text-foreground">
      {/* Hero */}
      <section className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-12 lg:grid-cols-2 lg:px-8 lg:py-20">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.25em] text-xmas-gold">Deine kreative Auszeit im Advent</p>
          <h1 className="mt-4 font-display text-5xl italic leading-tight text-xmas-bordeaux sm:text-6xl lg:text-7xl">Jingle Bra, Jingle Bra … 🎄</h1>
          <p className="mt-3 font-display text-2xl sm:text-3xl">Der BH-Adventskalender ist da!</p>
          <p className="mt-6 text-lg font-medium">24 Türchen. 24 kleine Nähmomente. Ein selbstgenähtes Dessous-Set.</p>
          <div className="mt-4 space-y-3 text-muted-foreground">
            <p>Stell dir vor, du öffnest jeden Morgen ein kleines Türchen. Darin wartet ein neues Stück deines ganz persönlichen Dessous-Sets.</p>
            <p>Mal ist es wunderschöne Spitze, mal ein kleines Nähwerkzeug und manchmal eine ganz besondere Überraschung.</p>
            <p>Und an Weihnachten? Hältst du deinen selbstgenähten BH und dein passendes Höschen in den Händen. ❤️</p>
          </div>
          <p className="mt-6 font-display text-4xl text-xmas-bordeaux">{eur(JINGLE_BRA.price)}</p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <a href="#bestellen" className={goldBtn}>Meinen Jingle Bra sichern ❤️</a>
            <a href="#tuerchen" className={ghostBtn}>Entdecke die 24 Türchen</a>
          </div>
          <ul className="mt-6 grid gap-2 text-sm sm:grid-cols-3">
            {["24 Tage begleitetes Nähvergnügen", "3 wunderschöne Farbwelten", "BH & Höschen selbst nähen"].map((t) => (
              <li key={t} className="flex items-start gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0 text-xmas-gold" />{t}</li>
            ))}
          </ul>
        </div>
        <figure>
          <img src={heroImg} alt="Adventskalender mit 24 nummerierten Päckchen in Bordeaux, Blau und Grün" width={1600} height={1104} className="w-full rounded-2xl object-cover shadow-2xl" />
          <figcaption className="mt-2 text-xs text-muted-foreground">Beispielbild (computergeneriert) – echtes Produktfoto folgt.</figcaption>
        </figure>
      </section>

      {/* Farben */}
      <section id="farben" className="mx-auto max-w-7xl scroll-mt-24 px-4 py-16 lg:px-8">
        <h2 className="text-center font-display text-4xl sm:text-5xl">Welche Farbe darf Weihnachten bei dir einziehen?</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {JINGLE_BRA.colors.map((c) => {
            const active = color === c.id;
            return (
              <button key={c.id} type="button" onClick={() => pickColor(c.id)} aria-pressed={active}
                className={`group overflow-hidden rounded-2xl border-2 bg-card text-left transition ${active ? "border-xmas-gold shadow-xl" : "border-transparent hover:shadow-lg"}`}>
                <img src={COLOR_IMG[c.id]} alt={`Spitze und Lycra in ${c.name}`} loading="lazy" width={912} height={1104} className="aspect-[4/5] w-full object-cover transition group-hover:scale-[1.02]" />
                <div className="p-5">
                  <div className="flex items-center gap-2"><span className={`h-4 w-4 rounded-full ${c.tone}`} /><h3 className="font-display text-2xl">{c.name}</h3></div>
                  <p className="mt-1 text-sm text-muted-foreground">{c.text}</p>
                  <span className={`mt-4 inline-flex rounded-full px-4 py-2 text-sm ${active ? "bg-xmas-gold text-xmas-blue" : `${c.tone} text-xmas-cream`}`}>
                    {active ? "✓ Ausgewählt" : `${c.name} wählen`}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* So funktioniert's */}
      <section className="bg-xmas-blue py-16 text-xmas-cream">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <h2 className="font-display text-4xl sm:text-5xl">So funktioniert dein Jingle Bra</h2>
          <ol className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {[
              ["Wähle deine Lieblingsfarbe", "Bordeaux, Mitternachtsblau oder Tannengrün. Welche Farbe wird dein Weihnachts-Dessous-Set?"],
              ["Wähle deine Schnittmuster", "Du entscheidest, welchen BH und welches Höschen du nähen möchtest. Gutscheine für beide Schnittmuster sind enthalten – du wählst sie vor dem 1. Dezember, damit du direkt loslegen kannst."],
              ["Öffne jeden Tag ein Türchen", "Vom 1. bis 24. Dezember wartet täglich eine kleine Überraschung. Mit den passenden Anleitungen nähst du Schritt für Schritt dein Set."],
              ["Feiere dein fertiges Set", "Am 24. Dezember ist dein Set fertig – präsentiere es auf deinem neuen Dessousbügel."],
            ].map(([t, d], i) => (
              <li key={t} className="rounded-xl border border-xmas-gold/30 p-6">
                <p className="font-display text-4xl text-xmas-gold">0{i + 1}</p>
                <h3 className="mt-2 font-display text-2xl">{t}</h3>
                <p className="mt-2 text-sm opacity-80">{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 24 Türchen */}
      <section id="tuerchen" className="mx-auto max-w-7xl scroll-mt-24 px-4 py-16 lg:px-8">
        <h2 className="font-display text-4xl sm:text-5xl">Die 24 Türchen – deine Reise zum Dessous-Set</h2>
        <p className="mt-3 max-w-2xl text-muted-foreground">Erst dein Höschen (Türchen 1–10), dann dein BH (11–24). Tippe ein Türchen an.</p>
        <div className="mt-8 grid grid-cols-3 gap-3 sm:grid-cols-4 lg:grid-cols-6">
          {JINGLE_DOORS.map((d, i) => (
            <button key={d.day} type="button" onClick={() => setDoor(d)}
              className={`relative flex aspect-square flex-col items-center justify-center rounded-xl text-xmas-cream transition hover:-translate-y-1 hover:shadow-xl ${TILE_TONES[i % 3]} ${d.special ? "ring-4 ring-xmas-gold" : ""}`}>
              {d.special ? <Gift className="absolute right-2 top-2 h-4 w-4 text-xmas-gold" /> : <Star className="absolute right-2 top-2 h-3 w-3 text-xmas-gold/60" />}
              <span className="font-display text-4xl text-xmas-gold">{d.day}</span>
              <span className="mt-1 px-1 text-center text-[10px] uppercase tracking-wider opacity-80">{d.special ? (d.day === 6 ? "Nikolaus" : "Weihnachten") : `${d.day}.12.`}</span>
            </button>
          ))}
        </div>
      </section>
      <Dialog open={!!door} onOpenChange={(o) => !o && setDoor(null)}>
        <DialogContent>
          {door && (
            <DialogHeader>
              <p className="font-display text-5xl text-xmas-gold">{String(door.day).padStart(2, "0")}.12.</p>
              <DialogTitle className="font-display text-2xl">{publicDoorContent(door)}</DialogTitle>
              <DialogDescription>
                {door.special ? "Was genau drin ist, bleibt bis zum Öffnen eine Überraschung. 🎁" : <>Tagesaufgabe: {door.task}</>}
              </DialogDescription>
            </DialogHeader>
          )}
        </DialogContent>
      </Dialog>

      {/* Inhalt */}
      <section className="bg-card py-16">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <h2 className="font-display text-4xl sm:text-5xl">Was steckt alles in deinem Adventskalender?</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {JINGLE_CONTENTS.map((g) => (
              <div key={g.title} className="rounded-xl border border-border p-6">
                <h3 className="font-display text-2xl text-xmas-bordeaux">{g.title}</h3>
                <ul className="mt-4 space-y-2 text-sm">
                  {g.items.map((it) => <li key={it} className="flex gap-2"><Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-xmas-gold" />{it}</li>)}
                </ul>
              </div>
            ))}
          </div>
          <p className="mt-6 text-sm">Dazu passende digitale Nähbegleitung.</p>
          <p className="mt-2 max-w-3xl rounded-lg bg-muted p-4 text-sm text-muted-foreground">
            <strong>Hinweis:</strong> Je nach gewähltem Schnittmuster können zusätzliche schnittspezifische Materialien, beispielsweise BH-Bügel oder Bügelband, benötigt werden. Diese sind nicht automatisch enthalten.
          </p>
        </div>
      </section>

      {/* Digitale Begleitung */}
      <section className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 lg:grid-cols-2 lg:px-8">
        <div>
          <h2 className="font-display text-4xl sm:text-5xl">Du nähst nicht allein. ❤️</h2>
          <p className="mt-4 text-muted-foreground">Jeden Tag wartet nicht nur ein neues Türchen auf dich, sondern auch der nächste Schritt auf dem Weg zu deinem Dessous-Set.</p>
          <p className="mt-3 text-muted-foreground">Wir zeigen dir, wie du deine Materialien verarbeitest, worauf du achten musst und wie aus vielen kleinen Einzelteilen dein fertiges Set entsteht.</p>
        </div>
        <div className="rounded-2xl border border-border bg-card p-5 shadow-lg">
          <div className="flex items-center justify-between text-xs text-muted-foreground"><span>Tag 8 von 24</span><span>Vorschau</span></div>
          <div className="mt-2 h-1.5 rounded-full bg-muted"><div className="h-full w-1/3 rounded-full bg-xmas-gold" /></div>
          <div className="mt-4 flex aspect-video items-center justify-center rounded-lg bg-xmas-blue text-xmas-cream">
            <Play className="h-12 w-12 text-xmas-gold" /><span className="sr-only">Video folgt</span>
          </div>
          <p className="mt-4 font-display text-xl">08.12. – Velourgummi Beinausschnitt</p>
          <p className="text-sm text-muted-foreground">Tagesaufgabe: Verarbeite die Beinausschnitte.</p>
          <label className="mt-4 flex items-center gap-2 text-sm"><input type="checkbox" className="accent-xmas-bordeaux" /> Heute geschafft</label>
          <p className="mt-3 text-xs text-muted-foreground">Nur Vorschau – der Begleitbereich ist noch nicht gebaut, Video folgt.</p>
        </div>
      </section>

      {/* Zielgruppe */}
      <section className="mx-auto max-w-7xl px-4 pb-16 lg:px-8">
        <h2 className="font-display text-4xl sm:text-5xl">Für alle, die Weihnachten dieses Jahr etwas anders nähen wollen.</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {[
            ["Für Dessous-Nähanfängerinnen", "Du kannst bereits mit deiner Nähmaschine umgehen und möchtest dich an dein erstes Dessous-Set wagen."],
            ["Für erfahrene Dessous-Näherinnen", "Du liebst Spitze, schöne Materialien und kleine kreative Projekte."],
            ["Für alle, die sich selbst etwas schenken möchten", "24 Tage voller Vorfreude und am Ende ein Geschenk, das du selbst gemacht hast."],
          ].map(([t, d]) => (
            <div key={t} className="rounded-xl border-t-4 border-xmas-gold bg-card p-6"><h3 className="font-display text-2xl">{t}</h3><p className="mt-2 text-sm text-muted-foreground">{d}</p></div>
          ))}
        </div>
        <p className="mt-6 text-sm text-muted-foreground">Grundkenntnisse im Umgang mit einer Nähmaschine werden empfohlen. Die Verarbeitung und der Schwierigkeitsgrad hängen vom gewählten Schnittmuster ab.</p>
      </section>

      {/* Storytelling */}
      <section className="relative">
        <img src={setImg} alt="Selbstgenähtes Dessous-Set in Bordeaux auf einem Dessousbügel" loading="lazy" width={1600} height={1008} className="h-[560px] w-full object-cover" />
        <div className="absolute inset-0 bg-xmas-blue/70" />
        <div className="absolute inset-0 mx-auto flex max-w-3xl flex-col justify-center px-4 text-center text-xmas-cream">
          <h2 className="font-display text-4xl sm:text-5xl">Dieses Weihnachten schenkst du dir etwas, das du nicht kaufen kannst.</h2>
          <p className="mt-6 space-y-1 opacity-90">Zeit für dich. Zeit für etwas Schönes. Zeit, um aus einem Stück Spitze und ein bisschen Lycra etwas zu machen, das wirklich zu dir gehört.</p>
          <p className="mt-4 opacity-90">Und vielleicht ist das Schönste an deinem fertigen Set am Ende gar nicht der BH oder das Höschen. Sondern dieses Gefühl:</p>
          <p className="mt-4 font-display text-3xl italic text-xmas-gold">„Das habe ich selbst genäht.“ ❤️</p>
          <a href="#bestellen" className="mx-auto mt-8 inline-flex rounded-full bg-xmas-gold px-7 py-3.5 text-sm font-medium text-xmas-blue">Ich möchte dabei sein</a>
        </div>
      </section>

      {/* Bestellen */}
      <section id="bestellen" className="mx-auto max-w-5xl scroll-mt-24 px-4 py-16 lg:px-8">
        <div className="grid gap-8 rounded-2xl border border-border bg-card p-6 shadow-lg md:grid-cols-2 md:p-10">
          <div>
            <h2 className="font-display text-3xl">{JINGLE_BRA.name}</h2>
            <p className="mt-2 font-display text-4xl text-xmas-bordeaux">{eur(JINGLE_BRA.price)}</p>
            <ul className="mt-6 space-y-2 text-sm">
              {JINGLE_BRA.included.map((t) => <li key={t} className="flex gap-2"><Check className="h-4 w-4 shrink-0 text-xmas-gold" />{t}</li>)}
            </ul>
          </div>
          <div className="space-y-5">
            <fieldset>
              <legend className="text-sm font-medium">Farbvariante *</legend>
              <div className="mt-2 grid grid-cols-3 gap-2">
                {JINGLE_BRA.colors.map((c) => (
                  <button key={c.id} type="button" onClick={() => setColor(c.id)} aria-pressed={color === c.id}
                    className={`rounded-lg border-2 p-2 text-xs ${color === c.id ? "border-xmas-gold" : "border-border"}`}>
                    <span className={`mx-auto mb-1 block h-6 w-6 rounded-full ${c.tone}`} />{c.name}
                  </button>
                ))}
              </div>
            </fieldset>
            <label className="block text-sm font-medium">BH-Schnittmuster (Gutschein)
              <select value={bra} onChange={(e) => setBra(e.target.value)} className="mt-1 w-full rounded-md border border-input bg-background p-2 text-sm font-normal">
                <option value="">Später wählen (bis 30.11.)</option>
                {bras.map((p) => <option key={p.slug} value={p.slug}>{p.title}</option>)}
              </select>
            </label>
            <label className="block text-sm font-medium">Höschen-Schnittmuster (Gutschein)
              <select value={panty} onChange={(e) => setPanty(e.target.value)} className="mt-1 w-full rounded-md border border-input bg-background p-2 text-sm font-normal">
                <option value="">Später wählen (bis 30.11.)</option>
                {panties.map((p) => <option key={p.slug} value={p.slug}>{p.title}</option>)}
              </select>
            </label>
            {bra && (
              <p className="rounded-md bg-muted p-3 text-xs text-muted-foreground">
                Für deinen BH-Schnitt kann zusätzliches Zubehör nötig sein (z. B. Bügel, Bügelband).{" "}
                <Link to="/projekte/$slug" params={{ slug: bra }} className="text-primary underline">Passendes Zubehör ansehen</Link>
              </p>
            )}
            <div className="rounded-md border border-dashed border-border p-3 text-sm">
              <p className="font-medium">Deine Auswahl</p>
              <p className="text-muted-foreground">Farbe: {chosen?.name ?? "noch nicht gewählt"}</p>
              <p className="text-muted-foreground">BH: {bras.find((p) => p.slug === bra)?.title ?? "später"} · Höschen: {panties.find((p) => p.slug === panty)?.title ?? "später"}</p>
            </div>
            <button type="button" onClick={order} className={`${goldBtn} w-full`}>Jingle Bra für 249 € sichern ❤️</button>
            <p className="text-xs text-muted-foreground">Prototyp: Shopify ist noch nicht verbunden – es wird nichts bestellt.</p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-3xl px-4 pb-16 lg:px-8">
        <h2 className="font-display text-4xl">Häufige Fragen</h2>
        <Accordion type="single" collapsible className="mt-6">
          {JINGLE_FAQ.map(([q, a]) => (
            <AccordionItem key={q} value={q}><AccordionTrigger className="text-left">{q}</AccordionTrigger><AccordionContent>{a}</AccordionContent></AccordionItem>
          ))}
        </Accordion>
      </section>

      {/* Final CTA */}
      <section className="bg-xmas-bordeaux px-4 pb-28 pt-16 text-center text-xmas-cream md:pb-16">
        <h2 className="mx-auto max-w-3xl font-display text-4xl sm:text-5xl">24 Türchen. 2 Nähprojekte. 1 ganz besonderes Weihnachtsgeschenk.</h2>
        <p className="mt-4 opacity-90">Jingle Bra, Jingle Bra – dieses Jahr nähst du Weihnachten einfach selbst. ❤️</p>
        <p className="mt-6 font-display text-5xl text-xmas-gold">{eur(JINGLE_BRA.price)}</p>
        <a href="#bestellen" className="mt-6 inline-flex rounded-full bg-xmas-gold px-8 py-3.5 text-sm font-medium text-xmas-blue">Meinen Adventskalender sichern</a>
        <img src={logo} alt="Deine Dessous" loading="lazy" className="mx-auto mt-10 h-14 w-auto brightness-0 invert" />
      </section>

      {/* Sticky mobile buy */}
      <div className="fixed inset-x-0 bottom-0 z-40 flex items-center justify-between gap-3 border-t border-border bg-card/95 px-4 py-3 backdrop-blur md:hidden">
        <span className="font-display text-2xl text-xmas-bordeaux">{eur(JINGLE_BRA.price)}</span>
        <a href="#bestellen" className="rounded-full bg-xmas-bordeaux px-5 py-2.5 text-sm text-xmas-cream">Jingle Bra sichern ❤️</a>
      </div>
    </div>
  );
}
