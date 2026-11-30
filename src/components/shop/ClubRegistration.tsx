import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";

export function ClubRegistrationForm() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  return (
    <form onSubmit={(event) => { event.preventDefault(); setEmail(""); setSubmitted(true); }} className="mt-6 space-y-4">
      <div className="space-y-2">
        <Label htmlFor="club-email">E-Mail-Adresse</Label>
        <Input id="club-email" name="email" type="email" autoComplete="email" required value={email} onChange={(event) => { setEmail(event.target.value); setSubmitted(false); }} />
      </div>
      <Button type="submit" className="h-auto min-h-11 w-full whitespace-normal rounded-full px-6 py-3">KOSTENLOS REGISTRIEREN</Button>
      <p className="text-sm text-muted-foreground" role={submitted ? "status" : undefined}>
        {submitted ? "Danke! Dies ist eine Demo: Es wurde kein Konto erstellt und keine E-Mail gespeichert oder verschickt." : "Demo ohne Versand: Es wird kein Konto erstellt und keine E-Mail gespeichert oder verschickt."}
      </p>
    </form>
  );
}

export function ClubRegistration({ open, onOpenChange }: { open: boolean; onOpenChange: (open: boolean) => void }) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader><DialogTitle className="font-display text-3xl">Kostenlos im BRA SEWING CLUB</DialogTitle></DialogHeader>
        <ClubRegistrationForm />
      </DialogContent>
    </Dialog>
  );
}