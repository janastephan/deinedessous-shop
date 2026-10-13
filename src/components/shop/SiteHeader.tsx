import logo from "@/assets/logo.png";
import { MENU_PROJECTS } from "@/data/menu-projects";
import { BhMenu } from "@/components/shop/BhMenu";
import { WissenMenu } from "@/components/shop/WissenMenu";
import naehbox from "@/assets/naehbox.jpg";
import sewWeek from "@/assets/special-sew-a-week.jpg";
import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useMemo, useRef, useState } from "react";
import { ChevronDown, Facebook, Instagram, Youtube, Menu, Search, ShoppingBag, User } from "lucide-react";
import { toast } from "sonner";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Input } from "@/components/ui/input";
import { useCart } from "@/lib/cart";
import { PROJECTS } from "@/data/projects";
import { PRODUCTS } from "@/data/catalog";
import { formatPrice } from "@/lib/configurator";
import { cn } from "@/lib/utils";

type Feature = { title: string; text: string; image: string; imageAlt: string; to: "/sew-a-week" };
type NavItem = { label: string; cat: string; heading?: string; align?: "start" | "center"; feature?: Feature; children?: { label: string; slug?: string; to?: "/adventskalender" | "/sew-a-week"; special?: string }[] };

export const NAV: NavItem[] = [
  { label: "Specials", cat: "specials", heading: "Specials", align: "start", feature: { title: "Sew a Week", text: "Eine Woche ein BH: Dein Körper, Dein Schnitt, Dein BH.", image: sewWeek, imageAlt: "Beispielbild: Schnittmuster, bordeauxfarbene Spitze, Garn und ein fertiges BH-Oberteil auf hellem Leinen", to: "/sew-a-week" }, children: [{ label: "Alle Specials" }, { label: "Sew a Week", to: "/sew-a-week" }, { label: "Adventskalender", to: "/adventskalender" }, { label: "Gold trifft Silber", special: "gold-trifft-silber" }, { label: "Valentinstagsgruß", special: "valentinstagsgruss" }, { label: "Mama & Tochter Zeit", special: "mama-und-tochter" }] },
  { label: "Sets", cat: "sets" },
  { label: "BH", cat: "bhs", children: [{ label: "Alle Projekte" }, { label: "Rose", slug: "bh-rose" }, { label: "Liv", slug: "bh-liv" }, { label: "Penelope", slug: "bh-penelope" }] },
  { label: "Höschen", cat: "hoeschen" },
  { label: "Body", cat: "body" },
  { label: "Bikini", cat: "bikini" },
  { label: "Badeanzug", cat: "badeanzug" },
];

const CHIP = "shrink-0 rounded-full px-2.5 py-1.5 transition xl:px-3.5";

function SearchBox() {
  const [q, setQ] = useState("");
  const results = useMemo(() => {
    const t = q.trim().toLowerCase();
    if (t.length < 2) return { projects: [], products: [] };
    return {
      projects: PROJECTS.filter((p) => p.title.toLowerCase().includes(t)),
      products: PRODUCTS.filter((p) => p.category !== "kurs" && p.name.toLowerCase().includes(t)).slice(0, 6),
    };
  }, [q]);
  return (
    <Popover>
      <PopoverTrigger className="rounded-full p-2 hover:bg-secondary" aria-label="Suche">
        <Search className="size-5" strokeWidth={1.5} />
      </PopoverTrigger>
      <PopoverContent align="end" className="w-80">
        <Input autoFocus placeholder="Spitze, Rose, Bügel …" value={q} onChange={(e) => setQ(e.target.value)} />
        <div className="mt-3 space-y-1 text-sm">
          {results.projects.map((p) => (
            <Link key={p.slug} to="/projekte/$slug" params={{ slug: p.slug }} className="block rounded px-2 py-1.5 hover:bg-secondary">
              <span className="eyebrow mr-2">Projekt</span>{p.title}
            </Link>
          ))}
          {results.products.map((p) => (
            <Link key={p.id} to="/materialien" className="flex justify-between rounded px-2 py-1.5 hover:bg-secondary">
              <span>{p.name}</span><span className="text-muted-foreground">{formatPrice(p.price)}</span>
            </Link>
          ))}
          {q.length >= 2 && !results.projects.length && !results.products.length && (
            <p className="px-2 py-1.5 text-muted-foreground">Nichts gefunden.</p>
          )}
        </div>
      </PopoverContent>
    </Popover>
  );
}

