import { useState } from "react";
import { Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

/** Transient demo: nothing is stored or sent until real review storage exists. */
export function ReviewForm({ productName }: { productName: string }) {
  const [rating, setRating] = useState(0);
  const [sent, setSent] = useState(false);
  if (sent) {
    return (
      <p className="mt-8 rounded-lg border border-border bg-card p-4 text-sm" role="status">
        Danke für deine Bewertung! Vorschau: Bewertungen werden noch nicht gespeichert oder veröffentlicht.
      </p>
    );
  }
  return (
    <form
      className="mt-8 grid gap-4 rounded-lg border border-border p-6"
      onSubmit={(e) => { e.preventDefault(); if (rating > 0) setSent(true); }}
    >
      <h3 className="text-2xl">Deine Bewertung zu {productName}</h3>
      <div>
        <p className="text-sm font-medium">Sterne</p>
        <div className="mt-1 flex gap-1" role="radiogroup" aria-label="Sterne vergeben">
          {[1, 2, 3, 4, 5].map((n) => (
            <button key={n} type="button" role="radio" aria-checked={rating === n} aria-label={`${n} von 5 Sternen`} onClick={() => setRating(n)}>
              <Star className={`size-6 ${n <= rating ? "fill-primary text-primary" : "text-muted-foreground/40"}`} aria-hidden />
            </button>
          ))}
        </div>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="grid gap-1.5"><Label htmlFor="review-name">Vorname</Label><Input id="review-name" required maxLength={60} /></div>
        <div className="grid gap-1.5"><Label htmlFor="review-title">Überschrift</Label><Input id="review-title" required maxLength={100} /></div>
      </div>
      <div className="grid gap-1.5"><Label htmlFor="review-text">Deine Bewertung</Label><Textarea id="review-text" required maxLength={1000} rows={4} /></div>
      <p className="text-xs text-muted-foreground">Bewertungen werden vor der Veröffentlichung von uns geprüft. Vorschau: Es wird noch nichts gespeichert oder versendet.</p>
      <Button type="submit" className="w-fit rounded-full" disabled={rating === 0}>Bewertung absenden</Button>
    </form>
  );
}
