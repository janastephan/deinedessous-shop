import { useId, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";

export function BraletterForm({ buttonText }: { buttonText: string }) {
  const id = useId();
  const [submitted, setSubmitted] = useState(false);
  return <div className="mt-7 max-w-xl">
    <form className="space-y-4" onSubmit={(event) => { event.preventDefault(); event.currentTarget.reset(); setSubmitted(true); }}>
      <div className="grid gap-4 sm:grid-cols-2">
        <label htmlFor={`${id}-name`} className="text-sm">Vorname (optional)<input id={`${id}-name`} name="firstname" autoComplete="given-name" className="mt-1 w-full rounded-md border border-input bg-background px-3 py-3 text-foreground" /></label>
        <label htmlFor={`${id}-email`} className="text-sm">E-Mail<input id={`${id}-email`} name="email" type="email" required autoComplete="email" className="mt-1 w-full rounded-md border border-input bg-background px-3 py-3 text-foreground" /></label>
      </div>
      <label className="flex items-start gap-3 text-sm leading-relaxed"><input name="consent" type="checkbox" required className="mt-1 h-4 w-4 shrink-0 accent-primary" /><span>Ja, ich möchte den BRAletter von Deine Dessous per E-Mail erhalten. Ich kann mich jederzeit abmelden. Die <Link to="/datenschutz" className="underline underline-offset-4">Datenschutzerklärung</Link> habe ich gelesen.</span></label>
      <Button type="submit" size="lg" className="h-auto min-h-12 w-full whitespace-normal rounded-full py-3">{buttonText}</Button>
    </form>
    <p className="mt-3 text-xs">Für 0 € · Jederzeit abbestellbar · Persönlich von Jana</p>
    <p className="mt-2 text-xs text-muted-foreground">Demo: Es werden keine Angaben gespeichert und keine E-Mails versendet.</p>
    {submitted && <p role="status" className="mt-4 text-sm text-primary">Danke! Dies war eine Demo – du wurdest nicht angemeldet und es wurde nichts verschickt.</p>}
  </div>;
}
