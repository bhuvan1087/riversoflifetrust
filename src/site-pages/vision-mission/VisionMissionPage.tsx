import { Button } from "@/components/shared/Button";
import { SectionHeader } from "@/components/shared/SectionHeader";
import visionPage from "@/data/vision-mission.json";

function Paragraphs({ items }: { items: readonly string[] }) {
  return (
    <>
      {items.map((item) => (
        <p key={item}>{item}</p>
      ))}
    </>
  );
}

function ValueIcon({ icon }: { icon: string }) {
  return (
    <span className={`vision-value-icon vision-value-icon-${icon}`} aria-hidden="true">
      <svg viewBox="0 0 24 24">
        <circle cx="12" cy="12" r="8" />
        <path d="M8.5 12.5 11 15l4.8-5.5" />
      </svg>
    </span>
  );
}

function TextPanel({
  eyebrow,
  title,
  paragraphs
}: {
  eyebrow: string;
  title: string;
  paragraphs: readonly string[];
}) {
  return (
    <article className="vision-panel">
      <SectionHeader eyebrow={eyebrow} title={title} />
      <Paragraphs items={paragraphs} />
    </article>
  );
}

export function VisionMissionPage() {
  return (
    <div className="vision-page">
      <section className="vision-hero section-shell">
        <p className="eyebrow">{visionPage.hero.eyebrow}</p>
        <h1>{visionPage.hero.title}</h1>
        <p>{visionPage.hero.description}</p>
      </section>

      <section className="vision-two-column section-shell">
        <TextPanel eyebrow={visionPage.vision.eyebrow} title={visionPage.vision.title} paragraphs={visionPage.vision.paragraphs} />
        <TextPanel eyebrow={visionPage.mission.eyebrow} title={visionPage.mission.title} paragraphs={visionPage.mission.paragraphs} />
      </section>

      <section className="vision-motto section-shell">
        <p className="eyebrow">{visionPage.motto.eyebrow}</p>
        <h2>{visionPage.motto.title}</h2>
      </section>

      <section className="vision-philosophy section-shell">
        <SectionHeader eyebrow={visionPage.philosophy.eyebrow} title={visionPage.philosophy.title} align="center" />
        <div className="vision-philosophy-grid">
          {visionPage.philosophy.items.map((item) => (
            <article key={item}>{item}</article>
          ))}
        </div>
        <p>{visionPage.philosophy.closing}</p>
      </section>

      <section className="vision-values section-shell">
        <SectionHeader eyebrow={visionPage.values.eyebrow} title={visionPage.values.title} align="center" />
        <div className="vision-values-grid">
          {visionPage.values.items.map((item) => (
            <article className="vision-value-card" key={item.title}>
              <ValueIcon icon={item.icon} />
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="vision-objectives section-shell">
        <SectionHeader eyebrow={visionPage.objectives.eyebrow} title={visionPage.objectives.title} />
        <ol>
          {visionPage.objectives.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ol>
      </section>

      <section className="vision-closing section-shell">
        <SectionHeader eyebrow={visionPage.closing.eyebrow} title={visionPage.closing.title} />
        <Paragraphs items={visionPage.closing.paragraphs} />
        <blockquote>{visionPage.closing.quote}</blockquote>
      </section>

      <section className="vision-cta section-shell">
        <p className="eyebrow">{visionPage.cta.eyebrow}</p>
        <h2>{visionPage.cta.title}</h2>
        <p>{visionPage.cta.description}</p>
        <div className="cta-actions">
          {visionPage.cta.actions.map((action, index) => (
            <Button key={action.href} href={action.href} variant={index === 0 ? "light" : "secondary"}>
              {action.label}
            </Button>
          ))}
        </div>
      </section>
    </div>
  );
}
