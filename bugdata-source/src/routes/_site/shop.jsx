import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import PageHeader from "@/components/site/PageHeader";
import SectionHead from "@/components/site/SectionHead";
import Reveal from "@/components/site/Reveal";
import CtaBand from "@/components/site/CtaBand";
import BannerBuilder from "@/components/shop/BannerBuilder";
import ProductCard from "@/components/shop/ProductCard";
import { SHOP_PRODUCTS } from "@/lib/offerings";

export const Route = createFileRoute("/_site/shop")({
  head: () => ({
    meta: [
      { title: "Shop — Websites, SEO, hosting, branding & print | Bugdata" },
      {
        name: "description",
        content:
          "Buy exactly what your business needs: website design, online stores, SEO, hosting, business email, branding, automation and banners from A4 to A0.",
      },
    ],
  }),
  component: ShopPage,
});

const STEPS = [
  { index: "01", title: "Choose what you need", body: "Pick a product, or tell us the problem and we will point at the right one." },
  { index: "02", title: "Get a written quote", body: "Scope, timeline and price in one page before any work starts." },
  { index: "03", title: "We build and hand over", body: "You get the files, the logins and a walkthrough of how it works." },
];

function ShopPage() {
  return (
    <>
      <PageHeader
        label="Shop"
        title={
          <>
            Buy the piece
            <br />
            <span className="text-[hsl(var(--paper))]/40">you actually need.</span>
          </>
        }
        body="Websites, stores, search, hosting, email, branding, automation and print. Each item is quoted to your scope, so you never pay for a package you will not use. We deliver to clients in any country or region."
      />

      <section className="relative border-b border-[hsl(var(--paper))]/12">
        <div className="mx-auto max-w-[1400px] px-5 py-14 sm:px-8 lg:px-10 lg:py-20">
          <BannerBuilder />
        </div>
      </section>

      <section className="relative border-b border-[hsl(var(--paper))]/12">
        <div className="mx-auto max-w-[1400px] px-5 py-16 sm:px-8 lg:px-10 lg:py-24">
          <SectionHead
            label="Everything we sell"
            title={
              <>
                Eight things
                <br />
                <span className="text-[hsl(var(--paper))]/40">we do well.</span>
              </>
            }
            body="No prices on the shelf: every quote reflects the size of your business and what already exists. Ask for one and you will get a number in writing."
          />

          <div className="mt-12 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {SHOP_PRODUCTS.map((product, i) => (
              <Reveal key={product.slug} delay={(i % 4) * 0.05} className="h-full">
                <ProductCard product={product} index={i} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="relative border-b border-[hsl(var(--paper))]/12">
        <div className="mx-auto max-w-[1400px] px-5 py-16 sm:px-8 lg:px-10 lg:py-20">
          <SectionHead label="How buying works" title="Three steps, no surprises." />
          <div className="mt-10 grid gap-px bg-[hsl(var(--paper))]/12 md:grid-cols-3">
            {STEPS.map((step) => (
              <div key={step.index} className="bg-[hsl(var(--ink))] p-7">
                <span className="bd-mono text-[hsl(var(--mint))]">{step.index}</span>
                <h3 className="mt-5 text-lg font-medium tracking-tight text-[hsl(var(--paper))]">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[hsl(var(--paper))]/50">{step.body}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Link
              to="/services"
              className="bd-mono inline-flex items-center gap-2 text-[10px] text-[hsl(var(--paper))]/60 transition-colors hover:text-[hsl(var(--mint))]"
            >
              Prefer an ongoing partner? See the three service tiers
              <ArrowUpRight className="h-3 w-3" />
            </Link>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}