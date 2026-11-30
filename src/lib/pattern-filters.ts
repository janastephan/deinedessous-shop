import type { Product, Project } from "@/data/types";
import { PROJECT_CUP_TYPES } from "@/data/project-classifications";

export const PATTERN_PROJECT_TYPES = [
  { value: "set", label: "Set" }, { value: "bh", label: "BH" },
  { value: "hoeschen", label: "Höschen" }, { value: "body", label: "Body" },
  { value: "bikini", label: "Bikini" }, { value: "badeanzug", label: "Badeanzug" },
] as const;
export const PATTERN_LEVELS = PROJECT_CUP_TYPES;

export function filterPatterns(products: Product[], projects: Project[], type?: string, difficulty?: string) {
  const validType = PATTERN_PROJECT_TYPES.some((option) => option.value === type) ? type : undefined;
  const validLevel = PATTERN_LEVELS.some((option) => option.value === difficulty) ? Number(difficulty) : undefined;
  const matchingProjects = projects.filter((project) => (!validType || project.type === validType)
    && (!validLevel || project.cupType === validLevel));
  const patternIds = new Set(matchingProjects.flatMap((project) => [project.patternProductId,
    ...(project.patternParts?.map((part) => part.patternProductId) ?? [])]));
  return products.filter((product) => product.category === "schnittmuster"
    && ((!validType && !validLevel) || patternIds.has(product.id)));
}

/** Courses and patterns share the project's explicit cup classification. */
export function filterCourseProjects(projects: Project[], type?: string, level?: number) {
  const validType = PATTERN_PROJECT_TYPES.some((option) => option.value === type) ? type : undefined;
  const validLevel = PATTERN_LEVELS.some((option) => Number(option.value) === level) ? level : undefined;
  return projects.filter((project) => (!validType || project.type === validType)
    && (!validLevel || project.cupType === validLevel));
}