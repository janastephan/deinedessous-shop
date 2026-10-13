import { createFileRoute, Link } from "@tanstack/react-router";
import { BookOpen, Camera, Heart, PawPrint, Scissors, Users } from "lucide-react";
import type { ReactNode } from "react";

import abschlussImg from "@/assets/ueber-uns-abschluss.jpg";
import kachelClub from "@/assets/ueber-uns-kachel-club.jpg";
import kachelCommunity from "@/assets/ueber-uns-kachel-community.jpg";
import kachelProjekte from "@/assets/ueber-uns-kachel-projekte.jpg";
import kachelWissen from "@/assets/ueber-uns-kachel-wissen.jpg";
import heroImg from "@/assets/ueber-uns-hero.jpg";
import janaImg from "@/assets/ueber-uns-jana.jpg";
import haendeImg from "@/assets/ueber-uns-haende.jpg";
import teamGroupImg from "@/assets/ueber-uns-team.jpg";
import teamHaraldImg from "@/assets/ueber-uns-team-harald.jpg";
import teamHenryImg from "@/assets/ueber-uns-team-henry.jpg";
import teamJordiImg from "@/assets/ueber-uns-team-jordi.jpg";
import teamLydiaImg from "@/assets/ueber-uns-team-lydia.jpg";
import teamStephanImg from "@/assets/ueber-uns-team-stephan.jpg";

const TITLE = "Über uns | Deine Dessous – BH nähen lernen";
const DESCRIPTION =
  "120 BHs anprobiert und keiner hat gepasst. Lerne Jana und das Team von Deine Dessous kennen und entdecke Schnittmuster, Materialien und kostenlose BH-Nähkurse.";

export const Route = createFileRoute("/ueber-uns")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: UeberUns,
});

/* Bildplatzhalter: bis echte Fotos vorliegen. `src` setzen, um ein echtes Bild zu zeigen. */
function Photo({
  label,
  alt,
  src,
  ratio = "aspect-[4/5]",
}: {
  label: string;
  alt: string;
  src?: string;
  ratio?: string;
}) {
  if (src)
    return <img src={src} alt={alt} loading="lazy" className={`${ratio} w-full rounded-md object-cover`} />;
  return (
    <div
      role="img"
      aria-label={`Bildplatzhalter: ${alt}`}
      className={`${ratio} flex w-full flex-col items-center justify-center gap-2 rounded-md border border-dashed border-border bg-muted/60 p-4 text-center text-xs text-muted-foreground`}
    >
      <Camera className="h-6 w-6" aria-hidden />
      <span className="font-medium">Foto folgt</span>
      <span>{label}</span>
    </div>
  );
}

const offers = [
  {
    title: "Projekte, mit denen du wächst",
    text: "Vom ersten BH bis zum anspruchsvollen Dessous-Projekt. Mit passenden Größen, verständlichen Anleitungen und kostenlosen Onlinekursen zu unseren Schnittmustern.",
    photo: "Schnittmuster, Schnittpapier, Lineal und ein fertiger BH",
    img: kachelProjekte,
    cta: "Alle Projekte entdecken",
    to: "/projekte" as const,
  },
  {
    title: "Wunderschöne Sets alle 6 Wochen direkt zu dir",
    text: "Im BRA Sewing Club bekommst du alle sechs Wochen ein aufeinander abgestimmtes Set mit Schnittmustern und Materialien nach Hause – und wächst mit jedem Projekt.",
    photo: "Versandbox mit Schnittmustern, Stoffen und Kurzwaren",
    img: kachelClub,
    cta: "Zum BRA Sewing Club",
    to: "/abo" as const,
  },
  {
    title: "Wissen, das wir mit dir teilen",
    text: "In unserer kostenlosen Wissenswelt findest du Anleitungen, Videos, Materialkunde und Antworten auf viele Fragen rund um das Dessous-Nähen.",
    photo: "Laptop mit Nähvideo neben einer Nähmaschine",
    img: kachelWissen,
    cta: "Zur Wissenswelt",
    to: "/wissenswelt" as const,
  },
  {
    title: "Eine Community, die dich mit Begeisterung ansteckt",
    text: "Gemeinsam lernen, Erfahrungen austauschen, Fragen stellen und sich gegenseitig inspirieren. Denn gemeinsam macht Nähen einfach mehr Spaß.",
    photo: "Verschiedene selbstgenähte Dessous-Projekte",
    img: kachelCommunity,
    cta: "Community entdecken",
    to: "/community" as const,
  },
];


