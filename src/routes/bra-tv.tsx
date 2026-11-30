import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { LivestreamPlayer } from "@/components/shop/LivestreamPlayer";
import { broadcastSchedule, livestreamEmbedUrl, socialLinks } from "@/data/community";

const DESCRIPTION = "Live nähen, Fragen stellen, gemeinsam lernen. Alle Livestreams von Deine Dessous an einem Ort.";
export const Route = createFileRoute("/bra-tv")({
  head: () => ({ meta: [
    { title: "BRA TV | Deine Dessous" }, { name: "description", content: DESCRIPTION },
    { property: "og:title", content: "BRA TV | Deine Dessous" }, { property: "og:description", content: DESCRIPTION },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" },
  ] }), component: BraTvPage,
});
const platforms = [
  { name: "YouTube", href: socialLinks.youtube, text: "Unsere Livestreams in voller Länge, und danach als Aufzeichnung zum Nachschauen." },
  { name: "Instagram", href: socialLinks.instagram, text: "Live nähen, Fragerunden und Einblicke ins Nähstudio, direkt bei Jana." },
  { name: "TikTok", href: socialLinks.tiktok, text: "Kurze und spontane LIVEs aus dem Nähstudio, mit Tipps und Antworten auf eure Fragen." },
  { name: "Facebook", href: socialLinks.facebook, text: "Unsere Livestreams auch für alle, die lieber auf Facebook zuschauen." },
];
function BraTvPage() {
  return <div>
    <section className="bg-ink py-12 text-ink-foreground lg:py-16">
      <div className="mx-auto max-w-6xl px-4 lg:px-8">
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-rose">COMMUNITY</p><h1 className="mt-3 text-6xl lg:text-8xl">BRA TV</h1>
        <p className="mt-7 font-display text-2xl lg:text-3xl">Live nähen, Fragen stellen, gemeinsam lernen. ♡</p>
        <p className="mt-7 max-w-2xl leading-relaxed opacity-80">Hier findest du alle Livestreams von Deine Dessous an einem Ort. Egal, ob wir auf YouTube, Instagram, TikTok oder Facebook live sind: Schau rein, näh mit und stell deine Fragen direkt im Chat.</p>
        <div className="mt-8"><LivestreamPlayer embedUrl={livestreamEmbedUrl} /></div>
      </div>
    </section>
    <section className="bg-blush/50 py-16"><div className="mx-auto max-w-4xl px-4 lg:px-8"><p className="eyebrow text-center">SENDEPLAN</p><h2 className="mt-7 text-center text-4xl lg:text-5xl">Zweimal pro Woche live</h2><div className="mt-10 grid gap-5 sm:grid-cols-2">{broadcastSchedule.map((show) => <div key={show.day} className="rounded-lg border border-border bg-card p-7"><p className="eyebrow">{show.day}</p><p className="mt-6 font-display text-5xl text-primary">{show.time} Uhr</p><h3 className="mt-6 text-3xl">{show.title}</h3><p className="mt-3 text-sm leading-relaxed text-muted-foreground">{show.description}</p></div>)}</div></div></section>
    <section className="bg-card py-16"><div className="mx-auto max-w-6xl px-4 lg:px-8"><p className="eyebrow text-center">HIER SIND WIR LIVE</p><h2 className="mt-7 text-center text-4xl lg:text-5xl">Ein Livestream, viele Plattformen</h2><p className="mx-auto mt-6 max-w-3xl text-center leading-relaxed text-muted-foreground">Such dir aus, wo du am liebsten zuschaust. Folge uns dort, dann bekommst du eine Benachrichtigung, sobald wir live gehen.</p><div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{platforms.map(({ name, href, text }) => <div key={name} className="flex flex-col rounded-lg border border-border bg-card p-6"><h3 className="text-3xl">{name}</h3><p className="mt-5 flex-1 text-sm leading-relaxed text-muted-foreground">{text}</p>{href ? <Button asChild variant="outline" className="mt-8 h-auto min-h-10 w-full whitespace-normal rounded-full text-primary"><a href={href} target="_blank" rel="noreferrer">Zu {name}</a></Button> : <div className="mt-8"><Button variant="outline" disabled className="h-auto min-h-10 w-full whitespace-normal rounded-full text-primary">Zu {name}</Button><p className="mt-2 text-center text-xs text-muted-foreground">Link folgt</p></div>}</div>)}</div></div></section>
    <section className="bg-blush/50 py-16"><div className="mx-auto grid max-w-6xl items-center gap-8 px-4 lg:grid-cols-2 lg:px-8"><div><p className="eyebrow">NICHTS VERPASSEN</p><h2 className="mt-7 text-4xl lg:text-5xl">Verpasse keinen Livestream</h2><p className="mt-6 max-w-2xl leading-relaxed text-muted-foreground">Im BRAletter erfährst du jeden Sonntag, welche Themen in den nächsten Livestreams kommen, dazu Nähtipps, Inspiration und BH-Nähliebe.</p></div><div><Button asChild size="lg" className="h-auto min-h-12 whitespace-normal rounded-full py-3"><Link to="/braletter">ZUM BRALETTER ANMELDEN</Link></Button></div></div></section>
  </div>;
}
