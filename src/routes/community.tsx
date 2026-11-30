import { createFileRoute, Link } from "@tanstack/react-router";
import { CustomerVoices, ProjectGallery, GalleryUpload } from "@/components/shop/CommunityProjects";
import { CommunityFaq } from "@/components/shop/CommunityFaq";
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
        <CustomerVoices />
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
        <ProjectGallery />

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
        <CommunityFaq />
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

