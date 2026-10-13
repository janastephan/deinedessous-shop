import { useState } from "react";
import { z } from "zod";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const schema = z.object({
  name: z.string().trim().min(1, "Bitte gib deinen Vornamen ein.").max(100),
  comment: z.string().trim().min(1, "Bitte schreibe einen Kommentar.").max(1000, "Maximal 1000 Zeichen."),
});

/** Demo comments: placeholder examples marked as already approved. */
const exampleComments = [
  {
    name: "Miriam",
    date: "03.10.2026",
    text: "Danke für diesen Beitrag! Endlich wird alles so erklärt, dass ich es beim ersten Versuch verstanden habe. Ich habe mir direkt das passende Projekt gespeichert.",
  },
  {
    name: "Lena",
    date: "06.10.2026",
    text: "Super Anleitung, besonders die Schritt-für-Schritt-Erklärung hat mir geholfen. Beim nächsten Mal probiere ich es direkt an meinem eigenen Projekt aus.",
  },
  {
    name: "Sophie",
    date: "09.10.2026",
    text: "Tolle Erklärungen und liebevolle Bebilderung! Ich habe schon zwei Projekte genäht und komme jetzt öfter in die Wissenswelt zum Nachschlagen.",
  },
];

/** Demo comment form: nothing is stored or sent; real comments would be moderated before publishing. */
export function ArticleComments() {
  const [name, setName] = useState("");
  const [comment, setComment] = useState("");
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);

  return (
    <section className="mt-16 border-t border-border pt-10" aria-labelledby="kommentare">
      <h2 id="kommentare" className="text-3xl">Kommentare</h2>
      <p className="mt-2 text-sm text-muted-foreground">Beispielkommentare – so können Kommentare von Leser:innen aussehen, nachdem wir sie freigegeben haben.</p>
      <ul className="mt-6 space-y-4">
        {exampleComments.map((c) => (
          <li key={c.name} className="rounded-lg border border-border bg-card px-4 py-3">
            <p className="text-sm font-medium">
              {c.name}
              <span className="ml-2 text-xs font-normal text-muted-foreground">{c.date} · freigegeben</span>
            </p>
            <p className="mt-1 text-base">{c.text}</p>
          </li>
        ))}
      </ul>
      {sent ? (
        <p className="mt-6 rounded-lg border border-border bg-card px-4 py-3 text-base" role="status">
          Danke für deinen Kommentar! Er erscheint, sobald wir ihn geprüft haben.
          <span className="mt-1 block text-xs text-muted-foreground">Demo: Es wird noch nichts gespeichert.</span>
        </p>
      ) : (
        <form
          className="mt-6 space-y-3"
          onSubmit={(e) => {
            e.preventDefault();
            const r = schema.safeParse({ name, comment });
            if (!r.success) { setError(r.error.issues[0]?.message ?? "Bitte prüfe deine Eingabe."); return; }
            setError("");
            setSent(true);
            setName("");
            setComment("");
          }}
        >
          <Input value={name} onChange={(e) => setName(e.target.value)} placeholder="Vorname" aria-label="Vorname" maxLength={100} />
          <Textarea value={comment} onChange={(e) => setComment(e.target.value)} placeholder="Dein Kommentar" aria-label="Dein Kommentar" rows={4} maxLength={1000} />
          {error ? <p className="text-sm text-destructive" role="alert">{error}</p> : null}
          <p className="text-xs text-muted-foreground">Kommentare werden vor der Veröffentlichung von uns geprüft.</p>
          <button type="submit" className="rounded-full bg-primary px-6 py-2 text-primary-foreground hover:opacity-90">Kommentar absenden</button>
        </form>
      )}
    </section>
  );
}
