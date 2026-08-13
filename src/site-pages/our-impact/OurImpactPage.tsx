import { ImageCard } from "@/components/shared/ImageCard";
import { SectionHeader } from "@/components/shared/SectionHeader";
import impactPage from "@/data/impact.json";
import { CTASection } from "@/site-pages/home/sections/CTASection";
import { FeatureSection } from "@/site-pages/home/sections/FeatureSection";

type ImageReference = {
  imageKey: string;
  alt: string;
};

function resolveImage(image: ImageReference) {
  return {
    src: impactPage.images[image.imageKey as keyof typeof impactPage.images],
    alt: image.alt
  };
}

function ImpactHero() {
  return (
    <section className="impact-hero section-shell">
      <div>
        <p className="eyebrow">{impactPage.hero.eyebrow}</p>
        <h1>{impactPage.hero.title}</h1>
        <p>{impactPage.hero.description}</p>
      </div>
      <ImageCard image={resolveImage(impactPage.hero.image)} priority />
    </section>
  );
}

function FocusAreas() {
  return (
    <section className="impact-focus section-shell">
      <SectionHeader
        eyebrow={impactPage.focusAreas.eyebrow}
        title={impactPage.focusAreas.title}
        description={impactPage.focusAreas.description}
        align="center"
      />
      <ul className="impact-focus-list">
        {impactPage.focusAreas.items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </section>
  );
}

function Approach() {
  return (
    <section className="impact-approach section-shell">
      <SectionHeader eyebrow={impactPage.approach.eyebrow} title={impactPage.approach.title} description={impactPage.approach.description} />
      <div className="impact-approach-list">
        {impactPage.approach.items.map((item) => (
          <section key={item.title}>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
          </section>
        ))}
      </div>
    </section>
  );
}

function VolunteerEngagement() {
  return (
    <section className="impact-volunteer section-shell">
      <SectionHeader
        eyebrow={impactPage.volunteerEngagement.eyebrow}
        title={impactPage.volunteerEngagement.title}
        description={impactPage.volunteerEngagement.description}
      />
      <ul className="impact-volunteer-list">
        {impactPage.volunteerEngagement.items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </section>
  );
}

function FutureImpact() {
  return (
    <section className="impact-future section-shell">
      <SectionHeader
        eyebrow={impactPage.futureImpact.eyebrow}
        title={impactPage.futureImpact.title}
        description={impactPage.futureImpact.description}
      />
      <ol>
        {impactPage.futureImpact.items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ol>
    </section>
  );
}

export function OurImpactPage() {
  return (
    <div className="impact-page">
      <ImpactHero />
      <FeatureSection
        eyebrow={impactPage.introduction.eyebrow}
        title={impactPage.introduction.title}
        description={impactPage.introduction.description}
        image={resolveImage(impactPage.introduction.image)}
        cta={impactPage.introduction.cta}
      />
      <FocusAreas />
      <Approach />
      <FeatureSection
        eyebrow={impactPage.communityParticipation.eyebrow}
        title={impactPage.communityParticipation.title}
        description={impactPage.communityParticipation.description}
        image={resolveImage(impactPage.communityParticipation.image)}
        cta={impactPage.communityParticipation.cta}
        reverse
      />
      <VolunteerEngagement />
      <FeatureSection
        eyebrow={impactPage.partnerships.eyebrow}
        title={impactPage.partnerships.title}
        description={impactPage.partnerships.description}
        image={resolveImage(impactPage.partnerships.image)}
        cta={impactPage.partnerships.cta}
      />
      <FutureImpact />
      <CTASection
        content={{
          ...impactPage.cta,
          image: resolveImage(impactPage.cta.image)
        }}
      />
    </div>
  );
}
