import { AboutPreviewSection } from "@/components/sections/about-preview-section";
import { BeyondFrontendSection } from "@/components/sections/beyond-frontend-section";
import { BlogTeaserSection } from "@/components/sections/blog-teaser-section";
import { ContactCtaSection } from "@/components/sections/contact-cta-section";
import { ExpertiseSection } from "@/components/sections/expertise-section";
import { ExperienceTimelineSection } from "@/components/sections/experience-timeline-section";
import { FeaturedProjectsSection } from "@/components/sections/featured-projects-section";
import { HeroSection } from "@/components/sections/hero-section";
import { HowIWorkSection } from "@/components/sections/how-i-work-section";
import { ScrollResetOnLoad } from "@/components/layout/scroll-reset-on-load";
import { ProcessSection } from "@/components/sections/process-section";
import { ResumeCtaSection } from "@/components/sections/resume-cta-section";
import { TestimonialsSection } from "@/components/sections/testimonials-section";
import { JsonLd } from "@/components/json-ld";
import { siteConfig } from "@/config/site";
import { buildHomeJsonLd } from "@/lib/json-ld";
import { buildPageMeta } from "@/lib/page-meta";

export const metadata = buildPageMeta({
  title: siteConfig.title,
  description: siteConfig.description,
  pathname: "/",
});

export default function HomePage() {
  return (
    <main className="relative flex flex-1 flex-col overflow-hidden">
      <div className="relative z-10 flex flex-1 flex-col divide-y divide-white/5">
        <ScrollResetOnLoad />
        <JsonLd data={buildHomeJsonLd()} />
        <HeroSection />
        <FeaturedProjectsSection />
        <AboutPreviewSection />
        <ExpertiseSection />
        <ExperienceTimelineSection />
        <HowIWorkSection />
        {/* <ProcessSection /> */}
        {/* <BeyondFrontendSection /> */}
        <BlogTeaserSection />
        <TestimonialsSection />
        {/* <ResumeCtaSection /> */}
        <ContactCtaSection />
      </div>
    </main>
  );
}
