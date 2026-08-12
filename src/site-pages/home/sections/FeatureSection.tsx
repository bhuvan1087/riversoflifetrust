import { Button } from "@/components/shared/Button";
import { ImageCard } from "@/components/shared/ImageCard";
import { SectionHeader } from "@/components/shared/SectionHeader";

type FeatureSectionProps = {
  eyebrow: string;
  title: string;
  description: string;
  image: { src: string; alt: string };
  cta?: { label: string; href: string };
  reverse?: boolean;
};

export function FeatureSection({ eyebrow, title, description, image, cta, reverse = false }: FeatureSectionProps) {
  return (
    <section className={`feature-section section-shell ${reverse ? "feature-reverse" : ""}`}>
      <div className="feature-copy">
        <SectionHeader eyebrow={eyebrow} title={title} description={description} />
        {cta ? <Button href={cta.href}>{cta.label}</Button> : null}
      </div>
      <ImageCard image={image} />
    </section>
  );
}
