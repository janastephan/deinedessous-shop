/** Explicit community details supplied by Jana; absent social destinations stay null. */
export const socialLinks = {
  youtube: null,
  instagram: "https://instagram.com/janastephan.de",
  tiktok: "https://www.tiktok.com/@janastephan.de",
  facebook: "https://www.facebook.com/janastephan.de",
} satisfies Record<string, string | null>;
export const livestreamEmbedUrl: string | null = null;
export const broadcastSchedule = [
  { day: "JEDEN DONNERSTAG", weekday: 4, time: "19:00", title: "BRAre Tipps fürs BH-Nähen", description: "Nähtipps, Passform-Wissen und Antworten auf deine Fragen rund ums BH-Nähen." },
  { day: "JEDEN SONNTAG", weekday: 0, time: "10:00", title: "Live nähen", description: "Wir nähen gemeinsam live. Hol deine Nähmaschine raus und näh einfach mit." },
];
export const communityFaq = [
  { q: "Brauche ich Vorkenntnisse?", a: "Nein. Wenn du mit deiner Nähmaschine geradeaus und im Zickzack nähen kannst, reicht das für den Anfang. Such dir am besten ein Projekt mit dem Hinweis „Geeignet für Einsteigerinnen“ aus. In den kostenlosen Projektkursen und in der SEW A WEEK zeigen wir dir jeden Schritt." },
  { q: "Wie finde ich meine BH-Größe?", a: "Deine gekaufte BH-Größe hilft beim Nähen leider kaum weiter. Wir arbeiten mit deinen eigenen Maßen und unseren Größengruppen. Wie du dich richtig ausmisst, erfährst du unter So misst du dich aus. Den passenden Bügel findest du mit unseren Passbügelsets." },
  { q: "Kann ich Materialien austauschen?", a: "Ja. Auf jeder Projektseite stellst du dein Set selbst zusammen. Du wählst Farben und Materialien aus und lässt weg, was du schon zu Hause hast." },
  { q: "Welche Nähmaschine und welches Zubehör brauche ich?", a: "Eine normale Haushaltsnähmaschine mit Geradstich und Zickzackstich reicht, ein Stretchstich ist praktisch. Dazu passende Nadeln für elastische Stoffe und Polyestergarn. Was du für dein Projekt genau brauchst, steht in der Materialliste auf der Projektseite." },
  { q: "Wie lange dauert mein erstes Projekt?", a: "Das ist ganz unterschiedlich. Plane für deinen ersten BH ein paar entspannte Abende ein, inklusive Ausmessen und Anpassen. Mit jedem weiteren BH wirst du schneller." },
  { q: "Wo frage ich, wenn ich nicht weiterkomme?", a: "Frag jederzeit unseren Nähbuddy. Live kannst du deine Fragen donnerstags um 19:00 Uhr bei BRA TV stellen. Oder du schreibst uns an frage@deine-dessous.de." },
  { q: "Was, wenn ein Material nicht passt?", a: "Schreib uns an frage@deine-dessous.de, dann finden wir gemeinsam eine Lösung. Wie du Ware zurückschicken kannst, steht in der Widerrufsbelehrung." },
];
