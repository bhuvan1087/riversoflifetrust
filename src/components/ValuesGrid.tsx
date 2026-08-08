import { SectionHeader } from "./SectionHeader";
import { ValueCard } from "./ValueCard";

type ValuesGridProps = {
  content: {
    eyebrow: string;
    title: string;
    items: readonly { title: string; description: string }[];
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
    </section>
  );
}
