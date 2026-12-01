<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

## Architecture rules
- All-material catalog filters derive project eligibility from patterns and BOM defaults/alternatives through `catalog-filters`; cup classification and experience intersect on the same project without inventing article ratings.
- Material colour/code filters match both criteria on one article variant through `material-filters`, intersected with explicit closure row data; supplier codes are optional product data, never inferred from swatch colours.
- Material groups live in `material-groups` and feed navigation and group lookup, so menu destinations share one source without invented products.
- Pattern catalog filters use the pure `pattern-filters` helper and project pattern IDs (including both parts) with URL search state, so shared articles stay deduplicated and combined filters match one project.
- Desktop and mobile navigation render one recursive menu tree from `src/data/navigation.ts` and the knowledge-menu definitions in `src/data/wissen.ts`, so category expansion and destinations stay identical across screen sizes.
- BH dropdown, phone navigation and the category filter bar share one URL search contract (`size`, `difficulty`, plus the open panel `f`) applied by the pure `project-filters` helper, so linked and clicked selections stay consistent and shareable.
- Domain data (projects, products, BOMs, compatibility) lives in `src/data/*` as plain typed data; UI never hardcodes materials — so Shopify/Pickware can replace the data source later.
- Configurator logic is pure functions in `src/lib/configurator.ts` (tested in `src/test/configurator.test.ts`); all project pages render the shared `ProjectPage` template.
- Project option definitions are derived from BOM capabilities in `src/data/project-options.ts`; conditional fields use `visibleWhen` so wire sizes appear only with wires, without fabricating catalog articles or prices.
- Project bundles are composed of real single articles only (no bundle SKUs) — needed for per-article picking and shared stock.
- Live materials use Storefront queries in `src/lib/shopify.ts` and a persisted Zustand Shopify cart; the legacy cart facade rejects unmapped project lines so demo prices never enter checkout.
- Shopify material categories, units and project filters require explicit product metadata; fixed metre lengths require length variants or integer unit conversion, never invented prices or inferred article mappings.
- Optional project courses are composed by the pure configurator alongside article selections and require the matching pattern; this keeps project selection and cart eligibility consistent.
- Legal, account and company-info areas (Impressum, Datenschutz, Widerruf, AGB, Abbestellen, Über uns, Jobs) use the shared `src/components/shop/LegalPage.tsx` helpers and mark every company-specific value with `<Todo>` instead of inventing data — so the drafts stay honest until Jana supplies the real figures.
- Wissenswelt articles, categories and menu topics live in `src/data/wissen.ts`; the Wissenswelt menu, blog filter (`?kat=`) and article pages all read from it so titles stay consistent.
- Colour-specific hero images are opt-in per project through the optional `heroByColor` map in `src/data/projects.ts`; `ProjectPage` falls back to `images[0]`, so projects without the map keep one static hero.
- SEW-A-WEEK data lives in `sew-a-week.ts`; null dates stay unconfirmed and `SewWeekWaitlist` is a transient demo with no delivery/storage, keeping event claims honest.
- Jingle-Bra-Adventskalender-Daten (Preis, Farben, 24 Türchen, FAQ, Shopify-IDs als `null`) liegen in `src/data/jingle-bra.ts`; Überraschungstürchen zeigen auf der Seite nur `teaser` über `publicDoorContent` — damit der Inhalt pflegbar bleibt, ohne Überraschungen zu verraten.
- Every catalog article has a detail page at `/materialien/artikel/$id` (`src/routes/materialien.artikel.$id.tsx`); material list cards link there. Optional Product fields (image, video, description, facts, colorCodes) render only when present — never fill them with invented content.
- Every catalog article has a detail page at `/materialien/artikel/$id` (`src/routes/materialien.artikel.$id.tsx`); material list cards link there. Optional Product fields (image, video, description, facts, colorCodes) render only when present — never fill them with invented content.
- Wissenswelt article pages derive layout (intro, numbered chapters, TOC with scroll-spy, "Kurz & knapp") from the article body blocks in `src/data/wissen.ts`; they keep the brand look, not the uploaded lounge colours/fonts — so new articles need no new code.
- Article TOC tracking uses `article-chapters` and chapter starts at the viewport's upper-third reading line (below the anchor offset), not section intersection, so it neither lags at the top edge nor jumps to a chapter lower down.
- Explicit inline article links use `[title](/wissen/slug)` in editorial text and the shared ArticleText renderer; only internal article syntax is parsed, leaving editorial placeholders and surrounding text intact.

- Project cards, info boxes and category/pattern/course/catalog filters share explicit `cupType` and `processing` data and `project-classifications`; Shopify uses explicit `custom.cup_type` rather than reinterpreting old sewing-level values, so classification is consistent without inferred product mappings.
- New navigation destinations awaiting supplied content have minimal leaf routes with metadata and an honest pending-content state, so links work without fabricated page content.
- The club registration uses the shared ClubRegistration dialog and transient React state only; the club dashboard remains an explicitly labelled preview with no session, persistence, email delivery or fabricated downloads, so demo interactions cannot imply a real membership.

- Community FAQ/schedule/social data use `community.ts`; shared `CommunityFaq` and `CommunityProjects` keep both pages identical.
- BRAletter/photo forms are transient demos; YouTube loads only after consent with a supplied privacy-enhanced URL, preventing silent submissions or tracking.
