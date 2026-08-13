import Image from "next/image";
import { Button } from "./Button";

type FooterContent = {
  brand: string;
  logo?: { src: string; alt: string };
  tagline: string;
  location: string;
  email: string;
  website: string;
  founder: string;
  founderRole: string;
  socialLinks?: { label: string; href: string; icon: string }[];
  cta?: { label: string; href: string };
};

type FooterProps = {
  content: FooterContent;
};

function SocialIcon({ icon }: { icon: string }) {
  if (icon === "instagram") {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 24">
        <rect x="5" y="5" width="14" height="14" rx="4" />
        <circle cx="12" cy="12" r="3" />
        <path d="M16.5 7.5h.1" />
      </svg>
    );
  }

  if (icon === "linkedin") {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 24">
        <path d="M6.5 10v7.5" />
        <path d="M10.5 17.5v-4.2c0-2 1.2-3.4 3.1-3.4s3 1.3 3 3.5v4.1" />
        <path d="M10.5 10v7.5" />
        <path d="M6.5 6.5h.1" />
      </svg>
    );
  }

  if (icon === "youtube") {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 24">
        <path d="M5.2 8.3c.2-1 1-1.7 2-1.8 1.5-.2 3.1-.3 4.8-.3s3.3.1 4.8.3c1 .1 1.8.8 2 1.8.2 1 .3 2.2.3 3.7s-.1 2.7-.3 3.7c-.2 1-1 1.7-2 1.8-1.5.2-3.1.3-4.8.3s-3.3-.1-4.8-.3c-1-.1-1.8-.8-2-1.8-.2-1-.3-2.2-.3-3.7s.1-2.7.3-3.7Z" />
        <path d="m10.5 9.5 4 2.5-4 2.5v-5Z" />
      </svg>
    );
  }

  return (
    <svg aria-hidden="true" viewBox="0 0 24 24">
      <path d="M14.5 8H17V4h-3c-3.1 0-5 1.9-5 5v2H6v4h3v5h4v-5h3.2l.8-4h-4V9.2c0-.8.5-1.2 1.5-1.2Z" />
    </svg>
  );
}

export function Footer({ content }: FooterProps) {
  return (
    <footer className="site-footer">
      <div className="footer-about">
        <div className="footer-brand-row">
          {content.logo ? (
            <span className="footer-logo">
              <Image src={content.logo.src} alt={content.logo.alt} width={48} height={48} />
            </span>
          ) : null}
          <div>
            <p className="footer-brand">{content.brand}</p>
            <p>{content.tagline}</p>
          </div>
        </div>
      </div>
      <address>
        <span>{content.location}</span>
        <a href={`mailto:${content.email}`}>{content.email}</a>
        <a href={`https://${content.website}`}>{content.website}</a>
      </address>
      <p>
        {content.founderRole}: <strong>{content.founder}</strong>
      </p>
      {content.socialLinks?.length ? (
        <nav className="footer-social" aria-label="Social media links">
          {content.socialLinks.map((link) => (
            <a key={link.label} href={link.href} aria-label={link.label} target="_blank" rel="noopener noreferrer">
              <SocialIcon icon={link.icon} />
            </a>
          ))}
        </nav>
      ) : null}
      {content.cta ? (
        <div className="footer-action">
          <Button href={content.cta.href}>{content.cta.label}</Button>
        </div>
      ) : null}
    </footer>
  );
}
