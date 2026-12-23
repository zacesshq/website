import { SECTIONS, GROUPS, PAGES, SOURCES, MENU_NAMES } from "../../scripts/docs-manifest.mjs";

// the menu, built from the manifest the sync script reads. The order of the pages and the sections
// is decided in that one place. A page the sync skipped (a file not written yet) is left out
export interface NavLink { href: string; label: string }
export interface NavGroup {
  id: string;
  title: string;
  summary: string;
  /** a product has a page of its own that lists the rest */
  href?: string;
  links: NavLink[];
}

export const DOCS_HOME = "/docs/";
export const hrefFor = (slug: string) => `${DOCS_HOME}${slug}/`;

export { SECTIONS, GROUPS, PAGES, SOURCES };

/** one flat run of groups: the products stand beside the other sections and every page is one fold
    away. Titles come from the synced pages, keyed by slug */
export function docsGroups(titles: Map<string, string>): NavGroup[] {
  const links = (wanted: (page: (typeof PAGES)[number]) => boolean): NavLink[] => PAGES
    .filter((page) => wanted(page) && titles.has(page.slug))
    .map((page) => ({ href: hrefFor(page.slug), label: MENU_NAMES[page.slug] ?? titles.get(page.slug) ?? "" }));
  return SECTIONS.flatMap((section): NavGroup[] => (section.id === "use"
    ? GROUPS.map((group) => ({ ...group, href: hrefFor(group.id), links: links((page) => page.section === "use" && page.group === group.id) }))
    : [{ ...section, links: links((page) => page.section === section.id) }]));
}
