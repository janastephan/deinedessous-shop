import type { Project } from "@/data/types";

export function filterCategoryProjects(projects: Project[], type: string, size?: number, difficulty?: number) {
  return projects.filter((project) => project.type === type
    && (size === undefined || project.sizeGroups.includes(size))
    && (difficulty === undefined || project.difficulty === difficulty));
}