const values = [
  {
    icon: Heart,
    title: "Jeder Körper ist anders. Und das ist gut so.",
    text: "Wir möchten, dass du lernst, Schnittmuster an deinen Körper anzupassen – und nicht andersherum.",
  },
  {
    icon: BookOpen,
    title: "Wissen sollte zugänglich sein.",
    text: "Deshalb gehören zu unseren Schnittmustern kostenlose Onlinekurse. Auch unsere Wissenswelt steht dir kostenfrei zur Verfügung.",
  },
  {
    icon: Scissors,
    title: "Gute Materialien machen einen Unterschied.",
    text: "Wir möchten, dass du verstehst, welches Material du wofür brauchst und warum es für Passform und Verarbeitung wichtig ist.",
  },
  {
    icon: Users,
    title: "Gemeinsam macht es mehr Spaß.",
    text: "Du musst nicht alles allein herausfinden. Wir möchten einen Ort schaffen, an dem Fragen willkommen sind und jede Näherin dazulernen kann.",
  },
];

const team: { name: string; role: string; text: string[]; dog?: boolean; img: string }[] = [
  {
    name: "Jana",
    role: "Marketing",
    img: janaImg,
    text: [
      "Die kreativen Ideen, unsere Kommunikation und alles rund um die Marke Deine Dessous laufen bei Jana zusammen.",
      "Sie zeigt dir, was mit Nadel, Faden und dem richtigen Wissen alles möglich ist.",
    ],
  },
  {
    name: "Harald",
    role: "Einkauf",
    img: teamHaraldImg,
    text: [
      "Harald kümmert sich um den Einkauf und darum, dass wir die richtigen Materialien für deine nächsten Dessous-Projekte im Sortiment haben.",
    ],
  },
  {
    name: "Stephan",
    role: "Lager",
    img: teamStephanImg,
    text: [
      "Stephan sorgt im Lager dafür, dass unsere Materialien ihren Platz finden und deine Bestellung für den Versand vorbereitet werden kann.",
    ],
  },
  {
    name: "Lydia",
    role: "Schnittkonstruktion",
    img: teamLydiaImg,
    text: [
      "Lydia beschäftigt sich mit der Entwicklung und Konstruktion unserer Schnittmuster.",
      "Damit aus einer Idee ein Schnitt wird, aus dem du dein nächstes Lieblingsstück nähen kannst.",
    ],
  },
  {
    name: "Jordi",
    role: "Feel Good Manager",
    dog: true,
    img: teamJordiImg,
    text: [
      "Zuständig für gute Laune, kleine Pausen und die tägliche Portion Hundecharme.",
      "Jordi sorgt dafür, dass es bei uns im Arbeitsalltag nie langweilig wird.",
    ],
  },
  {
    name: "Henry",
    role: "Sicherheitsdienst",
    dog: true,
    img: teamHenryImg,
    text: [
      "Unser vierbeiniger Sicherheitsbeauftragter.",
      "Henry hat alles im Blick und nimmt seine Aufgabe, auf uns und unsere Räume aufzupassen, ausgesprochen ernst.",
    ],
  },
];

