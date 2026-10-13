import { createFileRoute, notFound } from "@tanstack/react-router";
import { getProject } from "@/data/projects";
import { ProjectPage } from "@/components/project/ProjectPage";

export const Route = createFileRoute("/projekte/$slug")({
  loader: ({ params }) => {
    const project = getProject(params.slug);
    if (!project) throw notFound();
    return { slug: project.slug, title: project.title, tagline: project.tagline };
  },
  head: ({ loaderData }) => {
    if (!loaderData) return { meta: [{ title: "Projekt nicht gefunden – Deine Dessous" }, { name: "robots", content: "noindex" }] };
    const title = `${loaderData.title} nähen – Schnittmuster & Materialien | Deine Dessous`;
    return {
      meta: [
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
        { title },
        { name: "description", content: loaderData.tagline },
        { property: "og:title", content: title },
        { property: "og:description", content: loaderData.tagline },
      ],
    };
  },
  notFoundComponent: ProjectNotFound,
  component: ProjectRoute,
});

function ProjectRoute() {
  const { slug } = Route.useLoaderData();
  const project = getProject(slug);
  if (!project) return <ProjectNotFound />;
  return <ProjectPage key={project.slug} project={project} />;
}

function ProjectNotFound() {
  return <div className="mx-auto max-w-xl px-4 py-24 text-center"><h1 className="text-4xl">Dieses Projekt gibt es nicht.</h1></div>;
}
