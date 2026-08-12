import { Button } from "@/components/shared/Button";
import { SectionHeader } from "@/components/shared/SectionHeader";
import founderPage from "@/data/founder.json";

function Paragraphs({ items }: { items: readonly string[] }) {
  return (
    <>
      {items.map((item) => (
        <p key={item}>{item}</p>
      ))}
    </>
  );
}

export function FounderPage() {
  return (
    <div className="founder-page">
      <section className="founder-hero section-shell">
        <p className="eyebrow">{founderPage.hero.eyebrow}</p>
        <h1>{founderPage.hero.title}</h1>
        <p>{founderPage.hero.subtitle}</p>
        <blockquote>{founderPage.hero.quote}</blockquote>
      </section>

      <section className="founder-message section-shell">
        <SectionHeader eyebrow={founderPage.message.eyebrow} title={founderPage.message.title} />
        <div className="founder-text">
          <Paragraphs items={founderPage.message.paragraphs} />
        </div>
      </section>

      <section className="founder-soul section-shell">
        <SectionHeader eyebrow={founderPage.soul.eyebrow} title={founderPage.soul.title} align="center" />
        <div className="founder-list-grid">
          {founderPage.soul.items.map((item) => (
            <article key={item}>{item}</article>
          ))}
        </div>
      </section>

      <section className="founder-invitation section-shell">
        <SectionHeader eyebrow={founderPage.invitation.eyebrow} title={founderPage.invitation.title} />
        <ul>
          {founderPage.invitation.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <p>{founderPage.invitation.closing}</p>
        <div className="founder-signature">
          <strong>{founderPage.invitation.signature}</strong>
          <span>{founderPage.invitation.role}</span>
        </div>
        <div className="cta-actions">
          {founderPage.invitation.actions.map((action, index) => (
            <Button key={action.href} href={action.href} variant={index === 0 ? "primary" : "secondary"}>
              {action.label}
            </Button>
          ))}
        </div>
      </section>
    </div>
  );
}
