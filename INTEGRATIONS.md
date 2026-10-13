# Deine Dessous – Integrationsstatus

Dieser Prototyp nutzt ausschließlich **lokale Demo-Daten**. Es ist **keine** Verbindung zu Shopify oder Pickware aktiv, es werden keine Bestellungen oder Zahlungen ausgelöst.

| Bereich | Heute (Prototyp) | Später |
|---|---|---|
| Produkte, Preise, Varianten | `src/data/catalog.ts` | Shopify Storefront API (Produkte/Varianten je Farbe) |
| Lagerbestand | `stock` Feld (Demo) | Pickware → Shopify Inventory (gemeinsamer Bestand je Einzelartikel) |
| Projekte | `src/data/projects.ts` | Shopify Metaobjects „Projekt“ |
| Stücklisten / Mengen je Größe | `bom[].qtyBySize` (Demo) | Pickware Stücklisten oder Metaobjects |
| Kompatibilitätsregeln | `bom[].alternatives` | Metafelder je Projekt/Slot |
| Warenkorb | Browser-Speicher (`src/lib/cart.tsx`) | Shopify Cart API (`cartCreate`, `cartLinesAdd`) |
| Kostenloser Kurs | Demo-Logik `pruneCourses` | Shopify Discount / Digital-Produkt + Kursplattform |
| Checkout, Kundenkonto | deaktiviert (Hinweis) | Shopify Checkout, Customer Accounts |

Grundsatz: Ein Projektpaket besteht immer aus echten Einzelartikeln (einzeln kommissionierbar), keine künstlichen Paket-Lagerbestände.
