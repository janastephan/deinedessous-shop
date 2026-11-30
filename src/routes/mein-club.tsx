import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { BookOpen, ClipboardList, Download, Users, Vote, Play } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const DESC = "Deine BRA SEWING CLUB Vorschau: Projektkurse, Guides, Schnittmuster, Community und dein BH-Näh-Abo an einem Ort.";

export const Route = createFileRoute("/mein-club")({
  head: () => ({ meta: [
    { title: "Mein BRA SEWING CLUB – Vorschau | Deine Dessous" },
    { name: "description", content: DESC },
    { property: "og:title", content: "Mein BRA SEWING CLUB – Vorschau | Deine Dessous" },
    { property: "og:description", content: DESC },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
    { name: "robots", content: "noindex" },
  ] }),
  component: MeinClub,
});

function previewUnavailable() {
  toast("In dieser Vorschau noch nicht verfügbar.", { description: "Es ist kein Konto angemeldet. Persönliche Daten und Downloads sind noch nicht angebunden." });
}

function MeinClub() {
  const [tab, setTab] = useState("overview");
  const tileClass = "flex h-full flex-col items-start rounded-lg border border-border bg-card p-6 text-left transition hover:border-primary";
  return (
    <div className="mx-auto max-w-6xl px-4 py-14 lg:px-8">
      <p className="eyebrow">MEIN BRA SEWING CLUB</p>
      <h1 className="mt-3 text-5xl">Hallo Jana ♡</h1>
      <p className="mt-4 text-muted-foreground">Schön, dass du da bist. Hier findest du alles aus dem Club an einem Ort.</p>
      <p className="mt-3 text-xs text-muted-foreground">Vorschau · keine echte Anmeldung</p>
      <Tabs value={tab} onValueChange={setTab} className="mt-8">
        <TabsList className="grid h-12 w-full max-w-md grid-cols-3"><TabsTrigger value="overview">Übersicht</TabsTrigger><TabsTrigger value="community">Community</TabsTrigger><TabsTrigger value="voting">Club Voting</TabsTrigger></TabsList>
        <TabsContent value="overview" className="mt-6">
          <div className="grid auto-rows-fr gap-5 sm:grid-cols-2 lg:grid-cols-3">
            <Link to="/projektkurse" className={tileClass}><BookOpen className="h-6 w-6 text-primary" aria-hidden /><p className="eyebrow mt-5">LERNEN</p><h2 className="mt-2 text-3xl">Projektkurse</h2><p className="mt-3 text-sm text-muted-foreground">Zu jedem Schnittmuster Schritt für Schritt erklärt.</p></Link>
            <Link to="/club" hash="guides" className={tileClass}><ClipboardList className="h-6 w-6 text-primary" aria-hidden /><p className="eyebrow mt-5">FREEBIE</p><h2 className="mt-2 text-3xl">Bra &amp; Undies Designer</h2><p className="mt-3 text-sm text-muted-foreground">Guide mit Arbeitsblatt zum Planen deines nächsten Projekts.</p></Link>
            <Button variant="ghost" onClick={previewUnavailable} className={`${tileClass} whitespace-normal font-normal`}><Download className="text-primary" aria-hidden /><span className="eyebrow mt-5">DOWNLOADS</span><span className="mt-2 font-display text-3xl">Meine Schnittmuster</span><span className="mt-3 text-sm text-muted-foreground">Deine gekauften Schnittmuster, immer in der aktuellen Version.</span></Button>
            <Button variant="ghost" onClick={() => setTab("community")} className={`${tileClass} whitespace-normal font-normal`}><Users className="text-primary" aria-hidden /><span className="eyebrow mt-5">AUSTAUSCH</span><span className="mt-2 font-display text-3xl">Community</span><span className="mt-3 text-sm text-muted-foreground">Zeig deine Projekte, stell Fragen und lass dich inspirieren.</span></Button>
            <Button variant="ghost" onClick={() => setTab("voting")} className={`${tileClass} whitespace-normal font-normal`}><Vote className="text-primary" aria-hidden /><span className="eyebrow mt-5">MITBESTIMMEN</span><span className="mt-2 font-display text-3xl">Club Voting</span><span className="mt-3 text-sm text-muted-foreground">Stimm über neue Projekte ab und schick uns deine Ideen.</span></Button>
            <Link to="/bra-tv" className={tileClass}><Play className="h-6 w-6 text-primary" aria-hidden /><p className="eyebrow mt-5">LIVE</p><h2 className="mt-2 text-3xl">BRA TV</h2><p className="mt-3 text-sm text-muted-foreground">Donnerstag 19:00 Uhr BRAre Tipps, Sonntag 10:00 Uhr Live nähen.</p></Link>
          </div>
        </TabsContent>
        <TabsContent value="community" className="min-h-56 py-10"><h2 className="text-3xl">Community</h2><p className="mt-4 text-muted-foreground">Inhalte folgen.</p></TabsContent>
        <TabsContent value="voting" className="min-h-56 py-10"><h2 className="text-3xl">Club Voting</h2><p className="mt-4 text-muted-foreground">Inhalte folgen.</p></TabsContent>
      </Tabs>
      <section className="mt-14 border-t border-border py-10">
        <p className="eyebrow">MEIN BH-NÄH-ABO</p><h2 className="mt-2 text-4xl">Abo-Bereich</h2>
        <p className="mt-4 max-w-2xl text-muted-foreground">Hier siehst du bald deinen Abo-Status, deine nächste Lieferung und deine bisherigen Editionen mit Club Guides. Noch kein Abo?</p>
        <Link to="/abo" className="mt-5 inline-block text-sm text-primary underline-offset-4 hover:underline">Zum BH-Näh-Abo →</Link>
      </section>
      <section className="border-t border-border pt-10">
        <p className="eyebrow">MEIN KONTO</p><h2 className="mt-2 text-4xl">Bestellungen &amp; Daten</h2>
        <p className="mt-4 text-muted-foreground">Bestellungen, Adressen, Passwort und Abmelden findest du in deinem Konto.</p>
        <Button variant="link" onClick={previewUnavailable} className="mt-5 h-auto p-0">Zu meinem Konto →</Button>
      </section>
    </div>
  );
}