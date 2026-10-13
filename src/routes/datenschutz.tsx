import { createFileRoute } from "@tanstack/react-router";
import { Link } from "@tanstack/react-router";
import { LegalPage, LegalSection, Todo } from "@/components/shop/LegalPage";

export const Route = createFileRoute("/datenschutz")({
  head: () => ({
    meta: [
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { title: "Datenschutz | Deine Dessous" },
      {
        name: "description",
        content: "Wie Deine Dessous mit deinen personenbezogenen Daten umgeht – nach DSGVO.",
      },
      { property: "og:title", content: "Datenschutz | Deine Dessous" },
      {
        property: "og:description",
        content: "Wie Deine Dessous mit deinen personenbezogenen Daten umgeht – nach DSGVO.",
      },
    ],
  }),
  component: Datenschutz,
});

function Datenschutz() {
  return (
    <LegalPage
      title="Datenschutz"
      intro="Diese Erklärung sagt dir, welche personenbezogenen Daten beim Besuch dieser Seite verarbeitet werden und welche Rechte du hast. Stand: Oktober 2026."
    >
      <LegalSection heading="Verantwortliche Stelle">
        <p>
          <Todo>Firmenname eintragen</Todo>, <Todo>Straße, PLZ, Ort eintragen</Todo>
          <br />
          E-Mail: <Todo>E-Mail-Adresse eintragen</Todo>
        </p>
      </LegalSection>

      <LegalSection heading="Hosting">
        <p>
          Die Seite wird bei <Todo>Hosting-Anbieter eintragen</Todo> betrieben. Dabei werden
          Server-Logfiles gespeichert (aufgerufene Seite, Datum und Uhrzeit, Browsertyp, gekürzte
          IP-Adresse). Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO – berechtigtes Interesse an
          einem sicheren Betrieb.
        </p>
      </LegalSection>

      <LegalSection heading="Cookies und lokaler Speicher">
        <p>
          Diese Seite setzt currently keine Marketing- oder Tracking-Cookies. Dein Warenkorb wird nur
          lokal in deinem Browser gespeichert (localStorage) und verlässt dein Gerät nicht, solange
          du nicht bestellst.
        </p>
      </LegalSection>

      <LegalSection heading="Kontaktaufnahme">
        <p>
          Wenn du uns per E-Mail oder über ein Formular schreibst, verarbeiten wir deine Angaben zur
          Beantwortung der Anfrage (Art. 6 Abs. 1 lit. b und f DSGVO). Wir löschen die Daten, sobald
          die Sache abgeschlossen ist und keine gesetzlichen Aufbewahrungsfründe entgegenstehen.
        </p>
      </LegalSection>

      <LegalSection heading="Newsletter">
        <p>
          Für den Versand von Nähtipps und neuen Schnittmustern brauchen wir deine E-Mail-Adresse und
          deine Einwilligung nach Art. 6 Abs. 1 lit. a DSGVO. Du bestätigst die Anmeldung per
          Double-Opt-in und kannst dich jederzeit wieder abmelden – online unter{" "}
          <Link to="/abbestellen" className="text-primary underline-offset-4 hover:underline">
            Abbestellen
          </Link>{" "}
          oder per E-Mail.
        </p>
      </LegalSection>

      <LegalSection heading="Deine Rechte">
        <p>Du kannst jederzeit Auskunft, Berichtigung, Löschung oder Einschränkung der Verarbeitung verlangen:</p>
        <ul className="list-disc space-y-1 pl-5">
          <li>Auskunft über die zu deiner Person gespeicherten Daten (Art. 15 DSGVO)</li>
          <li>Berichtigung unrichtiger Daten (Art. 16 DSGVO)</li>
          <li>Löschung, soweit keine Aufbewahrungspflicht besteht (Art. 17 DSGVO)</li>
          <li>Datenübertragbarkeit in einem maschinenlesbaren Format (Art. 20 DSGVO)</li>
          <li>Widerspruch gegen Verarbeitungen auf Basis berechtigter Interessen (Art. 21 DSGVO)</li>
          <li>Beschwerde bei einer Aufsichtsbehörde (Art. 77 DSGVO)</li>
        </ul>
      </LegalSection>

      <LegalSection heading="Aufsichtsbehörde">
        <p>
          <Todo>Zuständige Landesdatenschutzbeauftragte und Anschrift eintragen</Todo>
        </p>
      </LegalSection>

      <LegalSection heading="Hinweis zum Prototyp">
        <p>
          Diese Seite ist ein Prototyp: Es werden keine Bestellungen ausgelöst, keine Zahlungen
          eingezogen und keine Newsletter verschickt. Preise, Mengen und Lagerbestände sind
          Demo-Daten. Sobald Shop und Versand angebunden sind, passen wir diese Erklärung an.
        </p>
      </LegalSection>
    </LegalPage>
  );
}
