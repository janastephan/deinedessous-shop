import { PROJECTS } from "@/data/projects";
import { MATERIAL_GROUPS } from "@/data/material-groups";
import { WISSEN_MENU, type MenuEntry } from "@/data/wissen";

export const PROJECT_MENU_CATEGORIES = [
  { label: "Sets", cat: "sets", type: "set" },
  { label: "BHs", cat: "bhs", type: "bh" },
  { label: "Höschen", cat: "hoeschen", type: "hoeschen" },
  { label: "Bodys", cat: "body", type: "body" },
  { label: "Bikinis", cat: "bikini", type: "bikini" },
  { label: "Badeanzüge", cat: "badeanzug", type: "badeanzug" },
] as const;

export const NAV: MenuEntry[] = [
  {
    label: "Projektwelt", to: "/projekte", children: [
      { label: "Alle Projekte", to: "/projekte" },
      { label: "Specials", to: "/kategorie/$cat", cat: "specials" },
      ...PROJECT_MENU_CATEGORIES.map((category): MenuEntry => ({
        label: category.label, to: "/kategorie/$cat", cat: category.cat,
        children: PROJECTS.filter((project) => project.type === category.type).map((project) => ({
          label: project.name, to: "/projekte/$slug", slug: project.slug,
        })),
      })),
    ],
  },
  { label: "Materialien", to: "/materialien", children: [
    { label: "Alle Materialien", to: "/materialien" },
    ...MATERIAL_GROUPS.map((group): MenuEntry => ({ label: group.label, to: "/materialien/$group", group: group.slug })),
    { label: "Gutscheine", to: "/gutscheine" },
    { label: "BH-Näh-Abo", to: "/abo" },
  ] },
  { label: "Wissenswelt", to: "/wissenswelt", children: WISSEN_MENU },
  { label: "Community", to: "/community", children: [
    { label: "BRA LETTER", to: "/braletter" },
    { label: "SEW A WEEK", to: "/sew-a-week" },
    { label: "BRA TV", to: "/bra-tv" },
    { label: "Events", to: "/events" },
    { label: "Erfolgsstories", to: "/erfolgsstories" },
  ] },
  { label: "Club", to: "/club", children: [
    { label: "BRA SEWING CLUB", to: "/club" },
    { label: "Mein Club", to: "/mein-club" },
    { label: "Projektkurse", to: "/projektkurse" },
    { label: "Guides", to: "/club" },
  ] },
  { label: "BH-Näh-Abo", to: "/abo" },
];