function Section({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <section className={`px-4 py-20 lg:px-8 lg:py-28 ${className}`}>{children}</section>;
}

const btnPrimary =
  "inline-flex items-center rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90";
const btnSecondary =
  "inline-flex items-center rounded-full border border-border bg-muted px-6 py-3 text-sm font-medium text-foreground transition-colors hover:bg-secondary";

function UeberUns() {
  return (
    <div className="motion-safe:scroll-smooth">
      {/* Hero */}
      <Section>
        <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2">
          <div>
            <p className="eyebrow">Über uns</p>
            <h1 className="mt-3 font-display text-5xl leading-tight text-foreground lg:text-6xl">
              120 BHs anprobiert. Keiner hat gepasst.
            </h1>
            <p className="mt-4 font-display text-2xl text-primary">
              Und genau deshalb gibt es heute Deine Dessous.
            </p>
            <div className="mt-6 space-y-3 leading-relaxed text-muted-foreground">
              <p>Denn wir glauben, dass du dich nicht an deinen BH anpassen musst. Sondern dein BH an dich.</p>
              <p>
                Bei uns findest du Schnittmuster, wunderschöne Materialien und das Wissen, das du
                brauchst, um deine eigenen Dessous zu nähen.
              </p>
              <p>Schritt für Schritt. In deinem Tempo. Und ganz ohne Angst vor dem ersten BH.</p>
            </div>
            <Link to="/projekte" className={`${btnPrimary} mt-8`}>
              Entdecke Deine Dessous
            </Link>
          </div>
          <Photo
            src={heroImg}
            label="Helles Foto aus dem Nähatelier mit Stoffen, Schnittmustern und einem selbstgenähten BH"
            alt="Nähatelier von Deine Dessous mit Stoffen, Schnittmustern und selbstgenähtem BH"
          />
        </div>
      </Section>

      {/* Jana */}
      <Section className="border-t border-border">
        <div className="mx-auto grid max-w-6xl items-start gap-12 md:grid-cols-[2fr_3fr]">
          <Photo src={janaImg} label="Porträt von Jana" alt="Porträt von Jana, Gründerin von Deine Dessous" />
          <div>
            <h2 className="font-display text-4xl text-foreground">Hi, ich bin Jana. ❤️</h2>
            <div className="mt-6 space-y-4 leading-relaxed text-muted-foreground">
              <p>Ich bin Dessous-Schneiderin, Designerin und die Frau hinter Deine Dessous.</p>
              <p>
                Meine Geschichte mit BHs begann nicht mit einer besonders großen Liebe zur Nähmaschine.
                Sondern mit einem Problem.
              </p>
              <p className="font-display text-2xl text-foreground">
                Ich habe 120 BHs anprobiert. Und keiner hat wirklich gepasst.
              </p>
              <p>
                Mal hat der Bügel gedrückt, mal sind die Träger gerutscht. Das Unterbrustband war zu
                eng, die Cups zu groß oder zu klein. Irgendetwas war immer.
              </p>
              <p className="font-display text-2xl text-primary">
                Ich brauche nicht den 121. BH. Ich brauche einen, der wirklich zu mir passt.
              </p>
              <p>
                Also habe ich angefangen, mich intensiv mit Schnittkonstruktion, Passform, Materialien
                und der Anatomie von BHs zu beschäftigen. Heute möchte ich genau dieses Wissen
                weitergeben.
              </p>
              <p>
                Denn ein BH, der wirklich passt, ist kein Zufall. Er ist das Ergebnis eines Schnittes,
                der zu deinem Körper passt, der richtigen Materialien und einer Verarbeitung, die du
                lernen kannst.
              </p>
            </div>
          </div>
        </div>
      </Section>

      {/* Königsdisziplin */}
      <Section className="bg-muted/50">
        <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-[3fr_2fr]">
          <div>
            <h2 className="font-display text-4xl text-foreground">BH-Nähen ist keine Königsdisziplin.</h2>
            <div className="mt-6 space-y-4 leading-relaxed text-muted-foreground">
              <p>Vielleicht hast du schon einmal gedacht:</p>
              <p className="italic">„Einen BH selbst nähen? Das ist doch bestimmt unglaublich kompliziert.“</p>
              <p>Das dachten viele unserer Kundinnen am Anfang auch. Aber weißt du was?</p>
              <p className="border-l-2 border-primary pl-5 font-display text-2xl leading-snug text-foreground">
                BH-Nähen ist keine Königsdisziplin. Es ist ein strukturierter Ablauf, den du lernen kannst.
              </p>
              <p>
                Du musst nicht alles auf einmal können. Du musst nicht jedes Material kennen. Und du
                musst auch nicht beim ersten Versuch den perfekten BH nähen.
              </p>
              <p>
                Du brauchst einen guten Einstieg, verständliche Erklärungen und jemanden, der dir zeigt,
                worauf es wirklich ankommt. Genau dafür sind wir da.
              </p>
            </div>
          </div>
          <Photo src={haendeImg} label="Hände bei der Verarbeitung eines BHs" alt="Hände nähen einen BH" />
        </div>
      </Section>

      {/* Mehr als ein Onlineshop */}
      <Section>
        <div className="mx-auto max-w-6xl">
          <h2 className="font-display text-4xl text-foreground">Mehr als ein Onlineshop. Eine Plattform:</h2>
          <p className="mt-4 max-w-2xl leading-relaxed text-muted-foreground">
            Bei Deine Dessous bekommst du nicht einfach Stoffe und Schnittmuster. Du bekommst Projekte,
            mit denen du wächst, alle sechs Wochen ein wunderschönes Set direkt zu dir, das Wissen, das
            wir mit dir teilen – und eine Community, die dich mit Begeisterung ansteckt.
          </p>
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {offers.map((o) => (
              <article key={o.title} className="group flex flex-col">
                <div className="transition-transform duration-300 motion-safe:group-hover:-translate-y-1">
                  <Photo src={o.img} label={o.photo} alt={o.photo} ratio="aspect-square" />
                </div>
                <h3 className="mt-5 font-display text-xl text-foreground">{o.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{o.text}</p>
                <Link to={o.to} className="mt-4 text-sm font-medium text-primary underline-offset-4 hover:underline">
                  {o.cta} →
                </Link>
              </article>
            ))}
          </div>
        </div>
      </Section>

      {/* Werte */}
      <Section className="border-t border-border">
        <div className="mx-auto max-w-6xl">
          <h2 className="font-display text-4xl text-foreground">Was uns wichtig ist.</h2>
          <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {values.map(({ icon: Icon, title, text }) => (
              <div key={title}>
                <Icon className="h-7 w-7 text-primary" strokeWidth={1.4} aria-hidden />
                <h3 className="mt-4 font-display text-xl text-foreground">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Team */}
      <Section className="bg-muted/50">
        <div className="mx-auto max-w-6xl">
          <h2 className="font-display text-4xl text-foreground">Die Menschen hinter Deine Dessous. ❤️</h2>
          <div className="mt-4 max-w-2xl space-y-3 leading-relaxed text-muted-foreground">
            <p>
              Hinter Deine Dessous steckt ein kleines Team mit großen Ideen, ganz unterschiedlichen
              Aufgaben und einer gemeinsamen Leidenschaft: Wir möchten dir das Dessous-Nähen so
              einfach und schön wie möglich machen.
            </p>
            <p>
              Und weil bei uns auch vier Pfoten zum Team gehören, dürfen unsere beiden Bürohunde
              natürlich nicht fehlen. 🐾
            </p>
          </div>
          <div className="mt-10">
            <Photo src={teamGroupImg} label="Gruppenfoto aus unserem Studio" alt="Das Team von Deine Dessous im Studio" ratio="aspect-[21/9]" />
          </div>
          <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
            {team.map((m) => (
              <article key={m.name} className="group">
                <div className="transition-transform duration-300 motion-safe:group-hover:-translate-y-1">
                  <Photo src={m.img} label={`Porträt von ${m.name}`} alt={`${m.name}, ${m.role} bei Deine Dessous`} />
                </div>
                <h3 className="mt-5 flex items-center gap-2 font-display text-2xl text-foreground">
                  {m.name}
                  {m.dog && <PawPrint className="h-5 w-5 text-primary" aria-label="Bürohund" />}
                </h3>
                <p className="eyebrow mt-1">{m.role}</p>
                <div className="mt-3 space-y-2 text-sm leading-relaxed text-muted-foreground">
                  {m.text.map((t) => (
                    <p key={t}>{t}</p>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </Section>

      {/* Vision */}
      <Section className="bg-primary text-primary-foreground">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-display text-4xl leading-tight lg:text-5xl">
            Ein BH, den du morgens anziehst und abends glatt vergisst auszuziehen.
          </h2>
          <div className="mt-8 space-y-3 text-lg leading-relaxed opacity-90">
            <p>Weil er passt.</p>
            <p>Weil nichts drückt, nichts rutscht und nichts einschneidet.</p>
            <p>Weil er deine Brust schön formt und sich dabei einfach gut anfühlt.</p>
            <p>Das ist unsere Vorstellung von einem wirklich guten BH.</p>
            <p>Und wir möchten, dass möglichst viele Frauen lernen, sich genau diesen BH selbst zu nähen.</p>
          </div>
        </div>
      </Section>

      {/* Abschluss */}
      <Section>
        <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2">
          <Photo
            src={abschlussImg}
            label="Selbstgenähter BH mit passender Spitze, Schnittmuster und Nähmaterialien"
            alt="Selbstgenähter BH von Deine Dessous mit Spitze und Nähmaterialien"
          />
          <div>
            <h2 className="font-display text-4xl text-foreground">Und jetzt bist du dran. ❤️</h2>
            <div className="mt-6 space-y-3 leading-relaxed text-muted-foreground">
              <p>Vielleicht hast du noch nie einen BH genäht.</p>
              <p>Vielleicht hast du schon einige Modelle ausprobiert und bist mit der Passform noch nicht zufrieden.</p>
              <p>Oder du liebst es einfach, mit schönen Stoffen und Spitze zu arbeiten.</p>
              <p>Ganz egal, wo du gerade stehst: Wir freuen uns, dich auf deinem Weg zu begleiten.</p>
              <p className="font-display text-2xl text-foreground">Dein nächstes Lieblingsstück wartet schon auf dich.</p>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/projekte" className={btnPrimary}>Entdecke dein nächstes Projekt</Link>
              <Link to="/wissenswelt" className={btnSecondary}>Zur kostenlosen Wissenswelt</Link>
            </div>
            <p className="mt-10 font-display text-xl italic text-primary">
              „Du musst nicht perfekt nähen können. Du musst nur anfangen. Wir zeigen dir, wie.“
            </p>
            <p className="mt-8 text-xs leading-relaxed text-muted-foreground">
              Hinweis: Alle Bilder auf dieser Seite sind computergenerierte Beispielbilder und werden
              durch echte Fotos aus unserem Atelier ersetzt.
            </p>
          </div>
        </div>
      </Section>
    </div>
  );
}
