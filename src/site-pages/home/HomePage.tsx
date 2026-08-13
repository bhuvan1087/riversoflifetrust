import { ContentSection } from "@/site-pages/home/sections/ContentSection";
import { CTASection } from "@/site-pages/home/sections/CTASection";
import { FeatureSection } from "@/site-pages/home/sections/FeatureSection";
import { HeroSection } from "@/site-pages/home/sections/HeroSection";
import { InitiativeGrid } from "@/site-pages/home/sections/InitiativeGrid";
import { StatsGrid } from "@/site-pages/home/sections/StatsGrid";
import { ValuesGrid } from "@/site-pages/home/sections/ValuesGrid";
import { Button } from "@/components/shared/Button";
import homePage from "./home.json";

type HomeSection = (typeof homePage.sections)[number];
type ImageKey = keyof typeof homePage.images;
type ImageConfig = { src: string; alt: string };
type ImageReference = { imageKey: string; alt: string };
type LinkConfig = { label: string; href: string };
type SectionHeaderConfig = { eyebrow: string; title: string; description: string };
type HeroSectionConfig = SectionHeaderConfig & {
  image: ImageReference;
  slides?: ImageReference[];
  actions: (LinkConfig & { variant: string })[];
};
type StatsGridConfig = { items: ({ label: string; icon?: string } | string)[]; cta?: LinkConfig };
type SoulSectionConfig = SectionHeaderConfig & {
  initiatives: { title: string; description: string; icon?: string }[];
  cta?: LinkConfig;
};
type FeatureSectionConfig = SectionHeaderConfig & {
  image: ImageReference;
  cta: LinkConfig;
};
type ContentSectionConfig = SectionHeaderConfig & {
  items: string[];
  cta: LinkConfig;
};
type ValuesGridConfig = {
  eyebrow: string;
  title: string;
  items: { title: string; description: string }[];
  cta?: LinkConfig;
};
type CTASectionConfig = SectionHeaderConfig & {
  image: ImageReference;
  actions: LinkConfig[];
};

function resolveImage(image: ImageReference): ImageConfig {
  return {
    src: homePage.images[image.imageKey as ImageKey],
    alt: image.alt
  };
}

function renderSection(section: HomeSection) {
  if (!section.enabled) {
    return null;
  }

  switch (section.component) {
    case "HeroSection": {
      const content = section.content as HeroSectionConfig;
      return (
        <HeroSection
          key={section.id}
          content={{
            ...content,
            image: resolveImage(content.image),
            slides: content.slides?.map(resolveImage)
          }}
        />
      );
    }
    case "StatsGrid": {
      const content = section.content as StatsGridConfig;
      return <StatsGrid key={section.id} items={content.items} cta={content.cta} />;
    }
    case "SoulSection": {
      const content = section.content as SoulSectionConfig;
      const [descriptionLead, descriptionRest] = content.description.split(", established");
      return (
        <section key={section.id} id={section.id} className="soul-section section-shell">
          <div className="soul-intro">
            <p className="eyebrow">{content.eyebrow}</p>
            <h2>{content.title}</h2>
            <p className="soul-description">
              <span>{descriptionLead},</span>
              <span>{descriptionRest ? `established${descriptionRest}` : ""}</span>
            </p>
          </div>
          <InitiativeGrid items={content.initiatives} />
          {content.cta ? (
            <div className="section-action">
              <Button href={content.cta.href}>{content.cta.label}</Button>
            </div>
          ) : null}
        </section>
      );
    }
    case "FeatureSection": {
      const content = section.content as FeatureSectionConfig;
      return (
        <FeatureSection
          key={section.id}
          eyebrow={content.eyebrow}
          title={content.title}
          description={content.description}
          image={resolveImage(content.image)}
          cta={content.cta}
        />
      );
    }
    case "ContentSection": {
      const content = section.content as ContentSectionConfig;
      return (
        <ContentSection
          key={section.id}
          eyebrow={content.eyebrow}
          title={content.title}
          description={content.description}
          items={content.items}
          cta={content.cta}
        />
      );
    }
    case "ValuesGrid": {
      const content = section.content as ValuesGridConfig;
      return <ValuesGrid key={section.id} content={content} />;
    }
    case "CTASection": {
      const content = section.content as CTASectionConfig;
      return <CTASection key={section.id} content={{ ...content, image: resolveImage(content.image) }} />;
    }
    default:
      return null;
  }
}

export function HomePage() {
  return <main id="main-content">{homePage.sections.map(renderSection)}</main>;
}
