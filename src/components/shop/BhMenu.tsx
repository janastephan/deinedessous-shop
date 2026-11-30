import { Link } from "@tanstack/react-router";
import { MENU_PROJECTS } from "@/data/menu-projects";
import { GUIDE_BY_LABEL, GUIDES } from "@/data/guides";
import { PROJECT_CUP_TYPES } from "@/data/project-classifications";
import guideImage from "@/assets/rose-sewing.jpg";

export function BhMenu({ cat = "bhs" }: { cat?: string }) {
  const menu = MENU_PROJECTS[cat] ?? MENU_PROJECTS["bhs"];
  if (!menu) return null;
  const mainGuide = GUIDE_BY_LABEL[menu.guides?.[0] ?? menu.label] ?? GUIDES[0];
  if (!mainGuide) return null;
  return (
    <div className="grid gap-6 lg:grid-cols-4 lg:gap-6">
      <div className="space-y-3">
        <Link to="/kategorie/$cat" params={{ cat }} search={{}} className="block text-sm font-medium hover:text-primary">Alle Projekte</Link>
        {menu.projects.map((project) => project.slug ? (
          <Link key={project.name} to="/projekte/$slug" params={{ slug: project.slug }} className="block font-display text-xl hover:text-primary">{project.name}</Link>
        ) : (
          <Link key={project.name} to="/kategorie/$cat" params={{ cat }} search={{}} className="block font-display text-xl hover:text-primary">{project.name}</Link>
        ))}
      </div>

      <div className="space-y-3 lg:border-l lg:border-border lg:pl-6">
        <p className="text-sm font-medium">Projekte nach Größe</p>
        <Link to="/mass-nehmen" className="block text-sm font-medium text-primary underline-offset-4 hover:underline">
          So findest du deine Größe
        </Link>
        {[1, 2, 3, 4, 5].map((size) => (
          <Link key={size} to="/kategorie/$cat" params={{ cat }} search={{ size }} className="block text-sm text-muted-foreground hover:text-primary">Größengruppe {size}</Link>
        ))}
      </div>

      <div className="space-y-3 lg:border-l lg:border-border lg:pl-6">
        <p className="text-sm font-medium">Nach Cup-Teilung</p>
        {PROJECT_CUP_TYPES.map(({ value, label }) => (
          <Link key={label} to="/kategorie/$cat" params={{ cat }} search={{ difficulty: Number(value) }} className="block text-sm text-muted-foreground hover:text-primary">{label}</Link>
        ))}
      </div>

      <div className="space-y-2 lg:border-l lg:border-border lg:pl-6">
        <Link to="/naeh-guide/$slug" params={{ slug: mainGuide.slug }} className="block overflow-hidden rounded-md border border-border">
          <img src={guideImage} alt={`Näharbeit an einem ${menu.label}`} className="h-28 w-full object-cover" />
        </Link>
        {(menu.guides ?? [menu.label]).map((label) => {
          const guide = GUIDE_BY_LABEL[label] ?? mainGuide;
          return (
            <Link key={label} to="/naeh-guide/$slug" params={{ slug: guide.slug }} className="block text-sm font-medium hover:text-primary">
              Zum Guide: So nähst du {label}
            </Link>
          );
        })}
      </div>
    </div>
  );
}
