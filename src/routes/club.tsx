import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { BookOpen, ClipboardList, Play, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { ClubRegistration } from "@/components/shop/ClubRegistration";
import heroImg from "@/assets/community-hero.jpg";

const DESCRIPTION = "Dein kostenloser BRA SEWING CLUB: Projektkurse, Guides und Zusatzinhalte rund ums BH-Nähen an einem Ort.";

export const Route = createFileRoute("/club")({
  head: () => ({ meta: [
    { title: "BRA SEWING CLUB | Deine Dessous" },
    { name: "description", content: DESCRIPTION },
    { property: "og:title", content: "BRA SEWING CLUB | Deine Dessous" },
    { property: "og:description", content: DESCRIPTION },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ] }),
  component: ClubPage,
});

const FAQ = [
  { q: "Kostet der Club etwas?", a: "Nein. Der BRA SEWING CLUB ist kostenlos. Du registrierst dich nur mit deiner E-Mail-Adresse." },
  { q: "Was ist der Unterschied zum BH-Näh-Abo?", a: "Der Club ist dein kostenloser Bereich mit Kursen, Guides und Zusatzinhalten. Das BH-Näh-Abo ist eine kostenpflichtige Materialbox, die alle sechs Wochen zu dir kommt. Mit dem Abo schaltest du im Club zusätzliche Inhalte frei." },
  { q: "Kann ich mein Konto wieder löschen?", a: "Ja, jederzeit. Schreib uns einfach an frage@deine-dessous.de." },
];

function ClubPage() {
  const [registrationOpen, setRegistrationOpen] = useState(false);
  const cardClass = "rounded-lg border border-border bg-card p-6";
  const linkClass = "mt-5 inline-block text-sm text-primary underline-offset-4 hover:underline";
  return (
    <div>
      <section className="relative overflow-hidden">
        <img src={heroImg} alt="Beim Nähen eines BHs aus rosa Spitze" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-ink/70" />
        <div className="relative mx-auto max-w-6xl px-4 py-14 text-background lg:px-8 lg:py-20">
          <p className="text-xs font-medium uppercase tracking-[0.2em]">KOSTENLOS DABEI SEIN</p>
          <h1 className="mt-3 max-w-2xl text-5xl leading-tight lg:text-6xl">BRA SEWING CLUB</h1>
          <p className="mt-4 font-display text-2xl">Dein Ort für alles rund ums BH-Nähen. ♡</p>
          <p className="mt-5 max-w-xl leading-relaxed">Registriere dich kostenlos mit deiner E-Mail-Adresse. Dann findest du alle Kurse, Guides und Zusatzinhalte an einem Ort und kannst jederzeit weiternähen, wo du aufgehört hast.</p>
          <Button onClick={() => setRegistrationOpen(true)} size="lg" className="mt-7 h-auto min-h-12 whitespace-normal rounded-full py-3">KOSTENLOS REGISTRIEREN</Button>
          <p className="mt-4 text-sm"><Link to="/mein-club" className="underline-offset-4 hover:underline">Schon dabei? Hier einloggen →</Link></p>
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-4 py-16 lg:px-8">
        <p className="eyebrow">DAS WARTET AUF DICH</p>
        <h2 className="mt-2 text-4xl">Alles an einem Ort</h2>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <div className={cardClass}><BookOpen className="h-6 w-6 text-primary" aria-hidden /><h3 className="mt-4 text-2xl">Kostenlose Projektkurse</h3><p className="mt-3 text-sm text-muted-foreground">Zu jedem Schnittmuster zeigen wir dir Schritt für Schritt, wie du dein Projekt nähst.</p><Link to="/projektkurse" className={linkClass}>Zu den Projektkursen →</Link></div>
          <div className={cardClass}><ClipboardList className="h-6 w-6 text-primary" aria-hidden /><h3 className="mt-4 text-2xl">Guides</h3><p className="mt-3 text-sm text-muted-foreground">Guides, Arbeitsblätter und Checklisten zum Planen, Ausmessen und Nähen.</p><Link to="/club" hash="guides" className={linkClass}>Zu den Guides →</Link></div>
          <div className={cardClass}><Play className="h-6 w-6 text-primary" aria-hidden /><h3 className="mt-4 text-2xl">Aufzeichnungen</h3><p className="mt-3 text-sm text-muted-foreground">Die Theorie aus der SEW A WEEK und ausgewählte Livestreams aus BRA TV zum Nachschauen.</p><Link to="/bra-tv" className={linkClass}>Zu BRA TV →</Link></div>
          <div className={cardClass}><Download className="h-6 w-6 text-primary" aria-hidden /><h3 className="mt-4 text-2xl">Deine Kurse</h3><p className="mt-3 text-sm text-muted-foreground">Kurse und Downloads, die du gekauft hast, findest du nach dem Login gesammelt in deinem Bereich.</p><Link to="/mein-club" className={linkClass}>Zu Mein Club →</Link></div>
        </div>
      </section>
      <section id="guides" className="scroll-mt-28 bg-blush/50 py-16">
        <div className="mx-auto max-w-6xl px-4 lg:px-8">
          <p className="eyebrow">GUIDES</p><h2 className="mt-2 text-4xl">Kostenlos für dich im Club</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            <div className={cardClass}><p className="eyebrow">GUIDE + ARBEITSBLATT</p><h3 className="mt-3 text-3xl">Bra &amp; Undies Designer</h3><p className="mt-3 text-muted-foreground">BH-Formen, Körbchenteilungen, Design-Details, Höschenformen, Stiche und Material auf einen Blick. Mit Arbeitsblatt, in dem du dein nächstes Projekt planst und alle Materialien festhältst.</p><Button variant="link" onClick={() => setRegistrationOpen(true)} className="mt-4 h-auto whitespace-normal p-0 text-left">Registrieren und herunterladen →</Button></div>
            <div className={cardClass}><h3 className="text-3xl">Weitere Guides folgen</h3><p className="mt-3 text-muted-foreground">Im BRAletter erfährst du, sobald ein neuer Guide im Club ist.</p><Link to="/braletter" className={linkClass}>Zum BRAletter →</Link></div>
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-4 py-16 lg:px-8">
        <p className="eyebrow">NOCH MEHR CLUB</p><h2 className="mt-2 text-4xl">Das BH-Näh-Abo</h2>
        <p className="mt-4 max-w-2xl text-muted-foreground">Alle sechs Wochen eine neue Dessous-Edition mit abgestimmten Materialien, direkt zu dir nach Hause. Als Abonnentin findest du im Club zusätzlich deine Editions-Guides und neue Schnitte als Vorabversion.</p>
        <Button asChild size="lg" className="mt-6 h-12 rounded-full"><Link to="/abo">ZUM BH-NÄH-ABO</Link></Button>
      </section>
      <section className="mx-auto max-w-6xl px-4 pb-16 lg:px-8">
        <p className="eyebrow">GUT ZU WISSEN</p><h2 className="mt-2 text-4xl">Fragen zum Club</h2>
        <Accordion type="single" collapsible className="mt-6 max-w-3xl">{FAQ.map((item, index) => <AccordionItem key={item.q} value={`club-${index}`}><AccordionTrigger className="text-left">{item.q}</AccordionTrigger><AccordionContent className="text-muted-foreground">{item.a}</AccordionContent></AccordionItem>)}</Accordion>
      </section>
      <ClubRegistration open={registrationOpen} onOpenChange={setRegistrationOpen} />
    </div>
  );
}
