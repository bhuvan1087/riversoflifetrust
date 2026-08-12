import { Button } from "@/components/shared/Button";
import { ImageCard } from "@/components/shared/ImageCard";
import { SectionHeader } from "@/components/shared/SectionHeader";
import aboutPage from "@/data/about.json";

type ImageReference = {
  imageKey: string;
  alt: string;
};

function resolveImage(image: ImageReference) {
  return {
    src: aboutPage.images[image.imageKey as keyof typeof aboutPage.images],
    alt: image.alt
  };
}

function Paragraphs({ items }: { items: readonly string[] }) {
  return (
    <>
      {items.map((item) => (
        <p key={item}>{item}</p>
      ))}
    </>
  );
}

function AboutHero() {
  const image = resolveImage(aboutPage.hero.image);

  return (
    <section className="about-hero section-shell">
      <p className="eyebrow">{aboutPage.hero.eyebrow}</p>
      <h1>{aboutPage.hero.title}</h1>
      <div className="about-title-mark" aria-hidden="true" />
      <div className="about-hero-grid">
        <div className="about-copy">
          <p>{aboutPage.hero.description}</p>
          <Paragraphs items={aboutPage.whoWeAre.paragraphs} />
        </div>
        <ImageCard image={image} priority />
      </div>
    </section>
  );
}

function WhoWeAre() {
  return (
    <section className="about-belief section-shell" aria-labelledby="who-we-are-title">
      <div>
        <SectionHeader eyebrow={aboutPage.whoWeAre.eyebrow} title={aboutPage.whoWeAre.title} />
      </div>
      <blockquote id="who-we-are-title">{aboutPage.whoWeAre.belief}</blockquote>
    </section>
  );
}

function Journey() {
  return (
    <section className="about-journey section-shell" aria-labelledby="journey-title">
      <div>
        <SectionHeader eyebrow={aboutPage.journey.eyebrow} title={aboutPage.journey.title} />
        <ol className="journey-list" id="journey-title">
          {aboutPage.journey.items.map((item) => (
            <li key={item.title}>
              <span>{item.label}</span>
              <div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                {"cta" in item && item.cta ? (
                  <div className="journey-action">
                    <Button href={item.cta.href}>{item.cta.label}</Button>
                  </div>
                ) : null}
              </div>
            </li>
          ))}
        </ol>
      </div>
      <article className="about-philosophy">
        <p>Our Philosophy</p>
        <strong>Compassion in action, dignity in service, hope in every life we touch.</strong>
      </article>
    </section>
  );
}

function Founder() {
  return (
    <section className="about-founder section-shell">
      <SectionHeader eyebrow={aboutPage.founder.eyebrow} title={aboutPage.founder.title} description={aboutPage.founder.role} />
      <blockquote>{aboutPage.founder.quote}</blockquote>
      <div className="about-text-columns">
        <Paragraphs items={aboutPage.founder.paragraphs} />
      </div>
    </section>
  );
}

function AreasOfService() {
  return (
    <section className="about-services section-shell">
      <SectionHeader
        eyebrow={aboutPage.areasOfService.eyebrow}
        title={aboutPage.areasOfService.title}
        description={aboutPage.areasOfService.description}
        align="center"
      />
      <div className="about-service-grid">
        {aboutPage.areasOfService.items.map((item) => (
          <article key={item}>{item}</article>
        ))}
      </div>
      <div className="section-action">
        <Button href={aboutPage.areasOfService.cta.href}>{aboutPage.areasOfService.cta.label}</Button>
      </div>
    </section>
  );
}

function TextBand({
  eyebrow,
  title,
  paragraphs
}: {
  eyebrow: string;
  title: string;
  paragraphs: readonly string[];
}) {
  return (
    <section className="about-text-band section-shell">
      <SectionHeader eyebrow={eyebrow} title={title} />
      <div className="about-text-columns">
        <Paragraphs items={paragraphs} />
      </div>
    </section>
  );
}

function AboutCTA() {
  return (
    <section className="about-cta section-shell">
      <p className="eyebrow">{aboutPage.cta.eyebrow}</p>
      <h2>{aboutPage.cta.title}</h2>
      <p>{aboutPage.cta.description}</p>
      <div className="cta-actions">
        {aboutPage.cta.actions.map((action, index) => (
          <Button key={action.href} href={action.href} variant={index === 0 ? "light" : "secondary"}>
            {action.label}
          </Button>
        ))}
      </div>
    </section>
  );
}

export function AboutPage() {
  return (
    <div className="about-page">
      <AboutHero />
      <WhoWeAre />
      <Journey />
      <Founder />
      <AreasOfService />
      <TextBand
        eyebrow={aboutPage.commitment.eyebrow}
        title={aboutPage.commitment.title}
        paragraphs={aboutPage.commitment.paragraphs}
      />
      <TextBand
        eyebrow={aboutPage.lookingAhead.eyebrow}
        title={aboutPage.lookingAhead.title}
        paragraphs={aboutPage.lookingAhead.paragraphs}
      />
      <AboutCTA />
    </div>
  );
}
