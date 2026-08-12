import { Button } from "@/components/shared/Button";
import { ImageCard } from "@/components/shared/ImageCard";

type CTASectionProps = {
  content: {
    eyebrow: string;
    title: string;
    description: string;
    image: { src: string; alt: string };
    actions: readonly { label: string; href: string }[];
  };
};

export function CTASection({ content }: CTASectionProps) {
  return (
    <section id="get-involved" className="cta-section section-shell">
      <div>
        <p className="eyebrow">{content.eyebrow}</p>
        <h2>{content.title}</h2>
        <p>{content.description}</p>
        <div className="cta-actions">
          {content.actions.map((action, index) => (
            <Button key={action.label} href={action.href} variant={index === 0 ? "light" : "secondary"}>
              {action.label}
            </Button>
          ))}
        </div>
      </div>
      <ImageCard image={content.image} />
    </section>
  );
}
