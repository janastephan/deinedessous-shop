import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { type ReactNode } from "react";
import { PROJECTS } from "@/data/projects";
import { PROJECT_CUP_TYPES } from "@/data/project-classifications";
import { Button } from "@/components/ui/button";
import { ProjectCard } from "@/components/shop/ProjectCard";
import { SpecialButtons } from "@/components/shop/SpecialButtons";
import type { Project } from "@/data/types";
import { filterCategoryProjects } from "@/lib/project-filters";
import { cn } from "@/lib/utils";

const LEVELS = PROJECT_CUP_TYPES.map((option) => option.label);
const SIZES = [1, 2, 3, 4, 5];

type Panel = "size" | "difficulty";
type Search = { f?: Panel; size?: number; difficulty?: number };

const CATS: Record<string, { label: string; type: Project["type"] | "specials" }> = {
  specials: { label: "Specials", type: "specials" },
  sets: { label: "Sets", type: "set" },
  bhs: { label: "BH", type: "bh" },
  hoeschen: { label: "Höschen", type: "hoeschen" },
  body: { label: "Body", type: "body" },
  bikini: { label: "Bikini", type: "bikini" },
  badeanzug: { label: "Badeanzug", type: "badeanzug" },
};

export const Route = createFileRoute("/kategorie/$cat")({
  validateSearch: (search: Record<string, unknown>): Search => {
    const size = Number(search["size"]);
    const difficulty = Number(search["difficulty"]);
    const f = search["f"] === "size" || search["f"] === "difficulty" ? search["f"] : undefined;
    return {
      ...(f ? { f } : {}),
      ...(Number.isInteger(size) && size >= 1 && size <= 5 ? { size } : {}),
      ...(Number.isInteger(difficulty) && difficulty >= 1 && difficulty <= 3 ? { difficulty } : {}),
    };
  },
  head: ({ params }) => {
    const label = CATS[params.cat]?.label ?? "Projekte";
    return {
      meta: [
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
        { title: `${label} selbst nähen – Deine Dessous` },
        { name: "description", content: `Schnittmuster und Materialien für ${label}.` },
        { property: "og:title", content: `${label} selbst nähen – Deine Dessous` },
        { property: "og:description", content: `Schnittmuster und Materialien für ${label}.` },
      ],
    };
  },
  component: CategoryPage,
});

function CategoryPage() {
  const { cat } = Route.useParams();
  const { f, size, difficulty } = Route.useSearch();
  const navigate = useNavigate({ from: "/kategorie/$cat" });
  const c = CATS[cat] ?? { label: "Projekte", type: "bh" };
  const levels = LEVELS;
  const hasProjects = PROJECTS.some((p) => p.type === c.type);
  const sizeOpen = f === "size" || size !== undefined;
  const difficultyOpen = f === "difficulty" || difficulty !== undefined;
  const list = filterCategoryProjects(PROJECTS, c.type, size, difficulty);
  const sizeNote =
    size !== undefined ? (list[0] ?? PROJECTS.find((p) => p.type === c.type))?.sizeLabels[size] : undefined;

  const apply = (search: Search) => navigate({ to: "/kategorie/$cat", params: { cat }, search });
  const togglePanel = (panel: Panel) =>
    (panel === "size" ? sizeOpen : difficultyOpen) ? apply({}) : apply({ f: panel });
  const pickSize = (value: number) => apply(value === size ? { f: "size" } : { f: "size", size: value });
  const pickDifficulty = (value: number) =>
    apply(value === difficulty ? { f: "difficulty" } : { f: "difficulty", difficulty: value });

  return (
    <section className="mx-auto max-w-7xl px-4 py-12 lg:px-8">
      <p className="eyebrow">Nähprojekte</p>
      <h1 className="mt-2 text-6xl">{c.label}</h1>

      {hasProjects && (
        <div className="mt-8 space-y-3">
          <div
            className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 lg:flex-wrap"
            role="group"
            aria-label="Projekte filtern"
          >
            <Chip pressed={!size && !difficulty} onClick={() => apply({})}>
              Alle Projekte
            </Chip>
            <Chip pressed={sizeOpen} onClick={() => togglePanel("size")}>
              Nach Größe
            </Chip>
            <Chip pressed={difficultyOpen} onClick={() => togglePanel("difficulty")}>
              Nach Cup-Teilung
            </Chip>
          </div>

          {sizeOpen && (
            <div className="flex flex-wrap gap-2" role="group" aria-label="Nach Größe filtern">
              {SIZES.map((value) => (
                <Chip key={value} small pressed={size === value} onClick={() => pickSize(value)}>
                  Größengruppe {value}
                </Chip>
              ))}
            </div>
          )}

          {difficultyOpen && (
            <div className="flex flex-wrap gap-2" role="group" aria-label="Nach Cup-Teilung filtern">
              {levels.map((label, index) => (
                <Chip key={label} small pressed={difficulty === index + 1} onClick={() => pickDifficulty(index + 1)}>
                  {label}
                </Chip>
              ))}
            </div>
          )}
        </div>
      )}

      {c.type === "specials" ? (
        <SpecialButtons />
      ) : (
        <>
          <p className="mt-6 text-sm text-muted-foreground">
            {list.length} {list.length === 1 ? "Projekt" : "Projekte"}
            {sizeNote && ` · ${sizeNote}`}
            {difficulty !== undefined && ` · ${levels[difficulty - 1] ?? ""}`}
          </p>

          {list.length ? (
            <div className="mt-4 grid grid-cols-2 gap-4 sm:gap-8 lg:grid-cols-4">
              {list.map((p) => <ProjectCard key={p.slug} project={p} />)}
            </div>
          ) : (
            <div className="mt-10 rounded-lg bg-blush p-10 text-center">
              <p className="font-display text-3xl">
                {size || difficulty ? "Noch keine passenden Projekte." : "Schnittmuster folgen bald."}
              </p>
              <p className="mt-2 text-muted-foreground">Bis dahin: Entdecke unsere BHs und Höschen.</p>
              <Link to="/projekte" className="mt-4 inline-block text-primary underline-offset-4 hover:underline">
                Jetzt dein Projekt wählen →
              </Link>
            </div>
          )}
        </>
      )}
    </section>
  );
}

function Chip({
  pressed,
  onClick,
  small,
  children,
}: {
  pressed: boolean;
  onClick: () => void;
  small?: boolean;
  children: ReactNode;
}) {
  return (
    <Button
      variant="outline"
      type="button"
      onClick={onClick}
      aria-pressed={pressed}
      className={cn(
        "shrink-0 rounded-full border transition",
        small ? "px-3 py-1.5 text-xs" : "px-4 py-2 text-sm",
        pressed
          ? "border-primary bg-primary text-primary-foreground"
          : "border-border bg-card text-muted-foreground hover:border-primary/40 hover:text-primary",
      )}
    >
      {children}
    </Button>
  );
}