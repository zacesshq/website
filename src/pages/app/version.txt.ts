import type { APIRoute } from "astro";
import { getCollection } from "astro:content";

// the app release this build was made from. The app sends no dispatch of its own. The daily deploy
// compares this with the live site to notice a new one
export const GET: APIRoute = async () => {
  const versions = (await getCollection("releases", ({ data }) => data.tool === "zacess")).map(({ data }) => data.version);
  versions.sort((a, b) => b.localeCompare(a, "en", { numeric: true }));
  return new Response(`${versions[0] ?? ""}\n`, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
};
