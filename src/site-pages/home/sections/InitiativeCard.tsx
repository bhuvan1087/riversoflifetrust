import type { ReactNode } from "react";

type InitiativeCardProps = {
  title: string;
  description: string;
};

function HomeIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24">
      <path d="M4 10.5 12 4l8 6.5" />
      <path d="M6.5 9.5v9h11v-9" />
      <path d="M9.5 18.5v-5h5v5" />
      <path d="M8 7.2V4.8h3" />
    </svg>
  );
}

function BowlIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24">
      <path d="M5 11.5h14c-.5 4.2-3 7-7 7s-6.5-2.8-7-7Z" />
      <path d="M8 18.5h8" />
      <path d="M12 5v3" />
      <path d="M7.5 6.5 9 8" />
      <path d="M16.5 6.5 15 8" />
      <path d="M18 9.2h2" />
      <path d="M4 9.2h2" />
    </svg>
  );
}

function PeopleIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24">
      <circle cx="9" cy="8" r="2.4" />
      <circle cx="16" cy="8.5" r="2" />
      <path d="M4.8 18c.5-3 2-4.6 4.2-4.6s3.7 1.6 4.2 4.6" />
      <path d="M12.8 16.4c.6-1.8 1.7-2.8 3.2-2.8 1.9 0 3.2 1.4 3.7 4.1" />
    </svg>
  );
}

function HandHeartIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24">
      <path d="M4 15.2h4.2l3 2.2h4.2c1.6 0 2.8-.8 4.4-2.5" />
      <path d="M8.2 15.2 11 12.8h3.2c1 0 1.7.7 1.7 1.6 0 .7-.5 1.3-1.3 1.5" />
      <path d="M12 10.4s-3-1.7-3-4.1c0-1.2.9-2.1 2-2.1.6 0 1.1.3 1.5.8.4-.5.9-.8 1.5-.8 1.1 0 2 .9 2 2.1 0 2.4-3 4.1-3 4.1Z" />
    </svg>
  );
}

function CapIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24">
      <path d="M3.5 9 12 5l8.5 4-8.5 4-8.5-4Z" />
      <path d="M7 11.2v4.1c1.3 1.2 3 1.8 5 1.8s3.7-.6 5-1.8v-4.1" />
      <path d="M20.5 9v5" />
    </svg>
  );
}

const icons: Record<string, () => ReactNode> = {
  "SOUL Seva Kendras": HomeIcon,
  "SOUL Akali Tereche Kendras": BowlIcon,
  "SOUL Sensory Hub": PeopleIcon,
  "SOUL Final Dignity Centre": HandHeartIcon,
  "SOUL Scholarships": CapIcon
};

export function InitiativeCard({ title, description }: InitiativeCardProps) {
  const Icon = icons[title] ?? HomeIcon;

  return (
    <article className="initiative-card">
      <span aria-hidden="true">
        <Icon />
      </span>
      <h3>{title}</h3>
      <p>{description}</p>
    </article>
  );
}
