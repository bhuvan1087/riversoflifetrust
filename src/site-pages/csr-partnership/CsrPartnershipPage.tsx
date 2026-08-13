import { ImageCard } from "@/components/shared/ImageCard";
import { SectionHeader } from "@/components/shared/SectionHeader";
import csrPage from "@/data/csr.json";
import { FeatureSection } from "@/site-pages/home/sections/FeatureSection";

type ImageReference = {
  imageKey: string;
  alt: string;
};

function resolveImage(image: ImageReference) {
  return {
    src: csrPage.images[image.imageKey as keyof typeof csrPage.images],
    alt: image.alt
  };
}

function CsrHero() {
  return (
    <section className="csr-hero section-shell">
      <div>
        <p className="eyebrow">{csrPage.hero.eyebrow}</p>
        <h1>{csrPage.hero.title}</h1>
        <p>{csrPage.hero.description}</p>
      </div>
      <ImageCard image={resolveImage(csrPage.hero.image)} priority />
    </section>
  );
}

function WhyPartner() {
  return (
    <section className="csr-why section-shell">
      <SectionHeader eyebrow={csrPage.whyPartner.eyebrow} title={csrPage.whyPartner.title} description={csrPage.whyPartner.description} />
      <ul className="csr-indicator-list">
        {csrPage.whyPartner.items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </section>
  );
}

function PartnershipOpportunities() {
  return (
    <section className="csr-opportunities section-shell">
      <SectionHeader
        eyebrow={csrPage.opportunities.eyebrow}
        title={csrPage.opportunities.title}
        description={csrPage.opportunities.description}
        align="center"
      />
      <ol className="csr-opportunity-list">
        {csrPage.opportunities.items.map((item, index) => (
          <li key={item.title}>
            <span>{String(index + 1).padStart(2, "0")}</span>
            <div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

function EmployeeVolunteering() {
  return (
    <section className="csr-volunteering section-shell">
      <div>
        <SectionHeader
          eyebrow={csrPage.employeeVolunteering.eyebrow}
          title={csrPage.employeeVolunteering.title}
          description={csrPage.employeeVolunteering.description}
        />
        <ul className="csr-clean-list">
          {csrPage.employeeVolunteering.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
      <ImageCard image={resolveImage(csrPage.employeeVolunteering.image)} />
    </section>
  );
}

function PartnerTypes() {
  return (
    <section className="csr-partner-types section-shell">
      <SectionHeader eyebrow={csrPage.partnerTypes.eyebrow} title={csrPage.partnerTypes.title} align="center" />
      <ul className="csr-partner-list">
        {csrPage.partnerTypes.items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </section>
  );
}

function ComplianceIndicators() {
  return (
    <section className="csr-compliance section-shell">
      <SectionHeader eyebrow={csrPage.compliance.eyebrow} title={csrPage.compliance.title} description={csrPage.compliance.description} />
      <ul className="csr-compliance-list">
        {csrPage.compliance.items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </section>
  );
}

export function CsrPartnershipPage() {
  return (
    <div className="csr-page">
      <CsrHero />
      <WhyPartner />
      <PartnershipOpportunities />
      <FeatureSection
        eyebrow={csrPage.collaboration.eyebrow}
        title={csrPage.collaboration.title}
        description={csrPage.collaboration.description}
        image={resolveImage(csrPage.collaboration.image)}
        cta={csrPage.collaboration.cta}
      />
      <EmployeeVolunteering />
      <FeatureSection
        eyebrow={csrPage.infrastructureSupport.eyebrow}
        title={csrPage.infrastructureSupport.title}
        description={csrPage.infrastructureSupport.description}
        image={resolveImage(csrPage.infrastructureSupport.image)}
        cta={csrPage.infrastructureSupport.cta}
        reverse
      />
      <PartnerTypes />
      <ComplianceIndicators />
    </div>
  );
}
