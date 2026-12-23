// copies the newest release notes of each Zacess tool into the site before every build, one
// Markdown file per release in src/content/releases, which the releases page is drawn from.
//
// The notes are the body of each GitHub release, as its maintainer published it. A release is
// only made after its tag has been published to the stores, so a new version can reach this page
// one deploy later than it reaches its own product page.
//
//   node scripts/sync-releases.mjs            keeps the committed files if the fetch fails
//   node scripts/sync-releases.mjs --strict   fails instead, for the deploy workflow
//
// GITHUB_TOKEN, when set, lifts the API rate limit. Nothing is fetched under ZACESS_SYNC_LOCAL,
// since a local checkout has no releases.
import { readFileSync, writeFileSync, readdirSync, mkdirSync, unlinkSync } from "node:fs";
import { join } from "node:path";
import { get, headers, isLocal, SEMVER } from "./lib/release.mjs";

const TOOLS = [
  { repo: "zacesshq/zacess", id: "zacess", name: "Zacess app" },
  { repo: "zacesshq/themes", id: "themes", name: "Zacess Themes" },
  { repo: "zacesshq/scenes", id: "scenes", name: "Zacess Scenes" },
  { repo: "zacesshq/games", id: "games", name: "Zacess Games" },
  { repo: "zacesshq/profile", id: "profile", name: "Zacess Profile" },
];
// enough to show where each tool has been without turning the page into a full changelog
const KEEP = 5;
const OUT = new URL("../src/content/releases/", import.meta.url).pathname;
const strict = process.argv.includes("--strict");

async function sync() {
  const files = new Map();
  for (const tool of TOOLS) {
    const list = await (await get(`https://api.github.com/repos/${tool.repo}/releases?per_page=30`, { headers })).json();
    const kept = list.filter((r) => !r.draft && !r.prerelease && SEMVER.test(r.tag_name) && r.published_at).slice(0, KEEP);
    if (!kept.length) throw new Error(`no published releases in ${tool.repo}`);
    for (const r of kept) {
      const version = r.tag_name.slice(1);
      const front = [
        "---",
        `tool: ${tool.id}`,
        `name: ${JSON.stringify(tool.name)}`,
        `version: ${JSON.stringify(version)}`,
        `date: ${JSON.stringify(r.published_at.slice(0, 10))}`,
        `url: ${JSON.stringify(r.html_url)}`,
        "---",
      ].join("\n");
      // the page gives each release a third level heading, so the notes' own headings go one level down
      const body = (r.body || "").replace(/\r\n/g, "\n").replace(/^(#{2,5}) /gm, (m, h) => `${h.length < 4 ? "####" : h + "#"} `).trim();
      files.set(`${tool.id}-${version}.md`, `${front}\n\n${body}\n`);
    }
  }
  // written only once every tool has answered, so a failure never leaves a mix
  mkdirSync(OUT, { recursive: true });
  let changed = 0;
  for (const [name, text] of files) {
    let current = null;
    try { current = readFileSync(join(OUT, name), "utf8"); } catch {}
    if (current !== text) { writeFileSync(join(OUT, name), text); changed++; }
  }
  for (const name of readdirSync(OUT)) {
    if (name.endsWith(".md") && !files.has(name)) { unlinkSync(join(OUT, name)); changed++; }
  }
  console.log(`sync-releases: ${files.size} releases, ${changed ? `${changed} file(s) updated` : "already up to date"}`);
}

if (TOOLS.some((t) => isLocal(t.repo))) {
  console.log("sync-releases: skipped, local checkouts have no releases");
} else {
  try {
    await sync();
  } catch (error) {
    if (strict) {
      console.error(`sync-releases: ${error.message}`);
      process.exit(1);
    }
    console.warn(`sync-releases: ${error.message}; keeping the committed release notes`);
  }
}