export function SiteHeader() {
  const { count, setOpen } = useCart();
  const [mobile, setMobile] = useState(false);
  const [wissenOpen, setWissenOpen] = useState(false);
  const wissenRef = useRef<HTMLDivElement>(null);
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => {
    setWissenOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!wissenOpen) return;
    const onPointerDown = (e: PointerEvent) => {
      if (wissenRef.current && !wissenRef.current.contains(e.target as Node)) setWissenOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setWissenOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [wissenOpen]);

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur">
      <div className="bg-ink py-1.5 text-xs tracking-wide text-ink-foreground">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-4 gap-y-1 px-4 text-center lg:px-8">
          <span>Starte jetzt in deine persönliche SEW A WEEK und näh deinen BH in einer Woche</span>
          <Link
            to="/sew-a-week"
            className="shrink-0 rounded-full bg-ink-foreground px-3.5 py-1 font-medium text-primary transition hover:bg-ink-foreground/90"
          >
            Jetzt für 0€ anmelden
          </Link>
        </div>
      </div>
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-3 px-4 lg:px-8">
        <Sheet open={mobile} onOpenChange={setMobile}>
          <SheetTrigger className="-ml-2 rounded-full p-2 lg:hidden" aria-label="Menü">
            <Menu className="size-5" strokeWidth={1.5} />
          </SheetTrigger>
          <SheetContent side="left" className="w-80 overflow-y-auto">
            <SheetHeader><SheetTitle className="font-display text-2xl tracking-[0.15em]">DEINE DESSOUS</SheetTitle></SheetHeader>
            <nav className="mt-6 space-y-1 px-4 pb-8" onClick={(e) => (e.target as HTMLElement).closest("a") && setMobile(false)}>
              {NAV.map((n) => (
                <div key={n.cat} className="border-b border-border py-3">
                  <Link to="/kategorie/$cat" params={{ cat: n.cat }} className="text-lg">{n.label}</Link>
                  {MENU_PROJECTS[n.cat] ? <div className="mt-4"><BhMenu cat={n.cat} /></div> : n.children && (
                    <div className="mt-2 flex flex-wrap gap-2">
                      {n.children.filter((c) => c.slug || c.to || c.special).map((c) =>
                        c.slug ? (
                          <Link key={c.slug} to="/projekte/$slug" params={{ slug: c.slug }} className="rounded-full border border-border px-3 py-1 text-sm">{c.label}</Link>
                        ) : c.special ? (
                          <Link key={c.special} to="/specials/$slug" params={{ slug: c.special }} className="rounded-full border border-border px-3 py-1 text-sm">{c.label}</Link>
                        ) : c.to ? (
                          <Link key={c.to} to={c.to} className="rounded-full border border-border px-3 py-1 text-sm">{c.label}</Link>
                        ) : null,
                      )}
                    </div>
                  )}
                </div>
              ))}
              <Link to="/abo" className="block border-b border-border py-3 text-lg">Club</Link>
              <Link to="/community" className="block border-b border-border py-3 text-lg">Community</Link>
              <Link to="/wissenswelt" search={{}} className={cn(CHIP, "mt-6 block bg-ash text-center text-ash-foreground hover:bg-ash/80")}>Wissenswelt</Link>
              <div className="mt-4"><WissenMenu /></div>
              <Link to="/naehbuddy" className={cn(CHIP, "mt-2 block bg-primary text-center text-primary-foreground hover:bg-primary/90")}>Nähbuddy</Link>
              <Link to="/materialien" className="block py-3 text-lg text-primary">Alle Einzelmaterialien →</Link>
            </nav>
          </SheetContent>
        </Sheet>

        <Link to="/" aria-label="Deine Dessous – Startseite" className="shrink-0"><img src={logo} alt="Deine Dessous" className="h-12 w-auto sm:h-14" /></Link>

        <nav className="ml-2 hidden flex-1 items-center gap-1.5 text-sm lg:flex xl:ml-4 xl:gap-3.5">
          {NAV.map((n) =>
            n.children || MENU_PROJECTS[n.cat] ? (
              <div key={n.cat} className={cn("group", !MENU_PROJECTS[n.cat] && "relative")}>
                <Link to="/kategorie/$cat" params={{ cat: n.cat }} className="flex items-center gap-1 py-5 hover:text-primary">
                  {n.label}<ChevronDown className="size-3.5 transition group-hover:rotate-180 group-focus-within:rotate-180" />
                </Link>
                <div className={cn("invisible absolute top-full translate-y-2 opacity-0 transition group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100", MENU_PROJECTS[n.cat] ? "left-4 w-[900px] max-w-[calc(100vw-2rem)]" : cn(n.feature ? "w-[880px] max-w-[calc(100vw-2rem)]" : "w-[680px]", n.align === "start" ? "left-0" : "left-1/2 -translate-x-1/2"))}>
                  {MENU_PROJECTS[n.cat] ? <div className="rounded-lg border border-border bg-popover p-6 shadow-soft"><BhMenu cat={n.cat} /></div> : n.children && (
                  <div className={cn("grid gap-6 rounded-lg border border-border bg-popover p-6 shadow-soft lg:gap-6", n.feature ? "lg:grid-cols-[1fr_230px_230px]" : "lg:grid-cols-[1fr_320px]")}>
                    <div className="space-y-3">
                      <p className="text-sm font-medium">{n.heading ?? "Schnittmuster"}</p>
                      {n.children.map((c) =>
                        c.slug ? (
                          <Link key={c.label} to="/projekte/$slug" params={{ slug: c.slug }} className="block font-display text-xl hover:text-primary">{c.label}</Link>
                        ) : c.special ? (
                          <Link key={c.label} to="/specials/$slug" params={{ slug: c.special }} className="block font-display text-xl hover:text-primary">{c.label}</Link>
                        ) : c.to ? (
                          <Link key={c.label} to={c.to} className="block font-display text-xl hover:text-primary">{c.label}</Link>
                        ) : (
                          <Link key={c.label} to="/kategorie/$cat" params={{ cat: n.cat }} className="block text-sm font-medium hover:text-primary">{c.label}</Link>
                        ),
                      )}
                    </div>
                    {n.feature && (
                      <Link
                        to={n.feature.to}
                        className="flex flex-col rounded-lg bg-primary p-4 text-primary-foreground shadow-soft transition hover:bg-primary/90"
                      >
                        <img
                          src={n.feature.image}
                          alt={n.feature.imageAlt}
                          className="h-28 w-full rounded-md object-cover"
                          loading="lazy"
                          width={1024}
                          height={1024}
                        />
                        <p className="mt-3 font-display text-2xl leading-tight">{n.feature.title}</p>
                        <p className="mt-1 text-sm leading-relaxed opacity-90">{n.feature.text}</p>
                        <span className="mt-3 text-xs font-medium uppercase tracking-[0.15em]">Jetzt für 0€ anmelden →</span>
                      </Link>
                    )}
                    <div className="space-y-2 lg:border-l lg:border-border lg:pl-6">
                      <p className="font-display text-lg">Alles in einem Projekt</p>
                      <img src={naehbox} alt="Offene Nähbox mit Stoffstücken, Schnittmuster, Schere, Garn und Maßband" className="h-28 w-full rounded-md border border-border object-cover" loading="lazy" width={1024} height={768} />
                      <p className="text-sm text-muted-foreground">Projekt wählen, Farbe aussuchen, Lieblingsstoff hinzufügen, los nähen.</p>
                      <Link to="/projekte" className="inline-block text-sm font-medium hover:text-primary">Jetzt dein Projekt wählen</Link>
                    </div>
                  </div>
                  )}
                </div>
              </div>
            ) : (
              <Link key={n.cat} to="/kategorie/$cat" params={{ cat: n.cat }} className="whitespace-nowrap py-5 hover:text-primary">{n.label}</Link>
            ),
          )}
          <span className="h-4 w-px bg-border" />
          <Link to="/abo" className="whitespace-nowrap py-5 hover:text-primary">Club</Link>
          <Link to="/community" className="whitespace-nowrap py-5 hover:text-primary lg:ml-1.5">Community</Link>
          <div className="lg:ml-1.5" ref={wissenRef}>
            <button
              type="button"
              aria-expanded={wissenOpen}
              aria-haspopup="true"
              onClick={() => setWissenOpen((v) => !v)}
              className={cn(CHIP, "inline-flex items-center gap-1 bg-ash text-ash-foreground hover:bg-ash/80")}
            >
              Wissenswelt<ChevronDown className={cn("size-3.5 transition", wissenOpen && "rotate-180")} />
            </button>
            <div className={cn("absolute left-4 right-4 top-full -mt-5 mx-auto max-w-[1000px] pt-5 transition", wissenOpen ? "visible opacity-100" : "invisible opacity-0")}>
              <div className="rounded-lg border border-border bg-popover p-6 shadow-soft"><WissenMenu /></div>
            </div>
          </div>
          <Link to="/naehbuddy" className={cn(CHIP, "bg-primary text-primary-foreground hover:bg-primary/90")}>Nähbuddy</Link>
        </nav>

        <div className="ml-auto flex items-center gap-1">
          <Link to="/materialien" className="mr-2 hidden text-sm text-primary 2xl:inline">Materialien</Link>
          <SearchBox />
          <button className="rounded-full p-2 hover:bg-secondary" aria-label="Kundenkonto" onClick={() => toast("Kundenkonto ist noch nicht angebunden", { description: "Wird später über Shopify Customer Accounts bereitgestellt." })}>
            <User className="size-5" strokeWidth={1.5} />
          </button>
          <button className="relative rounded-full p-2 hover:bg-secondary" aria-label="Warenkorb" onClick={() => setOpen(true)}>
            <ShoppingBag className="size-5" strokeWidth={1.5} />
            {count > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex size-5 items-center justify-center rounded-full bg-primary text-[10px] font-medium text-primary-foreground">{count}</span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}

function NewsletterForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  return (
    <form
      className="mt-4 space-y-2"
      onSubmit={(e) => {
        e.preventDefault();
        const n = name.trim().slice(0, 100);
        const m = email.trim().slice(0, 255);
        if (!n || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(m)) {
          toast.error("Bitte Vorname und gültige E-Mail-Adresse eingeben.");
          return;
        }
        toast.success("Demo: Es wird noch nichts gespeichert oder verschickt.");
        setName("");
        setEmail("");
      }}
    >
      <p className="font-medium text-foreground">Newsletter</p>
      <Input value={name} onChange={(e) => setName(e.target.value)} placeholder="Vorname" aria-label="Vorname" maxLength={100} autoComplete="given-name" />
      <Input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="E-Mail-Adresse" aria-label="E-Mail-Adresse" maxLength={255} autoComplete="email" />
      <button type="submit" className="w-full rounded-full bg-primary px-4 py-2 text-primary-foreground hover:opacity-90">Absenden</button>
    </form>
  );
}

const linkCls = "block hover:text-primary";

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-border bg-secondary/50">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 text-sm text-muted-foreground sm:grid-cols-2 lg:grid-cols-[1.1fr_1fr_1fr_1fr] lg:px-8">
        <div>
          <img src={logo} alt="Deine Dessous" className="h-auto w-3/4" />
          <p className="mt-2">Du kannst BH nähen. Wir zeigen dir, wie.</p>
        </div>
        <nav className="space-y-5" aria-label="Quicklinks">
          <div className="space-y-1">
            <Link to="/abo" className={linkCls}>BRA Sewing Club</Link>
            <Link to="/sew-a-week" className={linkCls}>SEW A WEEK</Link>
          </div>
          <div className="space-y-1">
            <Link to="/projekte" className={linkCls}>Alle Projekte</Link>
            <Link to="/wissenswelt" className={linkCls}>Alle Wissenswelt Inhalte</Link>
            <Link to="/projektkurse" className={linkCls}>Alle Projektkurse</Link>
          </div>
          <div className="space-y-1">
            <Link to="/mass-nehmen" className={linkCls}>So misst du dich aus</Link>
            <Link to="/buegel" className={linkCls}>Unsere Bügel &amp; Passbügelsets</Link>
          </div>
        </nav>
        <nav className="space-y-5" aria-label="Unternehmen und Rechtliches">
          <div className="space-y-1">
            <Link to="/ueber-uns" className={linkCls}>Über uns</Link>
            <Link to="/jobs" className={linkCls}>Jobs</Link>
          </div>
          <div className="space-y-1">
            <Link to="/versand" className={linkCls}>Versand</Link>
            <Link to="/versand" hash="versandkosten" className={linkCls}>Versandkosten</Link>
          </div>
          <div className="space-y-1">
            <Link to="/impressum" className={linkCls}>Impressum</Link>
            <Link to="/datenschutz" className={linkCls}>Datenschutz</Link>
            <Link to="/agb" className={linkCls}>AGB</Link>
          </div>
          <div className="space-y-1">
            <Link to="/widerruf" className={linkCls}>Widerrufsbelehrung</Link>
            <Link to="/abbestellen" className={linkCls}>Abbestellen</Link>
          </div>
        </nav>
        <div>
          <div className="flex gap-4 text-foreground">
            {[
              { Icon: Instagram, label: "Instagram" },
              { Icon: Facebook, label: "Facebook" },
              { Icon: Youtube, label: "YouTube" },
            ].map(({ Icon, label }) => (
              <a key={label} href="#" onClick={(e) => e.preventDefault()} aria-label={`${label} (Link folgt)`} className="hover:text-primary">
                <Icon className="h-6 w-6" />
              </a>
            ))}
          </div>
          <NewsletterForm />
        </div>
      </div>
      <p className="mx-auto max-w-7xl px-4 pb-8 text-xs text-muted-foreground lg:px-8">
        Prototyp: Preise, Mengen und Bestände sind Demo-Daten. Shop (Shopify) und Warenwirtschaft (Pickware) sind noch nicht angebunden – es werden keine Bestellungen ausgelöst.
      </p>
    </footer>
  );
}
