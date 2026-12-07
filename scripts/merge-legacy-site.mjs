import { cp, readFile, readdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const output = path.join(root, "dist", "public");
const excluded = new Set([
  ".git",
  ".github",
  ".gitignore",
  ".manus-logs",
  "node_modules",
  "dist",
  "api",
  "client",
  "server",
  "shared",
  "drizzle",
  "patches",
  "scripts",
  "package.json",
  "pnpm-lock.yaml",
  "pnpm-workspace.yaml",
  "components.json",
  "drizzle.config.ts",
  "tsconfig.json",
  "vite.config.ts",
  "vitest.config.ts",
  "plan.md",
  "TODO.md",
  "index.html",
  "legacy-home.html",
  "404.html",
  "robots.txt",
  "sitemap.xml",
  "manus-routes.json",
]);
const required = ["CNAME", "assets", "resources", "supabase", "supabase-config.js"];

for (const name of required) {
  try {
    await readFile(path.join(root, name));
  } catch (error) {
    if (error?.code !== "EISDIR") throw new Error(`Required legacy site item is missing: ${name}`);
    await readdir(path.join(root, name));
  }
}

const domain = (await readFile(path.join(root, "CNAME"), "utf8")).trim();
if (domain !== "bugdata.co.zw") {
  throw new Error(`Unexpected CNAME ${JSON.stringify(domain)}; refusing to build for a different domain.`);
}

for (const entry of await readdir(root, { withFileTypes: true })) {
  if (excluded.has(entry.name)) continue;
  await cp(path.join(root, entry.name), path.join(output, entry.name), {
    recursive: true,
    force: true,
  });
}

// Keep the exact previous root homepage available for recovery and reference.
await cp(path.join(root, "legacy-home.html"), path.join(output, "legacy-home.html"), { force: true });

// Merge both route catalogs without losing any pre-existing legacy route.
const legacyManifest = JSON.parse(await readFile(path.join(root, "manus-routes.json"), "utf8"));
const appManifest = JSON.parse(await readFile(path.join(output, "manus-routes.json"), "utf8"));
const routes = new Map();
for (const route of [...(legacyManifest.routes ?? []), ...(appManifest.routes ?? [])]) {
  routes.set(route.path, route);
}
await writeFile(path.join(output, "manus-routes.json"), `${JSON.stringify({ routes: [...routes.values()] }, null, 2)}\n`);

for (const entry of await readdir(output, { withFileTypes: true })) {
  await cp(path.join(output, entry.name), path.join(root, entry.name), {
    recursive: true,
    force: true,
  });
}

console.log(`Merged legacy pages and Supabase assets into ${path.relative(root, output)} and synced to the Pages root (CNAME: ${domain}); no files were deleted.`);
