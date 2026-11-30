# Deine Dessous – Integrationsstatus

Shopify ist verbunden: `lingerie-swim-boutique-3zmm3-gxnagjhn.myshopify.com`. Materialien lesen ausschließlich veröffentlichte Produkte über die Storefront API 2026-10. Aktuell liefert dieser Verkaufskanal keine Produkte; im Adminbereich existieren sieben Produkte (mindestens eines im Status Entwurf). Es wurden keine Produkte, Preise, Bestände oder Veröffentlichungen verändert.

## Aktiv
- Echte Materiallisten und Produktseiten (Shopify-Handle unter `/materialien/artikel/$id`), Bilder, Texte, Varianten, Preise und Verfügbarkeit aus Shopify.
- Zustand-Warenkorb: `cartCreate`, `cartLinesAdd`, `cartLinesUpdate`, `cartLinesRemove`; Shopify-IDs und tatsächliche Summen.
- Shopify-Checkout ausschließlich über die von Shopify gelieferte URL mit `channel=online_store`, in einem neuen Tab.
- Synchronisierung bei Laden, Öffnen des Warenkorbs und Rückkehr zur Seite.

## Noch offen
- Produkte im verbundenen Verkaufskanal freigeben und echte Preise/Verkaufseinheiten pflegen (nicht ungefragt durch Lovable geändert).
- Projekt-BOMs sind weiterhin Vorschauen mit lokalen Demoartikeln. Der gemeinsame Warenkorb blockiert diese vollständig, bis explizite Artikel-/Varianten-Zuordnungen existieren; es wird kein Teilpaket bestellt.
- Keine Pickware-Verbindung, keine Bestands-/Stücklisten-Synchronisierung, kein echter Club-/Kurs-/Kundenkontoanschluss.
- Echte Bewertungen sind nicht angebunden; Live-Produktseiten zeigen keine Testbewertungen.

## Produktdatenvertrag
Materialgruppe aus `custom.material_category` (Kategorie-ID) oder explizitem `productType`; alternativ Gruppentag `material-group:<slug>`. Weitere Storefront-lesbare Metafelder: `custom.sales_unit`, `custom.project_type`, `custom.cup_type` (1 = Geeignet für Einsteigerinnen, 2 = 2-geteilter Cup, 3 = 3-geteilter Cup; ersetzt Nählevel, alte sewing_level-Werte werden nicht umgedeutet), `custom.color_code`, `custom.closure_rows`. Keine automatische Zuordnung anhand ähnlich klingender Produktnamen.

Bänder/Gummis: 0,6 / 1,20 / 2,8 / 5 m. Stoffe: 0,5 / 1 / 2 / 5 m. Einkauf nur mit passender Länge-Variante oder ganzzahliger Umrechnung aus einer hinterlegten Einheit. Bei fehlender Einheit bleibt der Kauf gesperrt.

## Verifikation
Storefront-Verbindung und leerer Verkaufskanal sind live prüfbar. Vollständiger Kaufweg mit echten Artikeln bleibt bis zur Produktfreigabe unverifiziert; es werden keine Bestellungen zu Testzwecken ausgelöst.
