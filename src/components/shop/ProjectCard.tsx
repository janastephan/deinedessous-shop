import { Link } from "@tanstack/react-router";
import type { Project } from "@/data/types";
import { cupTypeLabel } from "@/data/project-classifications";

const LABEL: Record<Project["type"], string> = {
  bh: "BH",
  hoeschen: "Höschen",
  body: "Body",
  bikini: "Bikini",
  badeanzug: "Badeanzug",
  korsage: "Korsage",
  set: "Set",
};

export function ProjectCard({ project }: { project: Project }) {
  return (
    <Link to="/projekte/$slug" params={{ slug: project.slug }} className="group block">
      <div className="relative overflow-hidden rounded-lg">
        <img src={project.images[0]} alt={project.title} loading="lazy" className="aspect-[4/5] w-full object-cover transition duration-700 group-hover:scale-105" />
        <span className="absolute left-2 right-2 top-2 w-fit max-w-[calc(100%-1rem)] rounded-full border border-border bg-background/90 px-2.5 py-1 text-[11px] font-medium text-foreground">
          {cupTypeLabel(project.cupType)}
        </span>
      </div>
      <p className="eyebrow mt-4">{LABEL[project.type]}</p>
      <h3 className="mt-1 text-3xl">{project.title}</h3>
      <p className="mt-1 text-sm text-muted-foreground">{project.tagline}</p>
    </Link>
  );
}
