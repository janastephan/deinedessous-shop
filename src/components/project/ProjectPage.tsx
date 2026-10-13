import { useMemo, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Check, ChevronDown, Heart, Ruler, ShoppingBag, RotateCcw, Repeat2, GraduationCap, Lightbulb } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";
import { useCart } from "@/lib/cart";
import { CATEGORIES, COLORS, colorLabel, getProduct } from "@/data/catalog";
import { isHipPart, sizeLabel, type SizeKind } from "@/data/sizes";
import type { BomLine, ColorId, Product, Project } from "@/data/types";
import {
  activeBom, addFromCatalog, alternativesFor, applyRecommended, buildLines, catalogFor, formatPrice, initialState,
  isSelected, linesTotal, NEEDLES_ID, MEASURE_KIT_ID, FIT_WIRES_ID, patternsSelected, replaceSlot, resolveColor, setVariant, slotForProduct,
  projectParts, sizeSummary, THREAD_ID, toggleSlot, type ColorChoice, type ConfigState,
} from "@/lib/configurator";
import { OrderHelpDialog } from "./OrderHelpDialog";
import { ProductInfoDialog } from "./ProductInfoDialog";
import { Play } from "lucide-react";
import { ProductThumb, StockBadge, Swatch } from "@/components/shop/ProductThumb";
import infoTraeger from "@/assets/info-traegerbreite.jpg";
import infoVerschluss from "@/assets/info-verschlussbreite.jpg";
import infoGummi from "@/assets/info-gummi.jpg";
import kitMass from "@/assets/kit-massband.jpg";
import kitWires from "@/assets/kit-passbuegel.jpg";

/** Info tooltip content per variant field; shown on hover of the small "i". */
const FIELD_INFO: Record<string, { text: (label: string) => string; image?: string; link?: { label: string; to: string } }> = {
  wire: { text: () => "Für dieses Schnittmuster wird ein Bügel verwendet. Wähle, ob du bereits einen zu Hause hast." },
  wireSize: {
    text: () => "Bügelgröße zum Beispiel 17.1: Die ersten beiden Zahlen stehen für die jeweilige Bügelserie, die Zahl nach dem Punkt für die richtige Größe.",
    link: { label: "Zu unseren Passbügelsets und Bügelserien", to: "/buegel" },
  },
  strap: { text: () => "Die gewählte Breite entscheidet darüber, wie breit dein Schulterband ist.", image: infoTraeger },
  hook: { text: () => "Die gewählte Breite entscheidet darüber, wie breit dein Verschluss ist.", image: infoVerschluss },
  elasticWidth: {
    text: (label) => `Der Bund sitzt oben am Höschen, der Unterbrustgummi unten am BH. Wähle, ob du ${label} lieber in breit, mittel oder dünn möchtest.`,
    image: infoGummi,
  },
};

