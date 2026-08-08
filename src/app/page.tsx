import { ContentSection } from "@/components/ContentSection";
import { CTASection } from "@/components/CTASection";
import { FeatureSection } from "@/components/FeatureSection";
import { HeroSection } from "@/components/HeroSection";
import { InitiativeGrid } from "@/components/InitiativeGrid";
import { SectionHeader } from "@/components/SectionHeader";
import { StatsGrid } from "@/components/StatsGrid";
import { ValuesGrid } from "@/components/ValuesGrid";
import { homeContent } from "@/data/home";

export default function Home() {
  return (
    <main id="main-content">
      <HeroSection content={homeContent.hero} />
      <StatsGrid items={homeContent.indicators} />
      <section id="soul" className="soul-section section-shell">
        <div className="soul-intro">
          <SectionHeader
            eyebrow={homeContent.soul.eyebrow}
            title={homeContent.soul.title}
            description={homeContent.soul.description}
          />
        </div>
        <InitiativeGrid items={homeContent.soul.initiatives} />
      </section>
      <FeatureSection
        eyebrow={homeContent.about.eyebrow}
        title={homeContent.about.title}
        description={homeContent.about.description}
        image={homeContent.about.image}
        cta={homeContent.about.cta}
      />
      <ContentSection
        eyebrow={homeContent.serviceAreas.eyebrow}
        title={homeContent.serviceAreas.title}
        description={homeContent.serviceAreas.description}
        items={homeContent.serviceAreas.items}
        cta={homeContent.serviceAreas.cta}
      />
      <ValuesGrid content={homeContent.values} />
      <CTASection content={homeContent.cta} />
    </main>
  );
}
