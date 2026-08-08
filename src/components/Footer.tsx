import { siteConfig } from "@/data/site";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-about">
        <p className="footer-brand">{siteConfig.name}</p>
        <p>{siteConfig.tagline}</p>
      </div>
      <address>
        <span>{siteConfig.location}</span>
        <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
        <a href={`https://${siteConfig.website}`}>{siteConfig.website}</a>
      </address>
      <p>
        {siteConfig.founderRole}: <strong>{siteConfig.founder}</strong>
      </p>
    </footer>
  );
}
