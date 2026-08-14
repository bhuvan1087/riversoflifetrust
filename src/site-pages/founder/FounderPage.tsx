import Image from "next/image";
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
  const founderImage =
    founderPage.background.enabled && founderPage.background.imageKey
      ? founderPage.images[founderPage.background.imageKey as keyof typeof founderPage.images]
      : "";
  const introParagraphCount = founderPage.message.introParagraphCount ?? 2;
  const introParagraphs = founderPage.message.paragraphs.slice(0, introParagraphCount);
  const remainingParagraphs = founderPage.message.paragraphs.slice(introParagraphCount);

  return (
    <div className="founder-page">
      <section className="founder-profile section-shell">
        <div className="founder-intro">
          <div className="founder-intro-copy">
            <div className="founder-profile-head">
              <p className="founder-chip">{founderPage.hero.eyebrow}</p>
              <h1>{founderPage.hero.title}</h1>
              <p>{founderPage.hero.subtitle}</p>
              <blockquote>{founderPage.hero.quote}</blockquote>
            </div>
            <div className="founder-intro-message">
              <p className="founder-chip">{founderPage.message.eyebrow}</p>
              <h2>{founderPage.message.title}</h2>
              <div className="founder-text">
                <Paragraphs items={introParagraphs} />
              </div>
            </div>
          </div>
          {founderImage ? (
            <figure className="founder-portrait">
              <Image src={founderImage} alt={founderPage.hero.title} width={420} height={620} priority />
            </figure>
          ) : null}
        </div>
        <div className="founder-profile-message">
          <div className="founder-text">
            <Paragraphs items={remainingParagraphs} />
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
