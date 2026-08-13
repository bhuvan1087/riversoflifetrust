import type { CSSProperties } from "react";
import { Button } from "@/components/shared/Button";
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
  const backgroundImage =
    founderPage.background.enabled && founderPage.background.imageKey
      ? founderPage.images[founderPage.background.imageKey as keyof typeof founderPage.images]
      : "";
  const backgroundStyle = backgroundImage
    ? ({
        "--founder-bg": `url(${backgroundImage})`,
        "--founder-bg-position": founderPage.background.position
      } as CSSProperties)
    : undefined;

  return (
    <div className="founder-page">
      <section
        className="founder-profile section-shell"
        data-has-background={Boolean(backgroundImage)}
        style={backgroundStyle}
      >
        <div className="founder-profile-head">
          <p className="founder-chip">{founderPage.hero.eyebrow}</p>
          <h1>{founderPage.hero.title}</h1>
          <p>{founderPage.hero.subtitle}</p>
          <blockquote>{founderPage.hero.quote}</blockquote>
        </div>
        <div className="founder-profile-message">
          <p className="founder-chip">{founderPage.message.eyebrow}</p>
          <h2>{founderPage.message.title}</h2>
          <div className="founder-text">
            <Paragraphs items={founderPage.message.paragraphs} />
            <h3>{founderPage.soul.title}</h3>
            <Paragraphs items={founderPage.soul.items} />
            <h3>{founderPage.invitation.title}</h3>
            <Paragraphs items={founderPage.invitation.items} />
            <p>{founderPage.invitation.closing}</p>
          </div>
          <div className="founder-signature">
            <strong>{founderPage.invitation.signature}</strong>
            <span>{founderPage.invitation.role}</span>
          </div>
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
