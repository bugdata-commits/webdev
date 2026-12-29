import SiteHeader from "@/components/site/SiteHeader";
import SiteFooter from "@/components/site/SiteFooter";
import { WHATSAPP_URL } from "@/lib/site";

export default function SiteLayout({ children }) {
  return (
    <div className="flex min-h-screen flex-col bg-[hsl(var(--ink))] text-[hsl(var(--paper))]">
      <SiteHeader />
      <main className="flex-1">{children}</main>
      <SiteFooter />
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noreferrer"
        aria-label="Message Bugdata on WhatsApp"
        className="fixed bottom-4 right-4 z-40 flex h-11 w-11 items-center justify-center border border-[hsl(var(--mint))]/40 bg-[hsl(var(--ink))]/95 text-[hsl(var(--mint))] shadow-lg backdrop-blur transition-colors hover:bg-[hsl(var(--mint))] hover:text-[hsl(var(--ink))] sm:bottom-5 sm:right-5 sm:h-auto sm:w-auto sm:gap-2 sm:px-4 sm:py-3"
      >
        <span className="bd-mono hidden text-[10px] sm:inline">WhatsApp</span>
        <span className="h-1.5 w-1.5 animate-pulse bg-current" />
      </a>
    </div>
  );
}