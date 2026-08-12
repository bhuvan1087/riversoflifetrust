import { Button } from "@/components/shared/Button";
import { SectionHeader } from "@/components/shared/SectionHeader";

type ContentSectionProps = {
  eyebrow: string;
  title: string;
  description: string;
  items: readonly string[];
  cta?: { label: string; href: string };
};

export function ContentSection({ eyebrow, title, description, items, cta }: ContentSectionProps) {
  return (
    <section className="content-section section-shell">
      <SectionHeader eyebrow={eyebrow} title={title} description={description} align="center" />
      <div className="service-list">
        {items.map((item, index) => (
          <article key={item}>
            <span>{String(index + 1).padStart(2, "0")}</span>
            <h3>{item}</h3>
          </article>
        ))}
      </div>
      {cta ? <Button href={cta.href} variant="secondary">{cta.label}</Button> : null}
    </section>
  );
}
