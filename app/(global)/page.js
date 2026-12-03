import Hero from "@/components/Hero";
import Services from "@/components/Services";
import WhyUs from "@/components/WhyUs";
import PortfolioShowcase from "@/components/PortfolioShowcase";
import ProcessSteps from "@/components/ProcessSteps";
import HomeFaq from "@/components/HomeFaq";
import BlogPreview from "@/components/BlogPreview";
import AuditCTA from "@/components/AuditCTA";
import ClientStrip from "@/components/ClientStrip";
import HomeApproach from "@/components/HomeApproach";
import { WebPageSchema } from "@/components/Schema";
import { buildMetadata } from "@/lib/seo";
import { SITE } from "@/lib/site";

const TITLE = "Pride Hire | Websites, SEO, Google Ads & Automation Agency";
export const metadata = buildMetadata({ title: TITLE, description: SITE.description, path: "/", absoluteTitle: true });

export default function HomePage() {
  return (
    <>
      <WebPageSchema path="/" name={TITLE} description={SITE.description} />
      <Hero />
      <ClientStrip />
      <Services />
      <PortfolioShowcase variant="home" />
      <WhyUs />
      <ProcessSteps />
      <HomeApproach />
      <HomeFaq />
      <BlogPreview />
      <AuditCTA showPhones />
    </>
  );
}
