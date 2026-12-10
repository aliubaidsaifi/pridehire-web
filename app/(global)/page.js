import { cloneElement } from "react";
import HomeHero from "@/components/HomeHero";
import ClientStrip from "@/components/ClientStrip";
import HomeCreative, { creativeMedia } from "@/components/HomeCreative";
import HomeServices from "@/components/HomeServices";
import HomeIndustries from "@/components/HomeIndustries";
import HomeWorkTiles from "@/components/HomeWorkTiles";
import { Timeline } from "@/components/service/Sections";
import { ARTS } from "@/components/service/arts";
import HomeWhy from "@/components/HomeWhy";
import HomeFaq from "@/components/HomeFaq";
import HomeTestimonials, { testimonialsReady } from "@/components/HomeTestimonials";
import HomeBlog, { homeBlogPosts } from "@/components/HomeBlog";
import { getAllPosts } from "@/lib/blog";
import HomeLeadCta from "@/components/HomeLeadCta";
import { WebPageSchema } from "@/components/Schema";
import { buildMetadata } from "@/lib/seo";
import { SITE, SERVICES, HOME_SERVICE_GROUPS, HOME_SERVICE_CARDS, HOME_PROCESS_STEPS } from "@/lib/site";

// Accordion groups with the illustration and links of the warm card (India). The art elements are rendered here, on the server.
const SERVICE_GROUPS = HOME_SERVICE_GROUPS.map((g) => {
  const card = HOME_SERVICE_CARDS[g.id] || {};
  const Art = ARTS[card.art];
  return { ...g, links: card.links || [], art: Art ? <Art /> : null };
});
// The process section reuses the service pages' timeline component.
const PROCESS_PAGE = { steps: HOME_PROCESS_STEPS, rich: { process: { eyebrow: "How we work", title: "Our working", accent: "process.", lead: "Four clear steps from the first conversation to growth." } } };

const TITLE = "Pride Hire | Websites, SEO, Google Ads & Automation Agency";
export const metadata = buildMetadata({ title: TITLE, description: SITE.description, path: "/", absoluteTitle: true });

// Home page order (owner, 2026-12): hero (split, with a collage of our four crafts), client strip, services, ads & creatives (hidden until public/work/creative-poster.* or creative.mp4 exists), industries, selected work, client words (hidden until two consented testimonials exist), why Pride Hire, pricing (hidden until real prices
// are set in lib/markets.js), process (the service pages' timeline), latest guides (hidden below two posts), FAQ (numbered), closing coral CTA with the lead form. Not shown for now (components kept): the dark proof/stats panel and the blog carousel.
// Design rule (docs/design/SERVICE-PAGE-BRIEF.md): the same site as the service pages; the footer is the only dark block.
// The sections alternate white / warm in turn (`tone`), so the rhythm holds whether or not the pricing section renders.
export default function HomePage() {
  const blogPosts = homeBlogPosts(getAllPosts());
  const sections = [
    <ClientStrip key="clients" />,
    <HomeServices key="services" warm groups={SERVICE_GROUPS} />,
    creativeMedia().video || creativeMedia().poster ? <HomeCreative key="creative" /> : null,
    <HomeIndustries key="industries" />,
    <HomeWorkTiles key="work" />,
    testimonialsReady() ? <HomeTestimonials key="testimonials" /> : null, // real, consented entries only (lib/testimonials.js); hidden below two
    <HomeWhy key="why" />,
    <Timeline key="process" page={PROCESS_PAGE} L={{ stepWord: "Step" }} />,
    blogPosts.length ? <HomeBlog key="guides" posts={blogPosts} /> : null, // latest published guides; hidden below two posts
    <HomeFaq key="faq" numbered />,
    <HomeLeadCta coral key="cta" services={SERVICES.map((s) => s.title)} />,
  ].filter(Boolean);
  return (
    <>
      <WebPageSchema path="/" name={TITLE} description={SITE.description} />
      <HomeHero />
      {sections.map((el, i) => cloneElement(el, { tone: i % 2 === 0 ? "white" : "warm" }))}
    </>
  );
}
