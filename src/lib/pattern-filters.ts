import type { Product, Project } from "@/data/types";

export const PATTERN_PROJECT_TYPES = [
  { value: "set", label: "Set" }, { value: "bh", label: "BH" },
  { value: "hoeschen", label: "Höschen" }, { value: "body", label: "Body" },
  { value: "bikini", label: "Bikini" }, { value: "badeanzug", label: "Badeanzug" },
] as const;
export const PATTERN_LEVELS = [
  { value: "1", label: "Erstes Projekt" }, { value: "2", label: "Anfänger" },
  { value: "3", label: "Fortgeschritten" }, { value: "4", label: "Profi" },
] as const;

export function filterPatterns(products: Product[], projects: Project[], type?: string, difficulty?: string) {
  const validType = PATTERN_PROJECT_TYPES.some((option) => option.value === type) ? type : undefined;
  const validLevel = PATTERN_LEVELS.some((option) => option.value === difficulty) ? Number(difficulty) : undefined;
  const matchingProjects = projects.filter((project) => (!validType || project.type === validType)
    && (!validLevel || project.difficulty === validLevel));
  const patternIds = new Set(matchingProjects.flatMap((project) => [project.patternProductId,
    ...(project.patternParts?.map((part) => part.patternProductId) ?? [])]));
  return products.filter((product) => product.category === "schnittmuster"
    && ((!validType && !validLevel) || patternIds.has(product.id)));
}