function FieldLabel({ label, info }: { label: string; info?: ((typeof FIELD_INFO)[string]) | undefined }) {
  if (!info) return <p className="mb-3 eyebrow">{label}</p>;
  return (
    <div className="group/info relative mb-3 flex w-fit items-center gap-2">
      <p className="eyebrow">{label}</p>
      <button
        type="button"
        aria-label={`Info zu ${label}`}
        className="flex size-4 cursor-help items-center justify-center rounded-full border border-border text-[10px] font-semibold leading-none text-muted-foreground transition hover:border-primary hover:text-primary"
      >
        i
      </button>
      <div className="absolute left-0 top-full z-30 hidden w-72 pt-2 group-focus-within/info:block group-hover/info:block">
        <div className="rounded-lg border border-border bg-card p-4 shadow-md">
          <p className="text-sm leading-relaxed text-foreground">{info.text(label)}</p>
          {info.image && <img src={info.image} alt="" loading="lazy" width={992} height={672} className="mt-3 w-full rounded-md" />}
          {info.link && (
            <Link to={info.link.to} className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-primary underline-offset-4 hover:underline">
              {info.link.label} <ArrowRight className="size-4" strokeWidth={1.5} />
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}

const DIFF = ["", "Einsteigerin", "Fortgeschritten", "Für Erfahrene"];

/** Accusative phrasing used in the configurator and checklist headings, per project type. */
const YOUR_THING: Record<Project["type"], string> = {
  bh: "deinen BH",
  hoeschen: "deinen Slip",
  body: "deinen Body",
  bikini: "deinen Bikini",
  badeanzug: "deinen Badeanzug",
  korsage: "deine Korsage",
  set: "dein Set",
};

/** Wording for the free course box and the first-time tip, per project type. */
const COURSE: Record<Project["type"], { kurs: string; ding: string; first: (name: string) => string }> = {
  bh: { kurs: "BH-Nähkurs", ding: "BH", first: (n) => `den BH ${n}` },
  hoeschen: { kurs: "Höschen-Nähkurs", ding: "Höschen", first: (n) => `das Höschen ${n}` },
  body: { kurs: "Body-Nähkurs", ding: "Body", first: (n) => `den Body ${n}` },
  bikini: { kurs: "Bikini-Nähkurs", ding: "Bikini", first: (n) => `den Bikini ${n}` },
  badeanzug: { kurs: "Badeanzug-Nähkurs", ding: "Badeanzug", first: (n) => `den Badeanzug ${n}` },
  korsage: { kurs: "Nähkurs", ding: "Korsage", first: (n) => `die Korsage ${n}` },
  set: { kurs: "Set-Nähkurs", ding: "Set", first: (n) => `dein Set ${n}` },
};

/** Inline collapsible size help, placed directly above the size selection fields. */
/**
 * Kollabierende Hilfe direkt über den Größenknöpfen.
 * Unauffällig: kein Kasten, nur eine Textzeile, die sich auf- und zuklappen lässt.
 */
function SizeGuide({ project, kind = "bra", title }: { project: Project; kind?: SizeKind; title?: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="inline-flex items-center gap-1.5 text-sm text-muted-foreground underline-offset-4 transition hover:text-foreground hover:underline"
      >
        <Ruler className="size-3.5 text-primary" strokeWidth={1.5} /> Welche Größe brauche ich?
        <ChevronDown
          className={cn("size-3.5 transition-transform", open && "rotate-180")}
          strokeWidth={1.5}
        />
      </button>
      {open && (
        <div className="mt-2 border-l border-border pl-4">
          <p className="eyebrow mb-2">{title ?? `Größentabelle ${project.title}`}</p>
          {kind === "hip" ? (
            <Link
              to="/mass-nehmen"
              hash="hoeschen"
              className="mb-2 inline-flex w-fit items-center gap-1.5 text-sm font-medium text-primary underline-offset-4 hover:underline"
            >
              So misst du dich aus <ArrowRight className="size-4" strokeWidth={1.5} />
            </Link>
          ) : (
            <Link
              to="/mass-nehmen"
              className="mb-2 inline-flex w-fit items-center gap-1.5 text-sm font-medium text-primary underline-offset-4 hover:underline"
            >
              So misst du dich aus <ArrowRight className="size-4" strokeWidth={1.5} />
            </Link>
          )}
          <table className="w-full text-sm">
            <tbody>
              {project.sizeGroups.map((g) => (
                <tr key={g} className="border-b border-border">
                  <td className="py-1.5 font-medium">Gruppe {g}</td>
                  <td className="py-1.5 text-muted-foreground">
                    {sizeLabel(kind, g, project.sizeLabels).split("· ")[1]}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="mt-2 text-xs text-muted-foreground">
            Demo-Werte. Miss {kind === "hip" ? "Hüft- und Bundumfang" : "Unterbrust- und Brustumfang"} – im Zweifel
            hilft dir{" "}
            <Link to="/naehbuddy" className="font-medium text-primary underline-offset-4 hover:underline">
              unser Nähbuddy
            </Link>
            .
          </p>
        </div>
      )}
    </div>
  );
}


function Pill({ active, onClick, children, className }: { active: boolean; onClick: () => void; children: React.ReactNode; className?: string }) {
  return (
    <Button
      variant={active ? "default" : "outline"}
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        "h-auto whitespace-normal rounded-full border px-4 py-2.5 text-sm transition",
        active ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card hover:border-primary",
        className,
      )}
    >
      {children}
    </Button>
  );
}

/** One checklist row (shared by the single list and the two part lists of sets & bikinis). */
function BomRow({ line, s, project, onToggle, onSwap }: {
  line: BomLine;
  s: ConfigState;
  project: Project;
  onToggle: () => void;
  onSwap: () => void;
}) {
  const st = s.slots[line.slot] ?? { checked: false, productId: line.defaultProductId };
  const p = getProduct(st.productId);
  const color = resolveColor(p, s.color, project);
  const qty = line.qtyBySize[s.size] ?? 1;
  const swappable = alternativesFor(project, s, line.slot).length > 1;
  const [infoOpen, setInfoOpen] = useState(false);
  return (
    <li className={cn("flex items-center gap-3 p-3 transition sm:gap-4 sm:p-4", !st.checked && "bg-muted/50")}>
      <Checkbox
        className="size-6 rounded-md"
        checked={st.checked}
        onCheckedChange={onToggle}
        aria-label={`${line.label} auswählen`}
      />
      <button type="button" onClick={() => setInfoOpen(true)} aria-label={`Produktinfos zu ${p.name} öffnen`} className="group relative shrink-0 rounded-md focus-visible:ring-2 focus-visible:ring-ring">
        <ProductThumb product={p} color={color} className={cn("size-14 rounded-md sm:size-16", !st.checked && "opacity-40")} />
        <span className="absolute bottom-1 right-1 flex size-5 items-center justify-center rounded-full bg-background/90 shadow">
          <Play className="size-3 fill-primary text-primary" />
        </span>
      </button>
      <ProductInfoDialog product={p} color={color} open={infoOpen} onOpenChange={setInfoOpen} />
      <div className={cn("min-w-0 flex-1", !st.checked && "opacity-50")}>
        <p className="eyebrow">{line.label}</p>
        <p className="truncate text-sm sm:text-base">{p.name}</p>
        <p className="text-xs text-muted-foreground">
          {color ? colorLabel(color) : "Universell"} · {qty} × {p.unit}
          {p.stock !== "in_stock" && <> · <StockBadge stock={p.stock} /></>}
        </p>
      </div>
      <div className="flex flex-col items-end gap-1">
        <span className={cn("text-sm font-medium sm:text-base", !st.checked && "text-muted-foreground line-through")}>{formatPrice(p.price * qty)}</span>
        {swappable && (
          <button onClick={onSwap} className="inline-flex items-center gap-1 text-xs text-primary hover:underline">
            <Repeat2 className="size-3.5" /> Austauschen
          </button>
        )}
      </div>
    </li>
  );
}

/** Catalog thumbnail: click opens the product info dialog with video placeholder (same as the checklist). */
function CatalogThumb({ product, color }: { product: Product; color: ColorId | undefined }) {
  const [infoOpen, setInfoOpen] = useState(false);
  return (
    <>
      <button type="button" onClick={() => setInfoOpen(true)} aria-label={`Produktinfos zu ${product.name} öffnen`} className="block w-full rounded-t-lg focus-visible:ring-2 focus-visible:ring-ring">
        <ProductThumb product={product} color={color} className="aspect-square w-full" />
        <span className="absolute bottom-2 right-2 flex size-7 items-center justify-center rounded-full bg-background/90 shadow">
          <Play className="size-3.5 fill-primary text-primary" />
        </span>
      </button>
      <ProductInfoDialog product={product} color={color} open={infoOpen} onOpenChange={setInfoOpen} />
    </>
  );
}

export function ProjectPage({ project }: { project: Project }) {
  const [s, setS] = useState<ConfigState>(() => initialState(project));
  const [swapSlot, setSwapSlot] = useState<string | null>(null);
  const [cat, setCat] = useState<string>("alle");
  const [catalogColor, setCatalogColor] = useState<ColorChoice>("alle");
  const [catalogOpen, setCatalogOpen] = useState(false);
  // Standardansicht zeigt nur Farbe, Größengruppe und Bügel; Details bleiben eingeklappt.
  const [detailsOpen, setDetailsOpen] = useState(false);
  const cart = useCart();
  const patternsOk = patternsSelected(project, s);
  const parts = projectParts(project);

  const standardVariants = project.variants.filter((f) => f.id === "wire");
  const advancedVariants = project.variants.filter((f) => f.id !== "wire");

  /** Toggle with course auto-selection: as soon as every pattern is selected, the free course joins the package (uncheckable). */
  const toggle = (slot: string) =>
    setS((prev) => {
      const next = toggleSlot(prev, slot);
      return !prev.course && patternsSelected(project, next) ? { ...next, course: true } : next;
    });

  /** Size group change re-applies the demo recommendations for the advanced detail fields. */
  const pickSize = (part: 0 | 1, g: number) =>
    setS((prev) => (part === 0 ? applyRecommended(project, { ...prev, size: g }, g) : applyRecommended(project, { ...prev, size2: g }, g)));

  const bom = activeBom(project, s.variants);
  const lines = useMemo(() => buildLines(project, s), [project, s]);
  const total = linesTotal(lines);
  const materialLines = lines.filter((l) => l.productId !== THREAD_ID && l.productId !== NEEDLES_ID && l.productId !== MEASURE_KIT_ID && l.productId !== FIT_WIRES_ID && l.productId !== project.courseProductId);
  const catalog = catalogFor(project, catalogColor, s.size);
  const cats = CATEGORIES.filter((c) => catalog.some((p) => p.category === c.id));
  const shown = cat === "alle" ? catalog : catalog.filter((p) => p.category === cat);
  const projectColor: ColorId = s.color === "alle" ? project.defaultColor : s.color;
  const heroSrc = (s.color !== "alle" && project.heroByColor?.[s.color]) || project.images[0];
  const threadColor = s.thread.color ?? projectColor;

  const addToCart = () => {
    if (!lines.length) {
      toast("Du hast noch nichts ausgewählt.");
      return;
    }
    cart.addLines(lines);
    cart.setOpen(true);
  };

  return (
    <div className="pb-28 lg:pb-0">
      <OrderHelpDialog />
      {/* A — Hero */}
      <section className="mx-auto grid max-w-7xl gap-8 px-4 pt-6 lg:grid-cols-[1.1fr_1fr] lg:gap-16 lg:px-8 lg:pt-12">
        <div className="grid gap-3">
          <img src={heroSrc} alt={s.color === "alle" ? `${project.title}, fertig genäht` : `${project.title} in ${colorLabel(s.color)}, fertig genäht`} width={1280} height={1536} className="aspect-[4/5] w-full rounded-lg object-cover" />
          <div className="grid grid-cols-2 gap-3">
            {project.images.slice(1).map((src, i) => (
              <img key={i} src={src} alt={`${project.title} Projektbild ${i + 2}`} loading="lazy" className="aspect-square w-full rounded-lg object-cover" />
            ))}
            <div className="relative aspect-square w-full overflow-hidden rounded-lg">
              <img src={heroSrc} alt="" loading="lazy" className="size-full object-cover opacity-70" />
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-foreground/30">
                <span className="flex size-14 items-center justify-center rounded-full bg-background/90">
                  <Play className="size-6 fill-primary text-primary" />
                </span>
                <span className="rounded bg-background/90 px-2 py-1 text-xs">Produktvideo folgt – Platzhalter</span>
              </div>
            </div>
          </div>
        </div>
        <div className="lg:sticky lg:top-28 lg:self-start lg:py-8">
          <p className="eyebrow">Nähprojekt · Schnittmuster</p>
          <h1 className="mt-3 text-6xl leading-none sm:text-7xl">{project.title}</h1>
          <p className="mt-5 font-display text-2xl italic text-primary">„{project.tagline}“</p>
          <p className="mt-5 leading-relaxed text-muted-foreground">{project.description}</p>
          <dl className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-border bg-border text-sm">
            <div className="bg-card p-4">
              <dt className="eyebrow">Schwierigkeit</dt>
              <dd className="mt-1 flex items-center gap-2">
                <span className="flex gap-0.5">{[1, 2, 3].map((n) => <Heart key={n} className={cn("size-3.5", n <= project.difficulty ? "fill-primary text-primary" : "text-border")} />)}</span>
                {project.difficultyLabel ?? DIFF[project.difficulty]}
              </dd>
              {project.difficultyNote && <dd className="mt-1 text-xs leading-relaxed text-muted-foreground">{project.difficultyNote}</dd>}
            </div>
            <div className="bg-card p-4">
              <dt className="eyebrow">Größen</dt>
              <dd className="mt-1">Gruppe {project.sizeGroups[0]}–{project.sizeGroups.at(-1)}</dd>
            </div>
            <div className="col-span-2 bg-card p-4">
              <dt className="eyebrow">Der Schnitt</dt>
              <dd className="mt-1 leading-relaxed text-muted-foreground">{project.cutDescription}</dd>
            </div>
          </dl>
          <div className="mt-6">
            <Button asChild size="lg" className="h-12 rounded-full px-8"><a href="#konfigurator">Mein Set individuell zusammenstellen</a></Button>
          </div>
          {!project.ready && <p className="mt-4 text-xs text-muted-foreground">Diese Projektseite nutzt noch Beispieldaten.</p>}
        </div>
      </section>

      {/* B — Configure */}
      <section id="konfigurator" className="mt-20 scroll-mt-24 bg-blush py-16">
        <div className="mx-auto max-w-5xl px-4 lg:px-8">
          <h2 className="text-4xl sm:text-5xl">Stell dir {YOUR_THING[project.type]} zusammen.</h2>
          <p className="mt-3 text-muted-foreground">Wähle deine Größe und Lieblingsfarbe. Wir zeigen dir, welche Materialien du benötigst.</p>

          <div className="mt-10 space-y-8">
            <div>
              <p className="eyebrow mb-3">Farbe · {s.color === "alle" ? "Individuell wählen" : colorLabel(s.color)}</p>
              <div className="flex gap-3 overflow-x-auto pb-2 sm:flex-wrap">
                <button onClick={() => { setS({ ...s, color: "alle" }); setCatalogOpen(true); }} aria-pressed={s.color === "alle"} className="flex shrink-0 flex-col items-center gap-2">
                  <span className={cn("flex size-14 items-center justify-center rounded-full border-2 bg-card p-1", s.color === "alle" ? "border-primary" : "border-transparent ring-1 ring-border")}>
                    <span
                      className="size-full rounded-full"
                      style={{
                        background:
                          "conic-gradient(var(--swatch-schwarz), var(--swatch-rot), var(--swatch-gelb), var(--swatch-creme), var(--swatch-gruen), var(--swatch-hellblau), var(--swatch-lila), var(--swatch-braun), var(--swatch-schwarz))",
                      }}
                    />
                  </span>
                  <span className="text-xs">Individuell wählen</span>
                </button>
                {COLORS.filter((c) => project.colors.includes(c.id)).map((c) => (
                  <button key={c.id} onClick={() => { setS({ ...s, color: c.id as ColorChoice }); setCatalogOpen(false); }} aria-pressed={s.color === c.id} className="flex shrink-0 flex-col items-center gap-2">
                    <span className={cn("relative flex size-14 items-center justify-center rounded-full p-1", s.color === c.id ? "ring-2 ring-primary" : "ring-1 ring-border")}>
                      <Swatch color={c.id} className="size-full" />
                      {s.color === c.id && <Check className="absolute size-4 text-primary-foreground mix-blend-difference" />}
                    </span>
                    <span className="text-xs">{c.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {parts ? (
              <div className="grid gap-6">
                {([0, 1] as const).map((i) => {
                  const val = i === 0 ? s.size : s.size2;
                  const kind: SizeKind = isHipPart(parts[i].label) ? "hip" : "bra";
                  return (
                    <div key={i}>
                      <p className="eyebrow">Größe {parts[i].label} · {sizeLabel(kind, val, project.sizeLabels)}</p>
                      <div className="mt-2">
                        <SizeGuide project={project} kind={kind} title={`Größentabelle ${parts[i].label}`} />
                      </div>
                      <div className="mt-3 flex flex-wrap gap-2">
                        {project.sizeGroups.map((g) => (
                          <Pill key={g} active={val === g} onClick={() => pickSize(i === 0 ? 0 : 1, g)} className="min-w-14">{g}</Pill>
                        ))}
                      </div>
                    </div>
                  );
                })}
                <p className="text-sm text-muted-foreground">Deine zwei Schnittmuster können in verschiedenen Größengruppen liegen – z. B. {parts[0].name} Gruppe 3 und {parts[1].name} Gruppe 2. Demo: Materialmengen richten sich vorerst nach der Größe von {parts[0].label}.</p>
              </div>
            ) : (
            <div>
              <p className="eyebrow">Größe · {sizeLabel(project.type === "hoeschen" ? "hip" : "bra", s.size, project.sizeLabels)}</p>
              <div className="mt-2">
                <SizeGuide project={project} kind={project.type === "hoeschen" ? "hip" : "bra"} />
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                {project.sizeGroups.map((g) => (
                  <Pill key={g} active={s.size === g} onClick={() => pickSize(0, g)} className="min-w-14">{g}</Pill>
                ))}
              </div>
            </div>
            )}

            {standardVariants.length > 0 && (
              <div className="grid gap-6">
                {standardVariants.filter((f) => !f.visibleWhen || s.variants[f.visibleWhen.field] === f.visibleWhen.value).map((f) => (
                  <div key={f.id}>
                    <FieldLabel label={f.label} info={FIELD_INFO[f.id]} />
                    <div className="flex flex-wrap gap-2">
                      {f.options.map((o) => (
                        <Pill key={o.id} active={s.variants[f.id] === o.id} onClick={() => setS(setVariant(project, s, f.id, o.id))}>{o.label}</Pill>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {advancedVariants.length > 0 && (
              <div>
                <button
                  type="button"
                  onClick={() => setDetailsOpen((v) => !v)}
                  aria-expanded={detailsOpen}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground underline-offset-4 transition hover:text-foreground hover:underline"
                >
                  Für Fortgeschrittene: Details anpassen
                  <ChevronDown className={cn("size-3.5 transition-transform", detailsOpen && "rotate-180")} strokeWidth={1.5} />
                </button>
                {detailsOpen && (
                  <div className="mt-4 grid gap-6 border-l border-border pl-4">
                    {advancedVariants.filter((f) => !f.visibleWhen || s.variants[f.visibleWhen.field] === f.visibleWhen.value).map((f) => {
                      const recId = f.recommendedBySize?.[s.size];
                      const recLabel = recId ? f.options.find((o) => o.id === recId)?.label : undefined;
                      return (
                        <div key={f.id}>
                          <FieldLabel label={f.label} info={FIELD_INFO[f.id]} />
                          <div className="flex flex-wrap gap-2">
                            {f.options.map((o) => (
                              <Pill key={o.id} active={s.variants[f.id] === o.id} onClick={() => setS(setVariant(project, s, f.id, o.id))}>{o.label}</Pill>
                            ))}
                          </div>
                          {recLabel && <p className="mt-1 text-xs text-muted-foreground">Empfohlen für Gruppe {s.size}: {recLabel}</p>}
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            )}
            <p className="text-sm text-muted-foreground">Demo-Auswahl: Die Materialartikel und Preise sind Beispiele; die genaue Zuordnung zu den gewählten Breiten und Bügelgrößen folgt.</p>
          </div>
        </div>
      </section>

      {/* C — Checklist */}
      <section className="mx-auto mt-16 max-w-5xl px-4 lg:px-8">
        <h2 className="text-4xl sm:text-5xl">Alles für {YOUR_THING[project.type]}. Du entscheidest, was du brauchst. ❤️</h2>
        <p className="mt-3 max-w-3xl leading-relaxed text-muted-foreground">
          Wir haben dir alle Materialien zusammengestellt. Du hast schon etwas zu Hause? Dann entferne einfach das Häkchen. Du möchtest eine andere Spitze oder einen anderen Stoff? Dann such dir weiter unten deinen Favoriten aus.
        </p>

        {parts ? (
          <div className="mt-8 grid gap-4">
            {([0, 1] as const).map((i) => (
              <div key={i}>
                <p className="eyebrow">Liste {i + 1} von 2</p>
                <h3 className="mt-1 font-display text-2xl sm:text-3xl">Alles für {parts[i].label}</h3>
                <ul className="mt-4 divide-y divide-border overflow-hidden rounded-lg border border-border bg-card">
                  {bom.filter((line) => (line.part ?? "top") === (i === 0 ? "top" : "bottom")).map((line) => (
                    <BomRow
                      key={line.slot}
                      line={line}
                      s={s}
                      project={project}
                      onToggle={() => toggle(line.slot)}
                      onSwap={() => setSwapSlot(line.slot)}
                    />
                  ))}
                </ul>
              </div>
            ))}
          </div>
        ) : (
        <ul className="mt-8 divide-y divide-border overflow-hidden rounded-lg border border-border bg-card">
          {bom.map((line) => (
            <BomRow
              key={line.slot}
              line={line}
              s={s}
              project={project}
              onToggle={() => toggle(line.slot)}
              onSwap={() => setSwapSlot(line.slot)}
            />
          ))}
        </ul>
        )}

        <div className="mt-6 flex flex-col gap-4 rounded-lg bg-secondary p-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-display text-2xl">Dein individuell zusammengestelltes Materialpaket</p>
            <p className="text-sm text-muted-foreground">{materialLines.length} Artikel ausgewählt · Mengen sind Demo-Werte</p>
          </div>
          <div className="flex items-center gap-4">
            <button onClick={() => setS(initialState(project))} className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground">
              <RotateCcw className="size-4" /> Auswahl zurücksetzen
            </button>
            <span className="font-display text-3xl">{formatPrice(total)}</span>
          </div>
        </div>
      </section>

      {project.courseProductId && (
        <section className="mx-auto mt-12 max-w-5xl px-4 lg:px-8" aria-labelledby="project-course-title">
          <div className="flex items-start gap-4 border-y border-border py-8 sm:gap-6">
            <GraduationCap className="mt-1 size-9 shrink-0 text-primary" strokeWidth={1.5} />
            <div className="min-w-0 flex-1">
              <p className="eyebrow">Gemeinsam nähen</p>
              <h2 id="project-course-title" className="mt-2 text-3xl sm:text-4xl">Der {COURSE[project.type].kurs} zum Modell {project.name}</h2>
              <p className="mt-3 text-muted-foreground">Schritt für Schritt zu deinem selbst genähten {COURSE[project.type].ding}. Ist das Schnittmuster ausgewählt, liegt der kostenlose Kurs automatisch im Paket (Häkchen gesetzt, abwählbar).</p>
              <label className={cn("mt-5 flex items-start gap-3 text-sm", patternsOk ? "cursor-pointer" : "text-muted-foreground")}>
                <Checkbox
                  className="size-6 shrink-0 rounded-md"
                  checked={s.course && patternsOk}
                  disabled={!patternsOk}
                  onCheckedChange={(checked) => setS({ ...s, course: checked === true })}
                />
                <span className="pt-0.5">{COURSE[project.type].kurs} {project.name} für {formatPrice(getProduct(project.courseProductId).price)} einpacken</span>
              </label>
              {!patternsOk && <p className="mt-2 text-sm text-muted-foreground">Wähle {parts ? "beide Schnittmuster" : "das Schnittmuster"} aus, um den kostenlosen Kurs mitzunehmen.</p>}
            </div>
          </div>
        </section>
      )}

      <aside className="mx-auto mt-10 max-w-5xl px-4 lg:px-8" aria-labelledby="first-time-tip">
        <div className="border-l-2 border-primary bg-blush px-5 py-6 sm:px-8">
          <div className="flex items-start gap-4">
            <Lightbulb className="mt-1 size-7 shrink-0 text-primary" strokeWidth={1.5} />
            <div className="min-w-0">
              <p className="eyebrow">Tipp</p>
              <h2 id="first-time-tip" className="mt-2 text-3xl">Du nähst zum ersten Mal {COURSE[project.type].first(project.name)}?</h2>
              <p className="mt-3 leading-relaxed text-muted-foreground">Pack dir noch das <strong className="font-medium text-foreground">Maßnehmen-Kit</strong> zum Ausmessen und das <strong className="font-medium text-foreground">Passbügelset</strong> ein – dann bist du wirklich vorbereitet.</p>
            </div>
          </div>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {([
              { key: "measureKit" as const, id: MEASURE_KIT_ID, img: kitMass, label: "Maßkit dazu wählen" },
              { key: "fitWires" as const, id: FIT_WIRES_ID, img: kitWires, label: `Zum Schnittmuster Passendes Passbügelset${project.wireSeries ? ` Serie ${project.wireSeries}` : ""} einpacken` },
            ]).map((k) => (
              <label key={k.key} className="block cursor-pointer overflow-hidden rounded-lg border border-border bg-card">
                <img src={k.img} alt={getProduct(k.id).name} loading="lazy" width={1024} height={768} className="aspect-[4/3] w-full object-cover" />
                <span className="flex items-start gap-3 p-4 text-sm">
                  <Checkbox className="size-6 shrink-0 rounded-md" checked={s[k.key]} onCheckedChange={(c) => setS({ ...s, [k.key]: c === true })} />
                  <span className="pt-0.5">{k.label} · {formatPrice(getProduct(k.id).price)}</span>
                </span>
              </label>
            ))}
          </div>
          <p className="mt-3 text-xs text-muted-foreground">Demo: Preise und Inhalt der beiden Sets sind Beispiele.</p>
        </div>
      </aside>

      {/* D — Catalog (opened by "Individuell wählen" or by the grey button above) */}
      {catalogOpen && (
      <section id="materialkatalog" className={cn("mx-auto max-w-7xl scroll-mt-28 px-4 lg:px-8", s.color === "alle" ? "mt-20" : "mt-8")}>
        <h2 className="text-4xl sm:text-5xl">Du möchtest deine Materialien selbst zusammenstellen?</h2>
        <p className="mt-3 max-w-3xl text-muted-foreground">Entdecke alle passenden Materialien für dein Projekt. Wähle deine Lieblingsspitze, deinen Wunschstoff und die passenden Kurzwaren.</p>
        <div className="mt-6 flex flex-wrap gap-3" role="group" aria-label="Materialien nach Farbe filtern">
          <Button variant="ghost" aria-pressed={catalogColor === "alle"} onClick={() => { setCatalogColor("alle"); setCat("alle"); }} className="h-auto shrink-0 flex-col gap-2 p-1 hover:bg-transparent">
            <span className={cn("grid size-14 grid-cols-3 overflow-hidden rounded-full border-2 p-1", catalogColor === "alle" ? "border-primary" : "border-border")}>
              {COLORS.slice(0, 9).map((c) => <Swatch key={c.id} color={c.id} className="size-full rounded-none" />)}
            </span>
            <span className="text-xs font-normal">Alle Farben</span>
          </Button>
          {COLORS.map((c) => (
            <Button key={c.id} variant="ghost" aria-pressed={catalogColor === c.id} onClick={() => { setCatalogColor(c.id); setCat("alle"); }} className="h-auto shrink-0 flex-col gap-2 p-1 hover:bg-transparent">
              <span className={cn("relative flex size-14 items-center justify-center rounded-full p-1", catalogColor === c.id ? "ring-2 ring-primary" : "ring-1 ring-border")}>
                <Swatch color={c.id} className="size-full" />
                {catalogColor === c.id && <Check className="absolute size-4 text-primary-foreground mix-blend-difference" />}
              </span>
              <span className="text-xs font-normal">{c.label}</span>
            </Button>
          ))}
        </div>
        <p className="mt-2 text-sm">
          Gefiltert nach: <span className="text-primary">{catalogColor === "alle" ? "Alle Farben" : colorLabel(catalogColor)}</span> · Größe <span className="text-primary">{s.size}</span>
        </p>
        <div className="-mx-4 mt-6 flex gap-2 overflow-x-auto px-4 pb-2 lg:flex-wrap">
          <Pill active={cat === "alle"} onClick={() => setCat("alle")} className="shrink-0 py-2">Alle Produkte</Pill>
          {cats.map((c) => (
            <Pill key={c.id} active={cat === c.id} onClick={() => setCat(c.id)} className="shrink-0 py-2">{c.label}</Pill>
          ))}
        </div>
        <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">
          {shown.map((p) => {
            const color = resolveColor(p, catalogColor, project);
            const selected = isSelected(project, s, p.id);
            const slot = slotForProduct(project, s, p.id);
            const replaces = slot && s.slots[slot]?.productId !== p.id;
            return (
              <article key={p.id} className={cn("group flex flex-col overflow-hidden rounded-lg border bg-card transition", selected ? "border-primary" : "border-border hover:shadow-soft")}>
                <div className="relative">
                  <CatalogThumb product={p} color={color} />
                  {selected && <span className="absolute left-2 top-2 rounded-full bg-primary px-2 py-0.5 text-[10px] uppercase tracking-wider text-primary-foreground">In deinem Projekt</span>}
                </div>
                <div className="flex flex-1 flex-col p-3 sm:p-4">
                  <p className="eyebrow">{CATEGORIES.find((c) => c.id === p.category)?.label}</p>
                  <h3 className="mt-1 font-sans text-sm font-normal leading-snug">{p.name}</h3>
                  <p className="mt-1 text-xs text-muted-foreground">{color ? colorLabel(color) : "Universell"} · pro {p.unit}</p>
                  <div className="mt-2 flex items-center justify-between">
                    <span className="font-medium">{formatPrice(p.price)}</span>
                    <StockBadge stock={p.stock} />
                  </div>
                  <Button
                    variant={selected ? "secondary" : "outline"}
                    size="sm"
                    disabled={selected || p.stock === "out"}
                    className="mt-3 h-auto min-h-9 whitespace-normal rounded-full py-1.5 text-xs"
                    onClick={() => {
                      setS(addFromCatalog(project, s, p.id));
                      toast(replaces ? "Material ausgetauscht" : "Zu deinem Projekt hinzugefügt", { description: p.name });
                    }}
                  >
                    {selected ? "Ausgewählt" : p.stock === "out" ? "Nicht verfügbar" : replaces ? "Als Alternative auswählen" : "Zu meinem Projekt hinzufügen"}
                  </Button>
                </div>
              </article>
            );
          })}
        </div>
      </section>
      )}

      {/* D0 — Above the accessories: keep customizing or finish */}
      <div className="mx-auto mt-20 max-w-5xl px-4 lg:px-8">
        <div className="grid gap-3 sm:grid-cols-2">
          <Button variant="secondary" size="lg" className="h-14 rounded-full text-base" onClick={() => { setCatalogOpen(true); setTimeout(() => document.getElementById("materialkatalog")?.scrollIntoView({ behavior: "smooth", block: "start" }), 60); }}>Set weiter individualisieren und Materialien anpassen</Button>
          <Button size="lg" className="h-14 rounded-full text-base" onClick={addToCart}><ShoppingBag className="size-5" /> Fertig! Auswahl so in den Warenkorb legen</Button>
        </div>
      </div>

      {/* E — Accessories (at the very bottom, above the summary) */}
      <section className="mx-auto mt-12 max-w-5xl px-4 lg:px-8">
        <h2 className="text-4xl sm:text-5xl">Hast du auch an alles gedacht? 🧵</h2>
        <p className="mt-3 text-muted-foreground">Bevor du loslegst, schau kurz nach, ob du das passende Nähgarn und die richtigen Nähmaschinennadeln schon zu Hause hast.</p>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          <div className={cn("rounded-lg border bg-card p-5", s.thread.checked ? "border-primary" : "border-border")}>
            <div className="flex gap-4">
              <ProductThumb product={getProduct(THREAD_ID)} color={threadColor} className="size-20 shrink-0 rounded-md" />
              <div>
                <p className="font-display text-xl">Passendes Nähgarn – 200 m</p>
                <p className="text-lg">{formatPrice(getProduct(THREAD_ID).price)}</p>
                <p className="text-xs text-muted-foreground">Vorschlag passend zu deinem Projekt: {colorLabel(projectColor)}</p>
              </div>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {COLORS.map((c) => (
                <button key={c.id} aria-label={c.label} aria-pressed={threadColor === c.id} onClick={() => setS({ ...s, thread: { ...s.thread, color: c.id } })} className={cn("rounded-full p-0.5", threadColor === c.id ? "ring-2 ring-primary" : "ring-1 ring-border")}>
                  <Swatch color={c.id} className="size-7" />
                </button>
              ))}
            </div>
            <label className="mt-4 flex cursor-pointer items-center gap-3 text-sm">
              <Checkbox className="size-6 rounded-md" checked={s.thread.checked} onCheckedChange={(c) => setS({ ...s, thread: { ...s.thread, checked: !!c } })} />
              Nähgarn hinzufügen <span className="text-muted-foreground">({colorLabel(threadColor)})</span>
            </label>
          </div>
          <div className={cn("rounded-lg border bg-card p-5", s.needles ? "border-primary" : "border-border")}>
            <div className="flex gap-4">
              <ProductThumb product={getProduct(NEEDLES_ID)} className="size-20 shrink-0 rounded-md" />
              <div>
                <p className="font-display text-xl">Super-Stretch-Nähmaschinennadeln</p>
                <p className="text-lg">{formatPrice(getProduct(NEEDLES_ID).price)}</p>
                <p className="text-xs text-muted-foreground">Für elastische Stoffe – keine Fehlstiche.</p>
              </div>
            </div>
            <label className="mt-6 flex cursor-pointer items-center gap-3 text-sm">
              <Checkbox className="size-6 rounded-md" checked={s.needles} onCheckedChange={(c) => setS({ ...s, needles: !!c })} />
              Nähmaschinennadeln hinzufügen
            </label>
          </div>
        </div>
      </section>

      {/* F — Summary */}
      <section className="mx-auto mt-20 max-w-5xl px-4 lg:px-8">
        <div className="overflow-hidden rounded-xl bg-ink text-ink-foreground">
          <div className="grid gap-8 p-8 sm:p-12 md:grid-cols-[1fr_auto] md:items-end">
            <div>
              <h2 className="text-4xl sm:text-5xl">Dein Projekt ist bereit! ❤️</h2>
              <dl className="mt-6 grid grid-cols-2 gap-x-8 gap-y-3 text-sm sm:grid-cols-3">
                <div><dt className="opacity-60">Schnittmuster</dt><dd>{(project.patternParts ? project.patternParts.map((p) => getProduct(p.patternProductId).name).join(" · ") : project.name)}{s.slots["pattern"]?.checked ? "" : " (nicht gewählt)"}</dd></div>
                <div><dt className="opacity-60">Größe</dt><dd>{sizeSummary(project, s)}</dd></div>
                <div><dt className="opacity-60">Farbe</dt><dd>{s.color === "alle" ? `${colorLabel(project.defaultColor)} (Vorschlag)` : colorLabel(s.color)}</dd></div>
                <div><dt className="opacity-60">Materialien</dt><dd>{materialLines.length} Artikel</dd></div>
                {project.courseProductId && <div><dt className="opacity-60">Nähkurs</dt><dd>{s.course && s.slots["pattern"]?.checked ? "inklusive (0 €)" : "Nicht gewählt"}</dd></div>}
                <div className="col-span-2"><dt className="opacity-60">Zubehör</dt><dd>{[s.thread.checked && `Nähgarn ${colorLabel(threadColor)}`, s.needles && "Stretch-Nadeln"].filter(Boolean).join(", ") || "–"}</dd></div>
              </dl>
            </div>
            <div className="md:text-right">
              <p className="text-sm opacity-60">Gesamtpreis</p>
              <p className="font-display text-5xl">{formatPrice(total)}</p>
            </div>
          </div>
          <div className="border-t border-ink-foreground/15 p-6 sm:px-12">
            <Button size="lg" variant="secondary" className="h-14 w-full rounded-full text-base" onClick={addToCart}>
              <ShoppingBag className="size-5" /> Meine Auswahl in den Warenkorb legen
            </Button>
          </div>
        </div>
      </section>

      {/* Mobile sticky bar */}
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-border bg-background/95 p-3 backdrop-blur lg:hidden">
        <div className="flex items-center gap-3">
          <div className="flex-1">
            <p className="text-xs text-muted-foreground">{lines.length} Artikel</p>
            <p className="font-display text-2xl leading-none">{formatPrice(total)}</p>
          </div>
          <Button className="h-12 rounded-full px-6" onClick={addToCart}><ShoppingBag className="size-4" /> In den Warenkorb</Button>
        </div>
      </div>

      {/* Swap sheet */}
      <Sheet open={!!swapSlot} onOpenChange={(o) => !o && setSwapSlot(null)}>
        <SheetContent className="w-full overflow-y-auto sm:max-w-md">
          {swapSlot && (
            <>
              <SheetHeader>
                <SheetTitle className="font-display text-2xl">{bom.find((l) => l.slot === swapSlot)?.label} austauschen</SheetTitle>
                <p className="text-sm text-muted-foreground">Passende Alternativen für {project.title}</p>
              </SheetHeader>
              <div className="space-y-3 px-4 pb-6">
                {alternativesFor(project, s, swapSlot).map((p) => {
                  const current = s.slots[swapSlot]?.productId === p.id;
                  const color = resolveColor(p, s.color, project);
                  const qty = bom.find((l) => l.slot === swapSlot)?.qtyBySize[s.size] ?? 1;
                  return (
                    <button
                      key={p.id}
                      disabled={p.stock === "out"}
                      onClick={() => { setS(replaceSlot(s, swapSlot, p.id)); setSwapSlot(null); }}
                      className={cn("flex w-full items-center gap-3 rounded-lg border p-3 text-left transition disabled:opacity-50", current ? "border-primary bg-rose-soft" : "border-border hover:border-primary")}
                    >
                      <ProductThumb product={p} color={color} className="size-16 shrink-0 rounded-md" />
                      <div className="flex-1">
                        <p className="text-sm">{p.name}</p>
                        <p className="text-xs text-muted-foreground">{color ? colorLabel(color) : "Universell"} · {formatPrice(p.price)} / {p.unit}</p>
                        <StockBadge stock={p.stock} />
                      </div>
                      <div className="text-right text-sm">
                        <p className="font-medium">{formatPrice(p.price * qty)}</p>
                        {current && <p className="text-xs text-primary">Aktuell</p>}
                      </div>
                    </button>
                  );
                })}
              </div>
            </>
          )}
        </SheetContent>
      </Sheet>
    </div>
  );
}
