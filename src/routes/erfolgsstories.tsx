import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { CustomerVoices, GalleryUpload, ProjectGallery } from "@/components/shop/CommunityProjects";
const DESCRIPTION = "Eure selbstgenähten BHs, Höschen und Sets, und eure Geschichten dazu. Vom allerersten Probe-Cup bis zum Lieblingsset.";
export const Route = createFileRoute("/erfolgsstories")({ head: () => ({ meta: [
  { title: "Erfolgsstories | Deine Dessous" }, { name: "description", content: DESCRIPTION },
  { property: "og:title", content: "Erfolgsstories | Deine Dessous" }, { property: "og:description", content: DESCRIPTION },
  { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" },
] }), component: SuccessStoriesPage });
function SuccessStoriesPage() {
  return <div>
    <section className="mx-auto max-w-5xl px-4 py-14 lg:px-8"><p className="eyebrow">COMMUNITY</p><h1 className="mt-2 text-5xl lg:text-6xl">Erfolgsstories</h1><p className="mt-4 font-display text-2xl">Ihr könnt BHs nähen. Und hier ist der Beweis. ♡</p><p className="mt-5 max-w-3xl text-muted-foreground">Hier zeigen wir eure selbstgenähten BHs, Höschen und Sets, und eure Geschichten dazu. Vom allerersten Probe-Cup bis zum Lieblingsset.</p><Button asChild size="lg" className="mt-6 h-auto min-h-12 whitespace-normal rounded-full py-3"><Link to="/erfolgsstories" hash="projekt-einreichen">MEIN PROJEKT EINREICHEN</Link></Button></section>
    <section className="mx-auto max-w-5xl px-4 pb-16 lg:px-8"><p className="eyebrow">GALERIE</p><h2 className="mt-2 text-4xl">Eure genähten Projekte</h2><ProjectGallery /><GalleryUpload /><p className="mt-4 text-xs leading-relaxed text-muted-foreground">Beim Absenden öffnet sich dein E-Mail-Programm mit deinen Angaben. Bitte hänge dein Foto dort an. Mit dem Absenden bist du einverstanden, dass wir Foto und Feedback mit deinem Namen auf deine-dessous.de und in Social Media zeigen. Du kannst das jederzeit per E-Mail widerrufen.</p><p className="mt-2 text-xs text-muted-foreground">Demo: Dein E-Mail-Programm wird nicht geöffnet; es wird nichts versendet. Kontakt: <a href="mailto:frage@deine-dessous.de" className="text-primary underline underline-offset-4">frage@deine-dessous.de</a></p></section>
    <section className="bg-blush/50 py-16"><div className="mx-auto max-w-5xl px-4 lg:px-8"><p className="eyebrow">STIMMEN</p><h2 className="mt-2 text-4xl">Das sagen unsere Kundinnen</h2><CustomerVoices /></div></section>
    <section className="mx-auto max-w-5xl px-4 py-16 lg:px-8"><h2 className="text-4xl">Noch kein eigenes Projekt?</h2><p className="mt-4 max-w-3xl text-muted-foreground">Dann wird es Zeit. Such dir ein Schnittmuster aus, und wir stellen dir alle Materialien zusammen.</p><Button asChild size="lg" className="mt-6 h-12 rounded-full"><Link to="/projekte">Zu den Projekten</Link></Button></section>
  </div>;
}
