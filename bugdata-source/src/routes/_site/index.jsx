import { createFileRoute } from "@tanstack/react-router";
import Hero from "@/components/home/Hero";
import Ticker from "@/components/home/Ticker";
import ProblemGrid from "@/components/home/ProblemGrid";
import ServiceSlabs from "@/components/home/ServiceSlabs";
import OfferBand from "@/components/home/OfferBand";
import HomePricing from "@/components/home/HomePricing";
import Outcomes from "@/components/home/Outcomes";
import WorkGrid from "@/components/home/WorkGrid";
import InsightsBand from "@/components/home/InsightsBand";
import ProcessRail from "@/components/home/ProcessRail";
import Faq from "@/components/home/Faq";
import CtaBand from "@/components/site/CtaBand";

export const Route = createFileRoute("/_site/")({
  head: () => ({
    meta: [
      { title: "Bugdata — Save time. Cut costs. Eliminate waste." },
      {
        name: "description",
        content:
          "Bugdata builds websites, automation and connected systems that help Zimbabwean businesses capture enquiries, follow up and cut repetitive admin.",
      },
      { property: "og:title", content: "Bugdata — Business systems built in Zimbabwe" },
      {
        property: "og:description",
        content: "Close the small gaps that quietly cost you time, money and customers.",
      },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  return (
    <>
      <Hero />
      <Ticker />
      <ProblemGrid />
      <ServiceSlabs />
      <OfferBand />
      <HomePricing />
      <Outcomes />
      <WorkGrid limit={4} />
      <InsightsBand />
      <ProcessRail />
      <Faq />
      <CtaBand />
    </>
  );
}