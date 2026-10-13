import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";

// Match routes without running loaders or rendering: loaders may need a server or
// network the test run lacks, and jsdom never loads the stylesheets React waits on.
describe("App routing", () => {
  it("matches a page for / instead of falling back to not found", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    const matches = router.matchRoutes("/");

    expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
  });

  it("serves the pages linked from the header strip and menu", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    for (const path of ["/sew-a-week", "/abo", "/community", "/adventskalender", "/mass-nehmen"]) {
      const matches = router.matchRoutes(path);
      expect(matches.at(-1)?.routeId).toBe(path);
    }

    // The guide overview is an index route, so its route id carries a trailing slash.
    expect(router.matchRoutes("/naeh-guide").at(-1)?.routeId).toBe("/naeh-guide/");

    // The three specials share one dynamic page, so every slug resolves to that route.
    for (const path of ["/specials/gold-trifft-silber", "/specials/valentinstagsgruss", "/specials/mama-und-tochter"]) {
      expect(router.matchRoutes(path).at(-1)?.routeId).toBe("/specials/$slug");
    }

    // Every sewing guide lives on its own page under the same dynamic route.
    for (const slug of ["bh", "hoeschen", "body", "bikini", "badeanzug", "set"]) {
      expect(router.matchRoutes(`/naeh-guide/${slug}`).at(-1)?.routeId).toBe("/naeh-guide/$slug");
    }

    // The new material category pages all share one dynamic route.
    for (const group of ["schnittmuster", "spitze-stoffe", "gummis-baender", "verschluesse", "buegel-passbuegelsets", "werkzeug-zubehoer"]) {
      expect(router.matchRoutes(`/materialien/${group}`).at(-1)?.routeId).toBe("/materialien/$group");
    }
  });
});
