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
  cta?: { label: string; href: string };
};

type FooterProps = {
  content: FooterContent;
};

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
      {content.cta ? (
        <div className="footer-action">
          <Button href={content.cta.href}>{content.cta.label}</Button>
        </div>
      ) : null}
    </footer>
  );
}
