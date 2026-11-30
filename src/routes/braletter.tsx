import { createFileRoute, Link } from "@tanstack/react-router";
import { BookOpen, Heart, Mail, Ruler, Scissors, Sparkles, Users, Gift, Camera } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { BraletterForm } from "@/components/shop/BraletterForm";
import heroImg from "@/assets/community-hero.jpg";
const DESCRIPTION = "BH-Nähwissen, kreative Inspiration und Tipps direkt aus unserem Nähstudio. Dein BRAletter für 0 €, persönlich von Jana.";
export const Route = createFileRoute("/braletter")({ head: () => ({ meta: [
  { title: "LOVE AT FIRST BRAletter. | Deine Dessous" }, { name: "description", content: DESCRIPTION },
  { property: "og:title", content: "LOVE AT FIRST BRAletter. | Deine Dessous" }, { property: "og:description", content: DESCRIPTION },
  { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" },
] }), component: BraletterPage });
const contents = [
  { title: "Passform & BH-Wissen", Icon: Ruler, text: "Verstehe deinen Körper, entdecke die Geheimnisse einer perfekten BH-Passform und lerne, worauf es wirklich ankommt." },
  { title: "Nähtipps & Tricks", Icon: Scissors, text: "Von der richtigen Nadel bis zum perfekt eingesetzten Bügel: praktische Tipps, die dein nächstes Nähprojekt leichter machen." },
  { title: "Schnittmuster & Projekte", Icon: Sparkles, text: "Erfahre als Erste von neuen Schnittmustern, Stoffpaketen und kreativen Dessous-Projekten." },
  { title: "Kurse & gemeinsame Nähaktionen", Icon: Users, text: "Verpasse keine Onlinekurse für 0 €, gemeinsamen Nähaktionen oder Live-Veranstaltungen." },
  { title: "Exklusive Aktionen", Icon: Gift, text: "Freu dich auf besondere Angebote, Überraschungen und Aktionen nur für unsere Community." },
  { title: "Hinter den Kulissen", Icon: Camera, text: "Begleite Jana und das Team von Deine Dessous bei neuen Schnittmustern, Materialentscheidungen und im täglichen Nähstudio-Chaos." },
];
const faq = [
  { q: "Was kostet der BRAletter?", a: "Nichts! Du bekommst den BRAletter für 0 €." },
  { q: "Wie oft bekomme ich Post?", a: "In der Regel einmal pro Woche. Bei besonderen Aktionen oder Veranstaltungen kann es zusätzliche E-Mails geben." },
  { q: "Muss ich bereits BHs nähen können?", a: "Überhaupt nicht! Egal, ob du gerade erst anfängst oder bereits Dessous nähst, der BRAletter ist für dich da." },
  { q: "Kann ich mich jederzeit abmelden?", a: "Natürlich! In jeder E-Mail findest du einen Link, über den du dich jederzeit abmelden kannst." },
];
function BraletterPage() {
  return <div>
    <section id="anmelden" className="relative scroll-mt-28 overflow-hidden">
      <img src={heroImg} alt="BH-Nähen im Nähstudio" className="absolute inset-0 h-full w-full object-cover" />
      <div className="relative mx-auto max-w-6xl px-4 py-12 lg:px-8 lg:py-14"><div className="max-w-2xl rounded-lg bg-background/90 p-6 text-foreground shadow-lg backdrop-blur-sm lg:p-8"><p className="text-xs font-medium uppercase tracking-[0.2em]">POST AUS DEM NÄHSTUDIO · FÜR 0 €</p><h1 className="mt-3 max-w-3xl text-5xl leading-tight lg:text-6xl">LOVE AT FIRST BRAletter.</h1><p className="mt-4 font-display text-2xl">Dein Postfach kann jetzt Dessous!</p><p className="mt-5 max-w-xl leading-relaxed">Du liebst schöne Stoffe, möchtest endlich einen BH nähen, der wirklich passt, oder suchst neue Ideen für dein nächstes Dessous-Projekt? Dann ist der BRAletter genau das Richtige für dich!</p><BraletterForm buttonText="JA, ICH WILL DEN BRALETTER! ♡" /></div></div>
    </section>
    <section className="mx-auto grid max-w-6xl gap-6 px-4 py-10 sm:grid-cols-3 lg:px-8">{[{ Icon: BookOpen, text: "Wissen, das dich weiterbringt" }, { Icon: Heart, text: "Inspiration für dein nächstes Projekt" }, { Icon: Mail, text: "Eine persönliche Nachricht von Jana" }].map(({ Icon, text }) => <div key={text} className="flex items-center gap-3"><Icon className="h-6 w-6 shrink-0 text-primary" aria-hidden /><p className="text-sm">{text}</p></div>)}</section>
    <section className="bg-blush/50 py-16"><div className="mx-auto max-w-6xl px-4 lg:px-8"><p className="eyebrow">WAS STECKT IM BRALETTER?</p><h2 className="mt-2 max-w-3xl text-4xl">Ein bisschen Spitze. Ganz viel Wissen. Und jede Menge Nähfreude.</h2><p className="mt-4 text-muted-foreground">BH-Nähwissen, kreative Inspiration und Tipps direkt aus unserem Nähstudio.</p><div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{contents.map(({ title, text, Icon }) => <div key={title} className="rounded-lg border border-border bg-card p-6"><Icon className="h-6 w-6 text-primary" aria-hidden /><h3 className="mt-4 text-2xl">{title}</h3><p className="mt-3 text-sm leading-relaxed text-muted-foreground">{text}</p></div>)}</div></div></section>
    <section className="mx-auto max-w-6xl px-4 py-16 lg:px-8"><p className="eyebrow">VON MIR FÜR DICH</p><div className="mt-6 grid items-start gap-8 md:grid-cols-[1fr_1.4fr]"><div className="flex aspect-[4/5] items-center justify-center rounded-lg border border-dashed border-border bg-secondary p-6 text-muted-foreground"><div className="text-center"><Camera className="mx-auto h-8 w-8" aria-hidden /><p className="mt-3 text-sm">Foto-Platzhalter Jana</p></div></div><div><h2 className="text-4xl">Hi, ich bin Jana! ♡</h2><p className="mt-4 font-display text-2xl text-primary">120 BHs anprobiert. Keiner hat gepasst.</p><div className="mt-5 space-y-4 leading-relaxed text-muted-foreground"><p>Ich weiß genau, wie frustrierend es ist, wenn kein BH wirklich passt. Ich habe selbst 120 BHs anprobiert und keinen einzigen gefunden, der mich glücklich gemacht hat.</p><p>Also habe ich angefangen, meine BHs selbst zu nähen.</p><p>Heute möchte ich dir zeigen, dass BH-Nähen keine Königsdisziplin ist, sondern etwas, das du Schritt für Schritt lernen kannst.</p><p>Mit dem BRAletter nehme ich dich regelmäßig mit in meine Welt, teile mein Wissen und zeige dir, wie du dir deinen ganz persönlichen Lieblings-BH nähen kannst.</p><p>Ich zeige dir, wie.</p><p className="font-display text-2xl text-foreground">Deine Jana ♡</p></div><Button asChild size="lg" className="mt-6 h-auto min-h-12 whitespace-normal rounded-full py-3"><Link to="/braletter" hash="anmelden">JA, ICH WILL DEN BRALETTER!</Link></Button></div></div></section>
    <section className="mx-auto max-w-6xl px-4 pb-16 lg:px-8"><h2 className="text-4xl">Du und der BRAletter?</h2><p className="mt-3 font-display text-2xl text-primary">Das könnte Liebe werden!</p><div className="mt-8 grid gap-5 sm:grid-cols-3">{[
      { title: "Du möchtest deinen ersten BH nähen?", text: "Wir begleiten dich von den ersten Fragen bis zu deinem selbst genähten Lieblingsstück." },
      { title: "Du nähst bereits Dessous?", text: "Entdecke neue Techniken, Materialien, Schnittmuster und jede Menge Inspiration." },
      { title: "Du liebst schöne Stoffe und kreative Projekte?", text: "Lass dich regelmäßig inspirieren und entdecke, was mit deiner Nähmaschine alles möglich ist." },
    ].map((item, index) => <div key={item.title} className="rounded-lg border border-border bg-card p-6"><p className="font-display text-3xl text-primary">0{index + 1} ♡</p><h3 className="mt-3 text-2xl">{item.title}</h3><p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.text}</p></div>)}</div></section>
    <section className="bg-blush/50 py-16"><div className="mx-auto max-w-3xl px-4 lg:px-8"><h2 className="text-4xl">Dein nächster Lieblings-BH beginnt vielleicht mit einer E-Mail.</h2><p className="mt-4 font-display text-2xl">Ein bisschen Dessous-Liebe für dein Postfach. ♡</p><p className="mt-4 text-muted-foreground">Hol dir Inspiration und Wissen, für 0 €, unkompliziert und jederzeit wieder abbestellbar.</p><BraletterForm buttonText="BRALETTER ABONNIEREN ♡" /></div></section>
    <section className="mx-auto max-w-3xl px-4 py-16 lg:px-8"><p className="eyebrow">GUT ZU WISSEN</p><h2 className="mt-2 text-4xl">Noch eine Frage?</h2><Accordion type="single" collapsible className="mt-6">{faq.map((item, index) => <AccordionItem key={item.q} value={`letter-${index}`}><AccordionTrigger className="text-left">{item.q}</AccordionTrigger><AccordionContent className="text-muted-foreground">{item.a}</AccordionContent></AccordionItem>)}</Accordion></section>
  </div>;
}
