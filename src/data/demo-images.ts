/**
 * KI-BEISPIELBILDER (zentrales Flag).
 *
 * Alle Bilder, die hier gelistet sind, sind computergenerierte Platzhalter.
 * Sobald echte Fotos vorliegen, werden sie 1:1 über diese Liste (oder die
 * jeweiligen Importe mit gleichem Dateinamen) ersetzt – Suchbegriff im Code:
 * „KI-BEISPIELBILD“.
 */
import logo from "@/assets/logo.png";
import roseHero from "@/assets/rose-hero.jpg";
import roseMaterials from "@/assets/rose-materials.jpg";
import roseSewing from "@/assets/rose-sewing.jpg";
import naehbox from "@/assets/naehbox.jpg";
import sewWeek from "@/assets/special-sew-a-week.jpg";
import clubBox from "@/assets/club-box.jpg";
import firstToSew from "@/assets/first-to-sew.jpg";
import pantyCream from "@/assets/panty-cream.jpg";
import bodyHero from "@/assets/body-hero.jpg";
import bodyHero2 from "@/assets/body-hero-2.jpg";
import bikiniHero from "@/assets/bikini-hero.jpg";
import bikiniHero2 from "@/assets/bikini-hero-2.jpg";
import badeanzugHero from "@/assets/badeanzug-hero.jpg";
import badeanzugHero2 from "@/assets/badeanzug-hero-2.jpg";
import ueberUnsHero from "@/assets/ueber-uns-hero.jpg";
import ueberUnsJana from "@/assets/ueber-uns-jana.jpg";
import ueberUnsHaende from "@/assets/ueber-uns-haende.jpg";
import ueberUnsTeam from "@/assets/ueber-uns-team.jpg";
import wissenMessen from "@/assets/wissen-messen.jpg";
import wissenSchnittmuster from "@/assets/wissen-schnittmuster.jpg";
import wissenZuschneiden from "@/assets/wissen-zuschneiden.jpg";
import wissenNaehmaschine from "@/assets/wissen-naehmaschine.jpg";
import wissenMaterial from "@/assets/wissen-material.jpg";
import wissenPassform from "@/assets/wissen-passform.jpg";
import wissenFertig from "@/assets/wissen-fertig.jpg";
import wissenBikini from "@/assets/wissen-bikini.jpg";
import infoGummi from "@/assets/info-gummi.jpg";
import infoTraegerbreite from "@/assets/info-traegerbreite.jpg";
import infoVerschlussbreite from "@/assets/info-verschlussbreite.jpg";
import kitMassband from "@/assets/kit-massband.jpg";
import kitPassbuegel from "@/assets/kit-passbuegel.jpg";
import step1 from "@/assets/step-1.jpg";
import step2 from "@/assets/step-2.jpg";
import step4 from "@/assets/step-4.jpg";
import sewAWeekHero from "@/assets/sew-a-week-hero.jpg";
import sewAWeekMaterialien from "@/assets/sew-a-week-materialien.jpg";
import sewAWeekProjekt from "@/assets/sew-a-week-projekt.jpg";

/** Nicht hier gelistet (echtes Brand-Element): das Logo. */
export const BRAND_IMAGES = [logo];

/** KI-BEISPIELBILD-Liste – wird später durch echte Fotos ersetzt. */
export const DEMO_IMAGES: { src: string; what: string }[] = [
  { src: roseHero, what: "Hero BH Rose" },
  { src: roseMaterials, what: "Rose Materialien" },
  { src: roseSewing, what: "Rose Nähen" },
  { src: naehbox, what: "Nähbox (Menü-Box)" },
  { src: sewWeek, what: "Special Sew a Week" },
  { src: clubBox, what: "Club-Box" },
  { src: firstToSew, what: "FIRST TO SEW" },
  { src: pantyCream, what: "Höschen" },
  { src: bodyHero, what: "Body Hero" },
  { src: bodyHero2, what: "Body Hero 2" },
  { src: bikiniHero, what: "Bikini Hero" },
  { src: bikiniHero2, what: "Bikini Hero 2" },
  { src: badeanzugHero, what: "Badeanzug Hero" },
  { src: badeanzugHero2, what: "Badeanzug Hero 2" },
  { src: ueberUnsHero, what: "Über-uns Hero" },
  { src: ueberUnsJana, what: "Jana Porträt" },
  { src: ueberUnsHaende, what: "Hände beim Nähen" },
  { src: ueberUnsTeam, what: "Team-Gruppenfoto" },
  { src: wissenMessen, what: "Wissen: Maßnehmen" },
  { src: wissenSchnittmuster, what: "Wissen: Schnittmuster" },
  { src: wissenZuschneiden, what: "Wissen: Zuschneiden" },
  { src: wissenNaehmaschine, what: "Wissen: Nähmaschine" },
  { src: wissenMaterial, what: "Wissen: Materialkunde" },
  { src: wissenPassform, what: "Wissen: Passform" },
  { src: wissenFertig, what: "Wissen: Fertiges Set" },
  { src: wissenBikini, what: "Wissen: Bikini/Badeanzug" },
  { src: infoGummi, what: "Info: Gummibreite" },
  { src: infoTraegerbreite, what: "Info: Trägerbreite" },
  { src: infoVerschlussbreite, what: "Info: Verschlussbreite" },
  { src: kitMassband, what: "Maßnehmen-Kit" },
  { src: kitPassbuegel, what: "Passbügelset" },
  { src: step1, what: "Schritt 1" },
  { src: step2, what: "Schritt 2" },
  { src: step4, what: "Schritt 4" },
  { src: sewAWeekHero, what: "SEW A WEEK Hero" },
  { src: sewAWeekMaterialien, what: "SEW A WEEK Materialien" },
  { src: sewAWeekProjekt, what: "SEW A WEEK Projekt" },
];

/** Farbvarianten (je 12 Farben) sind ebenfalls KI-BEISPIELBILDER. */
export const DEMO_IMAGE_PREFIXES = [
  "set-hannah-",
  "badeanzug-hero-2-",
  "ueber-uns-team-",
];
