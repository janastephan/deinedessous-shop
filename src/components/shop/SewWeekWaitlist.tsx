import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { WAITLIST_CTA } from "@/data/sew-a-week";

export function SewWeekWaitlist() {
  const [done, setDone] = useState(false);
  return <>
    <form className="mt-8 space-y-5" onSubmit={(event) => { event.preventDefault(); event.currentTarget.reset(); setDone(true); }}>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="text-sm" htmlFor="saw-vorname">Vorname<Input id="saw-vorname" name="firstname" required autoComplete="given-name" className="mt-2 h-12 bg-background text-foreground" /></label>
        <label className="text-sm" htmlFor="saw-email">E-Mail<Input id="saw-email" name="email" type="email" required autoComplete="email" className="mt-2 h-12 bg-background text-foreground" /></label>
      </div>
      <label className="flex items-start gap-3 text-sm leading-relaxed"><input type="checkbox" name="braletter" className="mt-1 h-4 w-4 shrink-0 accent-primary" /><span>Ja, ich möchte zusätzlich jeden Sonntag den BRAletter mit Wissen, Nähtipps, Inspiration und BH-Nähliebe erhalten.</span></label>
      <p className="text-xs leading-relaxed">Mit dem Eintrag erhältst du E-Mails zur SEW A WEEK. Abmelden kannst du dich jederzeit. Mehr dazu in der <Link to="/datenschutz" className="underline underline-offset-4">Datenschutzerklärung</Link>.</p>
      <Button type="submit" size="lg" className="h-auto min-h-12 w-full whitespace-normal rounded-full py-3">{WAITLIST_CTA}</Button>
      <p className="text-xs">Demo: Es wird nichts gespeichert und keine E-Mail versendet.</p>
    </form>
    {done && <p role="status" className="mt-5 rounded-md border border-border bg-background p-4 text-sm text-foreground">Danke! Das war ein Demo-Eintrag – du stehst noch nicht auf der Warteliste. Es wurde nichts gespeichert oder verschickt.</p>}
  </>;
}
