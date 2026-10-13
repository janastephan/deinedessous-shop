import { createFileRoute } from "@tanstack/react-router";
import { Link } from "@tanstack/react-router";
import { LegalPage, LegalSection, Todo } from "@/components/shop/LegalPage";

export const Route = createFileRoute("/agb")({
  head: () => ({
    meta: [
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { title: "AGB | Deine Dessous" },
      {
        name: "description",
        content: "Allgemeine Geschäftsbedingungen für Schnittmuster, Materialien und Onlinekurse von Deine Dessous.",
      },
      { property: "og:title", content: "AGB | Deine Dessous" },
      {
        property: "og:description",
        content: "Allgemeine Geschäftsbedingungen für Schnittmuster, Materialien und Onlinekurse von Deine Dessous.",
      },
    ],
  }),
  component: AGB,
});

function AGB() {
  return (
    <LegalPage
      title="Allgemeine Geschäftsbedingungen"
      intro="Diese Bedingungen gelten für Verträge über Schnittmuster, Einzelmaterialien, Projektbündel und Onlinekurse über Deine Dessous. Stand: Oktober 2026."
    >
      <LegalSection heading="§ 1 Geltungsbereich">
        <p>
          Diese AGB gelten für alle Verträge zwischen <Todo>Firmenname eintragen</Todo> (nachfolgend
          „Anbieter“) und ihren Kunden in der zum Zeitpunkt der Bestellung gültigen Fassung.
          Abweichenden Bedingungen des Kunden wird hiermit widersprochen.
        </p>
      </LegalSection>

      <LegalSection heading="§ 2 Vertragsschluss">
        <p>
          Die Darstellung der Projekte, Schnittmuster und Materialien auf dieser Seite ist kein
          bindendes Angebot. Mit dem Absenden der Bestellung gibst du ein verbindliches Angebot ab.
          Der Vertrag kommt zustande, wenn wir die Bestellung per E-Mail bestätigen oder die Ware
          versenden.
        </p>
      </LegalSection>

      <LegalSection heading="§ 3 Preise und Versandkosten">
        <p>
          Alle Preise verstehen sich in Euro einschließlich der gesetzlichen Umsatzsteuer,
          gegebenenfalls zuzüglich Versandkosten. Die im Warenkorb angezeigte Summe ist der
          verbindliche Gesamtpreis.
        </p>
        <p>
          <Todo>Versandkosten, Lieferländer und etwaige Versandkostenfrei-Grenzen eintragen</Todo>
        </p>
      </LegalSection>

      <LegalSection heading="§ 4 Zahlung">
        <p>
          Die Zahlung erfolgt über die im Bestellvorgang angebotenen Zahlungsarten. <Todo>
          Zahlungsanbieter und Zahlungsarten eintragen</Todo>
        </p>
      </LegalSection>

      <LegalSection heading="§ 5 Lieferung und Verfügbarkeit">
        <p>
          Die Lieferung erfolgt an die von dir angegebene Adresse. Sind Materialien nicht
          vorrätig, informieren wir dich und liefern nach. Ein Rücktritt vom Vertrag ist in diesem
          Fall möglich; bereits gezahlte Beträge werden erstattet.
        </p>
      </LegalSection>

      <LegalSection heading="§ 6 Digitale Inhalte">
        <p>
          Schnittmuster-Dateien und Kurszugänge werden nach Zahlungseingang zum Download bzw. online
          bereitgestellt. Du erhältst ein einfaches, nicht übertragbares Nutzungsrecht für den
          privaten Gebrauch. Eine Weitergabe, Veröffentlichung oder gewerbliche Nutzung der
          Schnittmuster, Zuschnitte und Kursinhalte ist nicht gestattet.
        </p>
      </LegalSection>

      <LegalSection heading="§ 7 Widerrufsrecht">
        <p>
          Verbrauchern steht ein vierzehntägiges Widerrufsrecht nach Maßgabe unserer{" "}
          <Link to="/widerruf" className="text-primary underline-offset-4 hover:underline">
            Widerrufsbelehrung
          </Link>{" "}
          zu.
        </p>
      </LegalSection>

      <LegalSection heading="§ 8 Mängelhaftung">
        <p>
          Es gelten die gesetzlichen Gewährleistungsrechte. Offensichtliche Mängel bitte innerhalb
          von 14 Tagen nach Empfang melden.
        </p>
      </LegalSection>

      <LegalSection heading="§ 9 Schlussbestimmungen">
        <p>
          Es gilt das Recht der Bundesrepublik Deutschland unter Ausschluss des UN-Kaufrechts.
          Für Verbraucher gilt der gesetzliche Gerichtsstand.
        </p>
      </LegalSection>
    </LegalPage>
  );
}
