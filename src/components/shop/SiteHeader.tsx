import logo from "@/assets/logo.png";
import { Link, useRouterState } from "@tanstack/react-router";
import { ChevronDown, Instagram, Mail, Menu, Search, ShoppingBag, User } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { toast } from "sonner";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Input } from "@/components/ui/input";
import { useCart } from "@/lib/cart";
import { PROJECTS } from "@/data/projects";
import { PRODUCTS } from "@/data/catalog";
import { MATERIAL_GROUPS } from "@/data/material-groups";
import { formatPrice } from "@/lib/configurator";
import { cn } from "@/lib/utils";

/**
 * Hauptnavigation (Sprint: Navigation, Startseite & Einstieg):
 * Projektwelt | Materialien | Wissenswelt | Community | Club.
 * Rechts: Suche, Konto, Warenkorb, SEW-A-WEEK-Button, BRA LETTER als Textlink.
 */

type NavChild = { label: string; to: string; params?: { slug: string } };
type NavItem = { label: string; to?: string; children?: NavChild[] };

const PROJECT_CHILDREN: NavChild[] = [
  { label: "Alle Projekte", to: "/projekte" },
  ...[...PROJECTS]
    .sort((a, b) => a.difficulty - b.difficulty)
    .map((p) => ({ label: p.title, to: "/projekte/$slug", params: { slug: p.slug } })),
];

const MATERIAL_CHILDREN: NavChild[] = [
  ...MATERIAL_GROUPS.map((g) => ({ label: g.label, to: `/materialien/${g.slug}` })),
  { label: "Alle Einzelmaterialien", to: "/materialien" },
];

const WISSEN_CHILDREN: NavChild[] = [
  { label: "Alle Inhalte", to: "/wissenswelt" },
  { label: "Projektkurse", to: "/projektkurse" },
  { label: "So misst du dich aus", to: "/mass-nehmen" },
];

export const NAV: NavItem[] = [
  { label: "Projektwelt", children: PROJECT_CHILDREN },
  { label: "Materialien", children: MATERIAL_CHILDREN },
  { label: "Wissenswelt", children: WISSEN_CHILDREN },
  { label: "Community", to: "/community" },
  { label: "Club", to: "/abo" },
];

const SEW_A_WEEK_CTA = "Kostenlos auf die Warteliste";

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

function DesktopNav() {
  return (
    <nav className="ml-2 hidden flex-1 items-center gap-1.5 text-sm lg:flex xl:ml-4 xl:gap-3.5">
      {NAV.map((n) =>
        n.children ? (
          <div key={n.label} className="group relative">
            <Link
              to={n.label === "Projektwelt" ? "/projekte" : n.label === "Materialien" ? "/materialien" : "/wissenswelt"}
              className="flex items-center gap-1 py-5 hover:text-primary"
            >
              {n.label}<ChevronDown className="size-3.5 transition group-hover:rotate-180 group-focus-within:rotate-180" />
            </Link>
            <div className="invisible absolute left-0 top-full z-30 w-72 translate-y-2 rounded-lg border border-border bg-popover p-4 opacity-0 shadow-soft transition group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
              {n.children.map((c) => (
                <Link
                  key={c.label}
                  to={c.to as never}
                  params={c.params as never}
                  className="block rounded px-2 py-1.5 hover:bg-secondary hover:text-primary"
                >
                  {c.label}
                </Link>
              ))}
            </div>
          </div>
        ) : (
          <Link key={n.label} to={n.to!} className="whitespace-nowrap py-5 hover:text-primary">{n.label}</Link>
        ),
      )}
    </nav>
  );
}

