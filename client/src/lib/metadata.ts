import { useEffect } from "react";

const SITE_ORIGIN = "https://bugdata.co.zw";

export const routeMetadata: Record<string, [string, string]> = {
  "/": ["Make your business work smarter | Bugdata", "Practical systems, digital foundations and business growth for Zimbabwean businesses."],
  "/solutions": ["Solutions | Bugdata", "Explore practical systems that help business owners improve the way work gets done."],
  "/solutions/operations": ["Business Operations & Automation | Bugdata", "Workflow design, customer enquiries and thoughtful automation for growing businesses."],
  "/solutions/digital": ["Website & Digital Foundations | Bugdata", "Business websites, applications and dependable digital foundations."],
  "/solutions/growth": ["Business Growth & Marketing | Bugdata", "Content, search, email and social support for stronger digital visibility."],
  "/work": ["Our Work | Bugdata", "Explore Bugdata work. Portfolio entries are clearly marked until verified projects are added."],
  "/about": ["About Bugdata | Bugdata", "Practical technology and better ways of working for growing businesses."],
  "/pricing": ["Pricing | Bugdata", "Reference prices with transparent notes about scope and unconfirmed billing units."],
  "/resources": ["Resources & Learning | Bugdata", "Practical guides, learning resources and announcements from Bugdata."],
  "/contact": ["Contact Bugdata | Bugdata", "Contact Bugdata to discuss practical systems and digital services."],
  "/support": ["Support | Bugdata", "Contact Bugdata for customer and order enquiries."],
  "/products": ["Business Products | Bugdata", "Explore business cards, PVC cards, signage and promotional products."],
  "/privacy": ["Privacy | Bugdata", "Privacy information for Bugdata website enquiries."],
  "/terms": ["Terms | Bugdata", "General terms and service information for Bugdata."],
};

export function usePageMeta(path: string) {
  const [title, description] = routeMetadata[path] ?? routeMetadata["/"];

  useEffect(() => {
    const url = new URL(path, SITE_ORIGIN).toString();
    document.title = title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", description);
    document.querySelector('meta[property="og:title"]')?.setAttribute("content", title);
    document.querySelector('meta[property="og:description"]')?.setAttribute("content", description);
    document.querySelector('meta[property="og:url"]')?.setAttribute("content", url);

    let canonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }
    canonical.href = url;
  }, [path, title, description]);
}
