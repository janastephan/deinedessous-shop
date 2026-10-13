import type { ColorId } from "./types";

const files = import.meta.glob("/src/assets/*.jpg", { eager: true, import: "default" }) as Record<string, string>;
const COLOR_IDS: ColorId[] = ["schwarz","weiss","creme","gelb","rot","bordeaux","blau","hellblau","gruen","hellgruen","lila","braun"] as ColorId[];

const byName = new Map<string, string>();
const byUrl = new Map<string, string>();
for (const [path, url] of Object.entries(files)) {
  const name = path.split("/").pop()!.replace(".jpg", "");
  byName.set(name, url);
  byUrl.set(url, name);
}

/** Colour variants of a hero photo, found by the naming scheme `<base>-<colour>.jpg`. */
export function heroColorsFor(heroUrl: string | undefined): Partial<Record<ColorId, string>> | undefined {
  const base = heroUrl ? byUrl.get(heroUrl) : undefined;
  if (!base) return undefined;
  const map: Partial<Record<ColorId, string>> = {};
  for (const c of COLOR_IDS) {
    const u = byName.get(`${base}-${c}`);
    if (u) map[c] = u;
  }
  return Object.keys(map).length ? map : undefined;
}
