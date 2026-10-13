import { createFileRoute } from "@tanstack/react-router";
import { LegalLink, LegalPage, LegalSection, Todo } from "@/components/shop/LegalPage";

export const Route = createFileRoute("/impressum")({
  head: () => ({
    meta: [
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { title: "Impressum | Deine Dessous" },
      { name: "description", content: "Anbieterangaben zu Deine Dessous nach § 5 DDG." },
      { property: "og:title", content: "Impressum | Deine Dessous" },
      { property: "og:description", content: "Anbieterangaben zu Deine Dessous nach § 5 DDG." },
    ],
  }),
  component: Impressum,
});

function Impressum() {
  return (
    <LegalPage title="Impressum" intro="Angaben gemäß § 5 Digital Services Act (DDG).">
      <LegalSection heading="Anbieter">
        <p>
          <Todo>Firmenname eintragen</Todo>
        </p>
        <p>
          <Todo>Straße und Hausnummer eintragen</Todo>
          <br />
          <Todo>PLZ und Ort eintragen</Todo>
        </p>
        <p>
          Vertretungsberechtigt: <Todo>Name der Inhaberin eintragen</Todo>
        </p>
      </LegalSection>

      <LegalSection heading="Kontakt">
        <p>
          E-Mail: <Todo>E-Mail-Adresse eintragen</Todo>
        </p>
        <p>
          Telefon: <Todo>Telefonnummer eintragen</Todo>
        </p>
      </LegalSection>

      <LegalSection heading="Umsatzsteuer">
        <p>
          Umsatzsteuer-Identifikationsnummer gemäß § 27a UStG: <Todo>USt-IdNr. eintragen</Todo>. Falls
          keine vorliegt, hier die Kleinunternehmerregelung nach § 19 UStG angeben.
        </p>
      </LegalSection>

      <LegalSection heading="Streitbeilegung">
        <p>
          Wir sind nicht bereit und nicht verpflichtet, an Streitbeilegungsverfahren vor einer
          Verbraucherschlichtungsstelle teilzunehmen (§ 36 VSBG).
        </p>
        <p>
          Plattform der EU zur Online-Streitbeilegung:{" "}
          <LegalLink href="https://ec.europa.eu/consumers/odr">
            ec.europa.eu/consumers/odr
          </LegalLink>
        </p>
      </LegalSection>

      <LegalSection heading="Haftung für Inhalte">
        <p>
          Als Diensteanbieter sind wir für eigene Inhalte auf diesen Seiten nach den allgemeinen
          Gesetzen verantwortlich. Nach §§ 7 bis 10 DDG sind wir als Diensteanbieter jedoch nicht
          verpflichtet, übermittelte oder gespeicherte fremde Informationen zu überwachen.
        </p>
      </LegalSection>

      <LegalSection heading="Urheberrecht">
        <p>
          Die durch die Seitenbetreiber erstellten Inhalte und Werke unterliegen dem deutschen
          Urheberrecht. Schnittmuster, Zuschnitte, Anleitungen und Kursmaterialien sind nur für den
          privaten Gebrauch bestimmt. Eine gewerbliche Vervielfältigung, Verbreitung oder Weitergabe
          ist ohne unsere schriftliche Zustimmung nicht erlaubt.
        </p>
      </LegalSection>
    </LegalPage>
  );
}
