import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { PROJECTS } from "@/data/projects";
import { ProjectCard } from "@/components/shop/ProjectCard";
import roseHero from "@/assets/rose-hero.jpg";
import materials from "@/assets/rose-materials.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { title: "Deine Dessous – Du kannst BH nähen. Wir zeigen dir, wie." },
      { name: "description", content: "Wähle dein Nähprojekt – wir stellen dir Schnittmuster und alle Materialien für deine Dessous zusammen." },
      { property: "og:title", content: "Deine Dessous – Du kannst BH nähen." },
      { property: "og:description", content: "Schnittmuster, Materialpakete, Onlinekurse und dein Nähbuddy." },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <section className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-10 lg:grid-cols-2 lg:gap-16 lg:px-8 lg:py-16">
        <div className="order-2 lg:order-1">
          <p className="eyebrow">Dessous selbst nähen</p>
          <h1 className="mt-4 text-6xl leading-[0.95] sm:text-8xl">Du kannst BH nähen.<br /><em className="text-primary">Wir zeigen dir, wie.</em></h1>
          <p className="mt-6 max-w-md leading-relaxed text-muted-foreground">Such dir dein Projekt aus – wir kümmern uns darum, dass du alles hast: Schnittmuster, Spitze, Gummis, Verschlüsse und eine Anleitung, die dich ans Ziel bringt.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg" className="h-12 rounded-full px-8"><Link to="/projekte">Alle Projekte entdecken</Link></Button>
          </div>
        </div>
        <img src={roseHero} alt="Selbstgenähter BH Rose in Bordeaux" width={1280} height={1536} className="order-1 aspect-[4/5] w-full rounded-lg object-cover lg:order-2" />
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 lg:px-8">
        <div className="flex items-end justify-between">
          <h2 className="text-4xl sm:text-5xl">Wähle dein Nähprojekt</h2>
          <Link to="/projekte" className="hidden text-sm text-primary sm:block">Alle Projekte →</Link>
        </div>
        <div className="mt-10 grid grid-cols-2 gap-4 sm:gap-8 lg:grid-cols-4">
          {PROJECTS.slice(0, 4).map((p) => <ProjectCard key={p.slug} project={p} />)}
        </div>
      </section>

      <section className="bg-blush py-16">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 lg:grid-cols-2 lg:px-8">
          <img src={materials} alt="Materialien für einen BH" loading="lazy" className="w-full rounded-lg object-cover" />
          <ol className="space-y-8">
            {[
              ["Projekt wählen", "Such dir dein Schnittmuster aus – vom ersten Höschen bis zum Bügel-BH."],
              ["Farbe & Größe festlegen", "Wir zeigen dir alle Materialien in den richtigen Mengen."],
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
    </>
  );
}
