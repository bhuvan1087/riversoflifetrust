import { ImageCard } from "@/components/shared/ImageCard";
import { SectionHeader } from "@/components/shared/SectionHeader";
import contactPage from "@/data/contact.json";
import { CTASection } from "@/site-pages/home/sections/CTASection";
import { ContactForm } from "./ContactForm";

type ImageReference = {
  imageKey: string;
  alt: string;
};

type ContactValueKey = keyof typeof contactPage.details;
type ContactIconName = "location" | "email" | "website" | "founder";

function resolveImage(image: ImageReference) {
  return {
    src: contactPage.images[image.imageKey as keyof typeof contactPage.images],
    alt: image.alt
  };
}

function ContactHero() {
  return (
    <section className="contact-hero section-shell">
      <div>
        <p className="eyebrow">{contactPage.hero.eyebrow}</p>
        <h1>{contactPage.hero.title}</h1>
        <p>{contactPage.hero.description}</p>
      </div>
      <ImageCard image={resolveImage(contactPage.hero.image)} priority />
    </section>
  );
}

function ContactIcon({ name }: { name: ContactIconName }) {
  if (name === "email") {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 24">
        <path d="M4 7.5h16v10H4z" />
        <path d="m4.5 8 7.5 5.4L19.5 8" />
      </svg>
    );
  }

  if (name === "website") {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 24">
        <circle cx="12" cy="12" r="8" />
        <path d="M4.5 12h15" />
        <path d="M12 4c2 2.2 3 4.8 3 8s-1 5.8-3 8" />
        <path d="M12 4c-2 2.2-3 4.8-3 8s1 5.8 3 8" />
      </svg>
    );
  }

  if (name === "founder") {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 24">
        <circle cx="12" cy="8" r="3" />
        <path d="M6.5 19c.7-3.6 2.5-5.4 5.5-5.4s4.8 1.8 5.5 5.4" />
        <path d="M16.5 5.7 18 4.3l1.5 1.4" />
      </svg>
    );
  }

  return (
    <svg aria-hidden="true" viewBox="0 0 24 24">
      <path d="M12 21s7-5.4 7-11a7 7 0 0 0-14 0c0 5.6 7 11 7 11Z" />
      <circle cx="12" cy="10" r="2.4" />
    </svg>
  );
}

function getContactIcon(label: string): ContactIconName {
  if (label === "Email") return "email";
  if (label === "Website") return "website";
  if (label.includes("Founder")) return "founder";
  return "location";
}

function ContactInfo() {
  return (
    <div className="contact-info">
      <SectionHeader
        eyebrow={contactPage.contactInfo.eyebrow}
        title={contactPage.contactInfo.title}
        description={contactPage.contactInfo.description}
      />
      <div className="contact-info-layout">
        <div className="contact-info-brand">
          <span aria-hidden="true">ROL</span>
          <strong>{contactPage.details.name}</strong>
          <small>{contactPage.details.founderRole}</small>
        </div>
        <dl className="contact-detail-list">
        {contactPage.contactInfo.items.map((item) => {
          const value = contactPage.details[item.valueKey as ContactValueKey];
          const href = "hrefPrefix" in item && item.hrefPrefix ? `${item.hrefPrefix}${value}` : "";

          return (
            <div key={item.label}>
              <dt>
                <span>
                  <ContactIcon name={getContactIcon(item.label)} />
                </span>
                {item.label}
              </dt>
              <dd>
                {href ? <a href={href}>{value}</a> : value}
                {"note" in item && item.note ? <small>{item.note}</small> : null}
              </dd>
            </div>
          );
        })}
        </dl>
      </div>
    </div>
  );
}

function LocationSection() {
  const map = contactPage.location.map;

  return (
    <div className="contact-location">
      <SectionHeader
        eyebrow={contactPage.location.eyebrow}
        title={contactPage.location.title}
        description={contactPage.location.description}
      />
      <div className="contact-map-area" aria-label={map.label}>
        {map.enabled && map.embedUrl ? (
          <iframe title={map.label} src={map.embedUrl} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
        ) : (
          <strong>{map.label}</strong>
        )}
      </div>
    </div>
  );
}

function ContactOverview() {
  return (
    <section className="contact-overview section-shell">
      <ContactInfo />
      <LocationSection />
    </section>
  );
}

function ContactFormSection() {
  return (
    <section className="contact-form-section section-shell">
      <SectionHeader eyebrow={contactPage.form.eyebrow} title={contactPage.form.title} description={contactPage.form.description} />
      <ContactForm config={contactPage.form} />
    </section>
  );
}

export function ContactPage() {
  return (
    <div className="contact-page">
      <ContactHero />
      <ContactOverview />
      <ContactFormSection />
      <CTASection
        content={{
          ...contactPage.getInvolved,
          image: resolveImage(contactPage.getInvolved.image)
        }}
      />
    </div>
  );
}
