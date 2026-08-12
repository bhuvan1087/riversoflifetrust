import { SectionHeader } from "@/components/shared/SectionHeader";
import { ValueCard } from "./ValueCard";
import { Button } from "@/components/shared/Button";

type ValuesGridProps = {
  content: {
    eyebrow: string;
    title: string;
    items: readonly { title: string; description: string }[];
    cta?: { label: string; href: string };
  };
};

export function ValuesGrid({ content }: ValuesGridProps) {
  return (
    <section className="values-section section-shell">
      <SectionHeader eyebrow={content.eyebrow} title={content.title} align="center" />
      <div className="values-grid">
        {content.items.map((item) => (
          <ValueCard key={item.title} title={item.title} description={item.description} />
        ))}
      </div>
      {content.cta ? (
        <div className="section-action">
          <Button href={content.cta.href}>{content.cta.label}</Button>
        </div>
      ) : null}
    </section>
  );
}
