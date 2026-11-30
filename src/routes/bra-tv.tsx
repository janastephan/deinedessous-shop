import { createFileRoute, Link } from "@tanstack/react-router";
import { FaYoutube, FaInstagram, FaTiktok, FaFacebookF } from "react-icons/fa6";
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
  { name: "YouTube", Icon: FaYoutube, href: socialLinks.youtube, text: "Unsere Livestreams in voller Länge, und danach als Aufzeichnung zum Nachschauen." },
  { name: "Instagram", Icon: FaInstagram, href: socialLinks.instagram, text: "Live nähen, Fragerunden und Einblicke ins Nähstudio, direkt bei Jana." },
  { name: "TikTok", Icon: FaTiktok, href: socialLinks.tiktok, text: "Kurze und spontane LIVEs aus dem Nähstudio, mit Tipps und Antworten auf eure Fragen." },
  { name: "Facebook", Icon: FaFacebookF, href: socialLinks.facebook, text: "Unsere Livestreams auch für alle, die lieber auf Facebook zuschauen." },
];
function BraTvPage() {
  return <div>
    <section className="mx-auto max-w-5xl px-4 py-14 lg:px-8">
      <p className="eyebrow">COMMUNITY</p><h1 className="mt-2 text-5xl lg:text-6xl">BRA TV</h1>
      <p className="mt-4 font-display text-2xl">Live nähen, Fragen stellen, gemeinsam lernen. ♡</p>
      <p className="mt-5 max-w-3xl leading-relaxed text-muted-foreground">Hier findest du alle Livestreams von Deine Dessous an einem Ort. Egal, ob wir auf YouTube, Instagram, TikTok oder Facebook live sind: Schau rein, näh mit und stell deine Fragen direkt im Chat.</p>
      <div className="mt-8"><LivestreamPlayer embedUrl={livestreamEmbedUrl} /></div>
    </section>
    <section className="bg-blush/50 py-16"><div className="mx-auto max-w-5xl px-4 lg:px-8"><p className="eyebrow">SENDEPLAN</p><h2 className="mt-2 text-4xl">Zweimal pro Woche live</h2><div className="mt-8 grid gap-5 sm:grid-cols-2">{broadcastSchedule.map((show) => <div key={show.day} className="rounded-lg border border-border bg-card p-6"><p className="eyebrow">{show.day}</p><p className="mt-3 font-display text-4xl text-primary">{show.time} Uhr</p><h3 className="mt-3 text-2xl">{show.title}</h3><p className="mt-3 text-sm leading-relaxed text-muted-foreground">{show.description}</p></div>)}</div></div></section>
    <section className="mx-auto max-w-5xl px-4 py-16 lg:px-8"><p className="eyebrow">HIER SIND WIR LIVE</p><h2 className="mt-2 text-4xl">Ein Livestream, viele Plattformen</h2><p className="mt-4 max-w-3xl text-muted-foreground">Such dir aus, wo du am liebsten zuschaust. Folge uns dort, dann bekommst du eine Benachrichtigung, sobald wir live gehen.</p><div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{platforms.map(({ name, Icon, href, text }) => <div key={name} className="flex flex-col rounded-lg border border-border bg-card p-6"><Icon className="h-6 w-6 text-primary" aria-hidden /><h3 className="mt-4 text-2xl">{name}</h3><p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">{text}</p>{href ? <Button asChild variant="link" className="mt-5 h-auto justify-start whitespace-normal p-0"><a href={href} target="_blank" rel="noreferrer">Zu {name} →</a></Button> : <div className="mt-5"><Button variant="link" disabled className="h-auto whitespace-normal p-0">Zu {name} →</Button><p className="mt-1 text-xs text-muted-foreground">Link folgt</p></div>}</div>)}</div></section>
    <section className="bg-blush/50 py-16"><div className="mx-auto max-w-5xl px-4 lg:px-8"><p className="eyebrow">NICHTS VERPASSEN</p><h2 className="mt-2 text-4xl">Verpasse keinen Livestream</h2><p className="mt-4 max-w-3xl text-muted-foreground">Im BRAletter erfährst du jeden Sonntag, welche Themen in den nächsten Livestreams kommen, dazu Nähtipps, Inspiration und BH-Nähliebe.</p><Button asChild size="lg" className="mt-6 h-auto min-h-12 whitespace-normal rounded-full py-3"><Link to="/braletter">ZUM BRALETTER ANMELDEN</Link></Button></div></section>
  </div>;
}
