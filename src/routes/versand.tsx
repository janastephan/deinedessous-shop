import { createFileRoute } from "@tanstack/react-router";
import { LegalPage, LegalSection, Todo } from "@/components/shop/LegalPage";

export const Route = createFileRoute("/versand")({
  head: () => ({
    meta: [
      { title: "Versand und Versandkosten | Deine Dessous" },
      { name: "description", content: "Informationen zu Versand, Lieferzeiten und Versandkosten bei Deine Dessous." },
      { property: "og:title", content: "Versand und Versandkosten | Deine Dessous" },
      { property: "og:description", content: "Informationen zu Versand, Lieferzeiten und Versandkosten bei Deine Dessous." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Versand,
});

function Versand() {
  return (
    <LegalPage title="Versand und Versandkosten" intro="So kommen Schnittmuster, Materialien und Nähboxen zu dir.">
      <LegalSection heading="Versand">
        <p><Todo>Versanddienstleister, Lieferländer und Lieferzeiten eintragen</Todo></p>
      </LegalSection>
      <section id="versandkosten" className="scroll-mt-24">
        <LegalSection heading="Versandkosten">
          <p><Todo>Versandkosten und etwaige Versandkostenfrei-Grenze eintragen</Todo></p>
        </LegalSection>
      </section>
    </LegalPage>
  );
}
