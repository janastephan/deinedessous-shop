import { useEffect, useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import naehbox from "@/assets/naehbox.jpg";

const STEPS = [
  ["Farbe wählen", "Such dir deine Lieblingsfarbe aus – die Materialien passen sich an."],
  ["Größe wählen", "Wähle deine Größengruppe. Bei Sets und Bikinis für jedes Schnittmuster einzeln."],
  ["Materialien prüfen", "Hake ab, was du brauchst, und tausche einzelne Artikel aus."],
  ["Zubehör & Kurs", "Nähgarn, Nadeln und den kostenlosen Nähkurs kannst du direkt dazu wählen."],
  ["In den Warenkorb", "Alles landet als einzelne Artikel im Warenkorb – dann los nähen!"],
];

const KEY = "dd-order-help-seen";

/** Opens once per session, 10 seconds after landing on a project page. */
export function OrderHelpDialog() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (sessionStorage.getItem(KEY)) return;
    const t = setTimeout(() => {
      sessionStorage.setItem(KEY, "1");
      setOpen(true);
    }, 10000);
    return () => clearTimeout(t);
  }, []);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle className="font-display text-3xl">So bestellst du dein Projekt</DialogTitle>
          <DialogDescription>In fünf Schritten zu deinem Nähpaket.</DialogDescription>
        </DialogHeader>
        <figure className="overflow-hidden rounded-md border border-border bg-card">
          <div className="relative">
            <img src={naehbox} alt="Nähbox mit Materialien" className="aspect-video w-full object-cover" />
            <span className="absolute inset-0 grid place-items-center">
              <span className="flex size-14 items-center justify-center rounded-full bg-primary/85 text-primary-foreground">
                <svg viewBox="0 0 24 24" className="size-5 fill-current" aria-hidden="true"><path d="M8 5v14l11-7z" /></svg>
              </span>
            </span>
          </div>
          <figcaption className="border-t border-border px-4 py-3 text-sm text-primary">
            Video-Tutorial folgt – Platzhalter, hier wird der Film eingesetzt
          </figcaption>
        </figure>
        <ol className="grid gap-3">
          {STEPS.map(([title, text], i) => (
            <li key={title} className="flex gap-3">
              <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-primary text-sm text-primary-foreground">{i + 1}</span>
              <p className="text-sm"><strong className="font-medium">{title}.</strong> <span className="text-muted-foreground">{text}</span></p>
            </li>
          ))}
        </ol>
        <Button className="rounded-full" onClick={() => setOpen(false)}>Verstanden, los geht's</Button>
      </DialogContent>
    </Dialog>
  );
}
