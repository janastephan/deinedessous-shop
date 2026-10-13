/** Projects shown in the mega menu per category. `slug` = existing project page; without slug the entry links to the category page (pattern not created yet). */
export type MenuProject = { name: string; slug?: string };

export const MENU_PROJECTS: Record<string, { label: string; firstLevel: string; guides?: string[]; projects: MenuProject[] }> = {
  bhs: { label: "BH", firstLevel: "Erstes BH Projekt", projects: [{ name: "Rose", slug: "bh-rose" }, { name: "Liv", slug: "bh-liv" }, { name: "Penelope", slug: "bh-penelope" }] },
  hoeschen: { label: "Höschen", firstLevel: "Erstes Höschen Projekt", projects: [{ name: "Franziska", slug: "hoeschen-franziska" }, { name: "Hannah", slug: "hoeschen-hannah" }] },
  body: { label: "Body", firstLevel: "Erstes Body Projekt", projects: [{ name: "Cleo", slug: "body-cleo" }, { name: "Wibke", slug: "body-wibke" }] },
  bikini: { label: "Bikini", firstLevel: "Erstes Bikini Projekt", projects: [{ name: "Hannah + Liv", slug: "bikini-hannah-liv" }, { name: "Rose + Franziska", slug: "bikini-rose-franziska" }, { name: "Rosalie & Samantha", slug: "bikini-rosalie-samantha" }] },
  badeanzug: { label: "Badeanzug", firstLevel: "Erstes Badeanzug Projekt", projects: [{ name: "Eugenie", slug: "badeanzug-eugenie" }, { name: "Michaela", slug: "badeanzug-michaela" }, { name: "Kora", slug: "badeanzug-kora" }] },
  sets: { label: "Sets", firstLevel: "Erstes Set Projekt", guides: ["BH", "Höschen"], projects: [{ name: "Hannah + Liv", slug: "set-hannah-liv" }, { name: "Sandra + Samantha", slug: "set-sandra-samantha" }, { name: "Lydia + Leonie", slug: "set-lydia-leonie" }] },
};
