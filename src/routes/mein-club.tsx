import { createFileRoute, Link } from "@tanstack/react-router";
import { Lock } from "lucide-react";

const DESC = "Vorschau des geschützten Mitgliederbereichs im BRA SEWING CLUB von Deine Dessous.";

export const Route = createFileRoute("/mein-club")({
  head: () => ({
    meta: [
      { title: "Mein BRA SEWING CLUB – Vorschau | Deine Dessous" },
      { name: "description", content: DESC },
      { property: "og:title", content: "Mein BRA SEWING CLUB – Vorschau | Deine Dessous" },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: MeinClub,
});

const AREAS = [
  { t: "Meine Mitgliedschaft", items: ["Abo-Status", "Nächste Lieferung", "Bisherige Boxen", "Abrechnung", "Kündigungs- und Verwaltungsfunktionen"] },
  { t: "Meine Schnittmuster", items: ["FIRST TO SEW Vorabversionen", "Finale Schnittmusterversionen", "Downloadmöglichkeiten", "Aktualisierungen", "Optionales Feedbackformular"] },
  { t: "Meine Editionen", items: ["Digitale CLUB GUIDES", "Materialinformationen", "Verarbeitungstipps", "Projektinspiration"] },
  { t: "Club Community", items: ["Austausch", "Projektbilder", "Fragen und Erfahrungen"] },
  { t: "Club Voting", items: ["Aktuelle Abstimmungen", "Ergebnisse", "Vorschläge für zukünftige Projekte"] },
];

function MeinClub() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-14 lg:px-8">
      <p className="eyebrow">Mitgliederbereich · Vorschau</p>
      <h1 className="mt-3 text-5xl">Mein BRA SEWING CLUB</h1>
      <p className="mt-4 max-w-2xl text-muted-foreground">
        So wird dein Mitgliederbereich aufgebaut sein. Er ist noch nicht freigeschaltet: Anmeldung, Abo-Daten und
        Downloads folgen mit der Anbindung an Shopify. Es werden hier keine echten Inhalte angezeigt.
      </p>
      <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {AREAS.map((a) => (
          <div key={a.t} className="rounded-2xl border border-border bg-card p-6">
            <div className="flex items-center justify-between">
              <p className="font-display text-2xl">{a.t}</p>
              <Lock className="h-4 w-4 text-muted-foreground" aria-label="Noch nicht freigeschaltet" />
            </div>
            <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
              {a.items.map((i) => <li key={i}>{i}</li>)}
            </ul>
          </div>
        ))}
      </div>
      <Link to="/abo" className="mt-10 inline-block text-sm text-primary underline-offset-4 hover:underline">← Zurück zum BRA SEWING CLUB</Link>
    </div>
  );
}
