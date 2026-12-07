import { useEffect } from "react";
import seoRoutes from "./seo-routes.json";

const SITE_ORIGIN = "https://bugdata.co.zw";
type PageMeta = { title: string; description: string };
export const routeMetadata = seoRoutes as Record<string, PageMeta>;

function setMeta(selector: string, content: string) {
  document.querySelector(selector)?.setAttribute("content", content);
}

export function usePageMeta(path: string) {
  const route = path === "/" ? "/" : `/${path.replace(/^\/+|\/+$/g, "")}`;
  const { title, description } = routeMetadata[route] ?? routeMetadata["/"];
  const canonicalPath = route === "/" ? "/" : `${route}/`;

  useEffect(() => {
    const canonicalUrl = new URL(canonicalPath, SITE_ORIGIN).toString();
    document.title = title;
    setMeta('meta[name="description"]', description);
    setMeta('meta[property="og:title"]', title);
    setMeta('meta[property="og:description"]', description);
    setMeta('meta[property="og:url"]', canonicalUrl);
    setMeta('meta[name="twitter:title"]', title);
    setMeta('meta[name="twitter:description"]', description);

    let canonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }
    canonical.href = canonicalUrl;
  }, [canonicalPath, description, title]);
}
