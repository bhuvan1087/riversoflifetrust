import { ImageCard } from "@/components/shared/ImageCard";
import { SectionHeader } from "@/components/shared/SectionHeader";
import soulPage from "@/data/soul.json";
import { CTASection } from "@/site-pages/home/sections/CTASection";
import { FeatureSection } from "@/site-pages/home/sections/FeatureSection";
import { InitiativeCard } from "@/site-pages/home/sections/InitiativeCard";

type ImageReference = {
  imageKey: string;
  alt: string;
};

function resolveImage(image: ImageReference) {
  return {
    src: soulPage.images[image.imageKey as keyof typeof soulPage.images],
    alt: image.alt
  };
}

function SoulHero() {
  return (
    <section className="soul-page-hero section-shell">
      <div>
        <p className="eyebrow">{soulPage.hero.eyebrow}</p>
        <h1>{soulPage.hero.title}</h1>
        <p>{soulPage.hero.description}</p>
      </div>
      <ImageCard image={resolveImage(soulPage.hero.image)} priority />
    </section>
  );
}

function InitiativeOverview() {
  return (
    <section className="soul-overview section-shell">
      <SectionHeader
        eyebrow={soulPage.overview.eyebrow}
        title={soulPage.overview.title}
        description={soulPage.overview.description}
        align="center"
      />
      <div className="initiative-grid">
        {soulPage.overview.items.map((item) => (
          <InitiativeCard key={item.title} title={item.title} description={item.description} icon={item.icon} />
        ))}
      </div>
    </section>
  );
}

function InitiativeDetail({ item, reverse = false }: { item: (typeof soulPage.initiatives)[number]; reverse?: boolean }) {
  return (
    <section id={item.id} className={`soul-detail section-shell ${reverse ? "soul-detail-reverse" : ""}`}>
      <div className="soul-detail-copy">
        <p className="eyebrow">{item.eyebrow}</p>
        <h2>{item.title}</h2>
        <span>{item.status}</span>
        <p>{item.description}</p>
        <ul>
          {item.points.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
      </div>
      <ImageCard image={resolveImage(item.image)} />
    </section>
  );
}

function WhySoul() {
  return (
    <section className="soul-why section-shell">
      <SectionHeader eyebrow={soulPage.whySoul.eyebrow} title={soulPage.whySoul.title} description={soulPage.whySoul.description} />
      <div className="soul-why-grid">
        {soulPage.whySoul.items.map((item) => (
          <article key={item}>{item}</article>
        ))}
      </div>
    </section>
  );
}

export function SoulInitiativesPage() {
  return (
    <div className="soul-page">
      <SoulHero />
      <FeatureSection
        eyebrow={soulPage.introduction.eyebrow}
        title={soulPage.introduction.title}
        description={soulPage.introduction.description}
        image={resolveImage(soulPage.introduction.image)}
        cta={soulPage.introduction.cta}
      />
      <InitiativeOverview />
      {soulPage.initiatives.map((item, index) => (
        <InitiativeDetail key={item.id} item={item} reverse={index % 2 === 1} />
      ))}
      <WhySoul />
      <FeatureSection
        eyebrow={soulPage.futureVision.eyebrow}
        title={soulPage.futureVision.title}
        description={soulPage.futureVision.description}
        image={resolveImage(soulPage.futureVision.image)}
        cta={soulPage.futureVision.cta}
        reverse
      />
      <CTASection
        content={{
          ...soulPage.cta,
          image: resolveImage(soulPage.cta.image)
        }}
      />
    </div>
  );
}