function MobileNavItem({ item, onClose }: { item: NavItem; onClose: () => void }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-border py-3">
      <button type="button" onClick={() => setOpen((v) => !v)} aria-expanded={open} className="flex w-full items-center justify-between text-lg">
        {item.label}
        <ChevronDown className={cn("size-4 transition", open && "rotate-180")} strokeWidth={1.5} />
      </button>
      {open && item.children && (
        <div className="mt-2 space-y-1 border-l border-border pl-4">
          {item.children.map((c) => (
            <Link key={c.label} to={c.to as never} params={c.params as never} onClick={onClose} className="block py-1 text-sm hover:text-primary">
              {c.label}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

export function SiteHeader() {
  const { count, setOpen } = useCart();
  const [mobile, setMobile] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => {
    setMobile(false);
  }, [pathname]);

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur">
      {/* Topbar – auf allen Endgeräten sichtbar */}
      <div className="bg-ink py-1.5 text-xs tracking-wide text-ink-foreground">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-4 gap-y-1 px-4 text-center lg:px-8">
          <span>Kostenlos dabei sein: In der SEW A WEEK nähen wir gemeinsam deinen ersten BH</span>
          <Link
            to="/sew-a-week"
            className="shrink-0 rounded-full bg-ink-foreground px-3.5 py-1 font-medium text-primary transition hover:bg-ink-foreground/90"
          >
            Jetzt auf die Warteliste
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
            <nav className="mt-6 space-y-1 px-4 pb-8">
              {NAV.map((n) => <MobileNavItem key={n.label} item={n} onClose={() => setMobile(false)} />)}
              <Link to="/naehbuddy" onClick={() => setMobile(false)} className="block border-b border-border py-3 text-lg">Nähbuddy</Link>
              <Link to="/sew-a-week" onClick={() => setMobile(false)} className="mt-4 block rounded-full bg-primary py-3 text-center text-primary-foreground">
                SEW A WEEK · {SEW_A_WEEK_CTA}
              </Link>
            </nav>
          </SheetContent>
        </Sheet>

        <Link to="/" aria-label="Deine Dessous – Startseite" className="shrink-0"><img src={logo} alt="Deine Dessous" className="h-12 w-auto sm:h-14" /></Link>

        <DesktopNav />

        <div className="ml-auto flex items-center gap-1">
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
          <Link
            to="/sew-a-week"
            className="ml-1 hidden shrink-0 rounded-full bg-primary px-5 py-2.5 text-sm font-medium tracking-wide text-primary-foreground transition hover:bg-primary/90 sm:inline-block"
          >
            SEW A WEEK
          </Link>
          <span className="group/tip relative hidden lg:inline-block">
            <Link
              to="/"
              hash="bra-letter"
              aria-label="BRA LETTER – Nähtipps per Mail"
              className="ml-1 inline-flex items-center gap-1.5 whitespace-nowrap px-2 py-2 text-xs text-muted-foreground transition hover:text-primary"
            >
              <Mail className="size-4" strokeWidth={1.5} /> BRA LETTER
            </Link>
            <span className="pointer-events-none absolute right-0 top-full z-30 mt-1 hidden w-40 rounded-md border border-border bg-popover px-3 py-2 text-center text-xs shadow-soft group-hover/tip:block">
              Nähtipps per Mail
            </span>
          </span>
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
      id="bra-letter"
      className="mt-4 scroll-mt-28 space-y-2"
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
      <p className="font-display text-xl tracking-wide text-foreground">BRA LETTER</p>
      <p className="text-sm text-muted-foreground">Nähtipps &amp; Passformwissen per Mail</p>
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
            <Link to="/materialien" className={linkCls}>Alle Materialien</Link>
            <Link to="/naehbuddy" className={linkCls}>Nähbuddy</Link>
          </div>
          <div className="space-y-1">
            <Link to="/wissenswelt" className={linkCls}>Alle Wissenswelt Inhalte</Link>
            <Link to="/projektkurse" className={linkCls}>Alle Projektkurse</Link>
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
          {/* Einziger Social-Kanal, bis weitere Links vorliegen (Sprint: Technik & SEO). */}
          <div className="flex gap-4 text-foreground">
            <a
              href="https://instagram.com/janastephan.de"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram von Jana Stephan"
              className="hover:text-primary"
            >
              <Instagram className="h-6 w-6" />
            </a>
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
