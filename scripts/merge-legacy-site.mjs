import { cp, mkdir, readFile, readdir, writeFile } from "node:fs/promises";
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

// Publish actual directory entry points so clean React paths take precedence over
// same-named legacy .html files on GitHub Pages (for example /solutions/).
const seoRoutes = JSON.parse(await readFile(path.join(root, "client/src/lib/seo-routes.json"), "utf8"));
const escapeHtml = (value) => String(value).replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
const replaceMetaTag = (html, attribute, key, value) => {
  const pattern = new RegExp(`<meta\\s+${attribute}="${key}"\\s+content="[^"]*"\\s*\\/?\\s*>`);
  return html.replace(pattern, `<meta ${attribute}="${key}" content="${escapeHtml(value)}" />`);
};
const builtIndex = await readFile(path.join(output, "index.html"), "utf8");
for (const entry of await readdir(root, { withFileTypes: true })) {
  if (excluded.has(entry.name)) continue;
  await cp(path.join(root, entry.name), path.join(output, entry.name), {
    recursive: true,
    force: true,
  });
}

// Existing root route folders can contain output from an earlier build. After
// importing legacy files, regenerate clean React entry points from this build's
// index so no stale bundle or metadata can take precedence.
for (const [route, meta] of Object.entries(seoRoutes)) {
  if (route === "/") continue;
  const canonicalPath = `${route}/`;
  const canonicalUrl = `https://${domain}${canonicalPath}`;
  let html = builtIndex.replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(meta.title)}</title>`);
  html = replaceMetaTag(html, "name", "description", meta.description);
  html = replaceMetaTag(html, "property", "og:title", meta.title);
  html = replaceMetaTag(html, "property", "og:description", meta.description);
  html = replaceMetaTag(html, "property", "og:url", canonicalUrl);
  html = replaceMetaTag(html, "name", "twitter:title", meta.title);
  html = replaceMetaTag(html, "name", "twitter:description", meta.description);
  html = html.replace(/<link\s+rel="canonical"\s+href="[^"]*"\s*\/?\s*>/, `<link rel="canonical" href="${canonicalUrl}" />`);
  const directory = path.join(output, route.replace(/^\/+|\/+$/g, ""));
  await mkdir(directory, { recursive: true });
  await writeFile(path.join(directory, "index.html"), html);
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

// Keep search discovery focused on the new canonical React experience and the
// retained functional shop, course and client-portal entry points.
const sitemapPaths = [...Object.keys(seoRoutes).map((route) => route === "/" ? "/" : `${route}/`), "/shop.html", "/courses.html", "/support.html"];
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemapPaths.map((route) => `  <url><loc>https://${domain}${route}</loc></url>`).join("\n")}\n</urlset>\n`;
await writeFile(path.join(output, "sitemap.xml"), sitemap);

for (const entry of await readdir(output, { withFileTypes: true })) {
  await cp(path.join(output, entry.name), path.join(root, entry.name), {
    recursive: true,
    force: true,
  });
}

console.log(`Merged legacy pages and Supabase assets into ${path.relative(root, output)} and synced to the Pages root (CNAME: ${domain}); no files were deleted.`);
