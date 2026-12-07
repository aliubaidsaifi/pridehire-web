import { cloneElement } from "react";
import Hero from "@/components/Hero";
import ClientStrip from "@/components/ClientStrip";
import HomeServices from "@/components/HomeServices";
import HomeIndustries from "@/components/HomeIndustries";
import HomeWork from "@/components/HomeWork";
import HomeWhy from "@/components/HomeWhy";
import HomePricing from "@/components/HomePricing";
import ProcessSteps from "@/components/ProcessSteps";
import HomeAreas from "@/components/HomeAreas";
import HomeFaq from "@/components/HomeFaq";
import HomeLeadCta from "@/components/HomeLeadCta";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import { WebPageSchema } from "@/components/Schema";
import { buildMetadata } from "@/lib/seo";
import { SITE, SERVICES, HOME_SERVICE_GROUPS } from "@/lib/site";
import { waLink, pricingReady } from "@/lib/markets";

const TITLE = "Pride Hire | Websites, SEO, Google Ads & Automation Agency";
export const metadata = buildMetadata({ title: TITLE, description: SITE.description, path: "/", absoluteTitle: true });

// Home page order (owner, 2026-12-06): hero (with the showcase card), client strip, services, industries, selected work, why Pride Hire, pricing (hidden until real prices
// are set in lib/markets.js), process, areas, FAQ, closing CTA with the lead form. Not shown for now (components kept): the dark proof/stats panel and the blog carousel.
// The sections alternate white / warm in turn (`tone`), so the rhythm holds whether or not the pricing section renders.
export default function HomePage() {
  const sections = [
    <ClientStrip key="clients" />,
    <HomeServices key="services" groups={HOME_SERVICE_GROUPS} />,
    <HomeIndustries key="industries" />,
    <HomeWork key="work" />,
    <HomeWhy key="why" />,
    pricingReady("global") ? <HomePricing key="pricing" market="global" /> : null,
    <ProcessSteps key="process" />,
    <HomeAreas key="areas" market="global" />,
    <HomeFaq key="faq" />,
    <HomeLeadCta key="cta" services={SERVICES.map((s) => s.title)} />,
  ].filter(Boolean);
  return (
    <>
      <WebPageSchema path="/" name={TITLE} description={SITE.description} />
      <Hero />
      {sections.map((el, i) => cloneElement(el, { tone: i % 2 === 0 ? "white" : "warm" }))}
      <WhatsAppFloat href={waLink("global")} />
    </>
  );
}
