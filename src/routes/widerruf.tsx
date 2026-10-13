import { createFileRoute } from "@tanstack/react-router";
import { LegalPage, LegalSection, Todo } from "@/components/shop/LegalPage";

export const Route = createFileRoute("/widerruf")({
  head: () => ({
    meta: [
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { title: "Widerrufsbelehrung | Deine Dessous" },
      {
        name: "description",
        content: "14 Tage Widerrufsrecht für Schnittmuster, Materialien und Onlinekurse.",
      },
      { property: "og:title", content: "Widerrufsbelehrung | Deine Dessous" },
      {
        property: "og:description",
        content: "14 Tage Widerrufsrecht für Schnittmuster, Materialien und Onlinekurse.",
      },
    ],
  }),
  component: Widerruf,
});

function Widerruf() {
  return (
    <LegalPage
      title="Widerrufsbelehrung"
      intro="Du hast ein 14-tägiges Widerrufsrecht. Bitte beachte die Besonderheiten bei digitalen Inhalten wie Schnittmuster-Dateien und Kurszugängen."
    >
      <LegalSection heading="Widerrufsrecht">
        <p>
          Du hast das Recht, binnen vierzehn Tagen ohne Angabe von Gründen diesen Vertrag zu
          widerrufen. Die Widerrufsfrist beträgt vierzehn Tage ab dem Tag, an dem du oder ein von dir
          benannter Dritter, der nicht Beförderer ist, die Waren in Besitz genommen hast.
        </p>
        <p>
          Um dein Widerrufsrecht auszuüben, musst du uns{" "}
          <Todo>Firmenname eintragen</Todo>, <Todo>Anschrift eintragen</Todo>, E-Mail:{" "}
          <Todo>E-Mail-Adresse eintragen</Todo> mittels einer eindeutigen Erklärung (z. B. ein mit
          der Post versandter Brief oder eine E-Mail) über deinen Entschluss informieren.
        </p>
        <p>
          Zur Wahrung der Widerrufsfrist reicht es aus, dass du die Mitteilung über die Ausübung des
          Widerrufsrechts vor Ablauf der Widerrufsfrist absendest.
        </p>
      </LegalSection>

      <LegalSection heading="Folgen des Widerrufs">
        <p>
          Wenn du diesen Vertrag widerrufst, haben wir dir alle Zahlungen, die wir von dir erhalten
          haben, einschließlich der Lieferkosten binnen vierzehn Tagen nach Eingang deiner
          Widerrufserklärung erstattet. Für diese Rückzahlung verwenden wir dasselbe
          Zahlungsmittel, das du bei der ursprünglichen Transaktion eingesetzt hast.
        </p>
        <p>
          Wir können die Rückzahlung verweigern, bis wir die Waren wieder zurückerhalten haben oder
          bis du den Nachweis erbracht hast, dass du die Waren zurückgesandt hast.
        </p>
        <p>
          Du trägst die unmittelbaren Kosten der Rücksendung: <Todo>bitte festlegen – Kosten
          übernehmen oder Kunde trägt sie</Todo>.
        </p>
      </LegalSection>

      <LegalSection heading="Besondere Hinweise">
        <p>
          <span className="text-foreground">Digitale Inhalte (Schnittmuster-Dateien, Kurszugänge):</span>{" "}
          Das Widerrufsrecht erlischt vorzeitig, wenn wir mit der Ausführung des Vertrags begonnen
          haben, nachdem du ausdrücklich zugestimmt hast, dass wir vor Ende der Widerrufsfrist
          starten, und du deine Kenntnis davon bestätigt hast, dass du dein Widerrufsrecht mit
          vollständiger Erfüllung verlierst.
        </p>
        <p>
          <span className="text-foreground">Hygieneartikel:</span> Versiegelte Waren, die aus
          Gründen des Gesundheitsschutzes oder der Hygiene nicht zur Rückgabe geeignet sind, sind
          vom Widerruf ausgeschlossen, sobald ihre Versiegelung entfernt wurde.
        </p>
        <p>
          <span className="text-foreground">Projektbündel:</span> Bestellst du ein Projekt mit
          Schnittmuster, Materialien und Kurs, beginnt die Frist mit dem Zugang der letzten Ware.
        </p>
      </LegalSection>

      <LegalSection heading="Muster-Widerrufsformular">
        <div className="rounded-md border border-border bg-secondary/60 p-4 text-sm">
          <p className="text-foreground">
            An: <Todo>Firmenname, Anschrift und E-Mail-Adresse eintragen</Todo>
          </p>
          <p className="mt-3">
            Hiermit widerrufe ich den von mir abgeschlossenen Vertrag über den Kauf der folgenden
            Waren / die Erbringung der folgenden Dienstleistung:
          </p>
          <p className="mt-2">
            <Todo>Bestellung / Artikel bezeichnen</Todo>
          </p>
          <p className="mt-2">
            <Todo>Name, Anschrift und E-Mail-Adresse</Todo>
          </p>
          <p className="mt-2">
            <Todo>Datum und Unterschrift</Todo>
          </p>
        </div>
      </LegalSection>
    </LegalPage>
  );
}
