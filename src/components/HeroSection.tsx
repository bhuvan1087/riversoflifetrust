import Image from "next/image";
import { Button } from "./Button";

type HeroSectionProps = {
  content: {
    eyebrow: string;
    title: string;
    description: string;
    image: { src: string; alt: string };
    actions: readonly { label: string; href: string; variant: string }[];
  };
};

export function HeroSection({ content }: HeroSectionProps) {
  return (
    <section className="hero">
      <Image src={content.image.src} alt={content.image.alt} fill priority sizes="100vw" />
      <div className="hero-overlay" aria-hidden="true" />
      <div className="hero-frame section-shell">
        <div className="hero-copy">
          <p className="eyebrow">{content.eyebrow}</p>
          <h1>{content.title}</h1>
          <p>{content.description}</p>
          <div className="hero-actions">
            {content.actions.map((action) => (
              <Button key={action.label} href={action.href} variant={action.variant === "secondary" ? "secondary" : "primary"}>
                {action.label}
              </Button>
            ))}
          </div>
        </div>
        <div className="hero-panel" aria-label="Trust focus">
          <span>Registered Trust</span>
          <strong>SOUL</strong>
          <small>Service of Unconditional Love</small>
        </div>
      </div>
    </section>
  );
}
