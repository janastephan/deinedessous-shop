import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Todo } from "@/components/shop/LegalPage";
import roseImg from "@/assets/rose-hero.jpg";
import setImg from "@/assets/set-black.jpg";
import pantyImg from "@/assets/panty-cream.jpg";
import sewingImg from "@/assets/rose-sewing.jpg";
const REVIEWS = [
  { q: "Ich hatte nie gedacht, dass ich einen BH nähen kann. Mit dem Guide hat es beim ersten Mal geklappt – und er sitzt perfekt!", n: "Anna, Beispiel-Bewertung" },
  { q: "Die Materialliste ist so übersichtlich. Alles kam zusammen an, ich musste nichts mehr suchen. Ich bin begeistert.", n: "Miriam, Beispiel-Bewertung" },
  { q: "Die Community ist unglaublich lieb. Wenn ich nicht weiterkam, hatte ich innerhalb kurzer Zeit eine Antwort.", n: "Sophie, Beispiel-Bewertung" },
];
const GALLERY = [
  { img: roseImg, t: "BH Rose" },
  { img: setImg, t: "Set in Schwarz" },
  { img: pantyImg, t: "Höschen in Creme" },
  { img: sewingImg, t: "Beim Nähen" },
];

export function ProjectGallery() {
  return <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">{GALLERY.map((g) => <figure key={g.t}><img src={g.img} alt={g.t} loading="lazy" className="aspect-[3/4] w-full rounded-lg object-cover" /><figcaption className="mt-2 text-sm">{g.t}</figcaption><p className="text-xs text-muted-foreground">Beispielbild · <Todo>Instagram der Näherin</Todo></p></figure>)}</div>;
}
export function CustomerVoices() {
  return <><div className="mt-8 grid gap-4 sm:grid-cols-3">{REVIEWS.map((r) => <div key={r.n} className="rounded-lg bg-blush p-6"><p className="text-lg text-primary" aria-label="5 von 5 Sternen">★★★★★</p><p className="mt-2 font-display text-xl">„{r.q}“</p><p className="mt-4 text-xs text-muted-foreground">{r.n}</p></div>)}</div><p className="mt-4 text-xs text-muted-foreground"><Todo>Platzhalter-Bewertungen – vor Livegang durch echte Kundinnenstimmen ersetzen</Todo></p></>;
}
export function GalleryUpload() {
  const [sent, setSent] = useState(false);
  const [fileName, setFileName] = useState("");
  const cls = "mt-1 w-full rounded-md border border-border bg-background px-3 py-2 text-sm";
  return (
    <div id="projekt-einreichen" className="mt-10 scroll-mt-28 border-t border-border pt-8">
      <h3 className="text-2xl">Zeig uns dein genähtes Projekt</h3>
      <p className="mt-1 text-sm text-muted-foreground">Lade ein Foto deines Ergebnisses hoch und erzähl uns, wie es dir gefallen hat.</p>
      {sent ? (
        <p className="mt-6 rounded-md bg-card p-4 text-sm" role="status">
          Danke! Das ist ein Demo-Formular – es wurde nichts gespeichert oder verschickt.
        </p>
      ) : (
        <form className="mt-6 grid gap-4 sm:grid-cols-2" onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
          <label className="text-sm">Dein Name
            <input required name="name" className={cls} />
          </label>
          <label className="text-sm">Dein Social-Media-Account (Instagram)
            <input name="instagram" placeholder="@deinname" className={cls} />
          </label>
          <label className="text-sm sm:col-span-2">Welches Set / Projekt hast du genäht?
            <input required name="projekt" placeholder="z. B. Set Hannah + Liv" className={cls} />
          </label>
          <label className="text-sm sm:col-span-2">Dein Foto
            <input required type="file" accept="image/*" onChange={(e) => setFileName(e.target.files?.[0]?.name ?? "")} className={cls} />
            {fileName && <span className="mt-1 block text-xs text-muted-foreground">{fileName}</span>}
          </label>
          <label className="text-sm sm:col-span-2">Dein Feedback
            <textarea required name="feedback" rows={4} className={cls} />
          </label>
          <div className="sm:col-span-2">
            <Button type="submit" size="lg" className="h-auto min-h-12 whitespace-normal rounded-full py-3">Ergebnis einsenden</Button>
            <p className="mt-2 text-xs text-muted-foreground">Demo: Das Formular speichert und verschickt noch nichts.</p>
          </div>
        </form>
      )}
    </div>
  );
}
