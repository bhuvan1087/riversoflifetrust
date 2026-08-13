type StatCardProps = {
  label: string;
  icon?: string;
};

function CommunityIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24">
      <circle cx="8" cy="8" r="2.4" />
      <circle cx="16" cy="8" r="2.4" />
      <path d="M4.5 18c.5-3.3 1.7-5 3.5-5s3 1.7 3.5 5" />
      <path d="M12.5 18c.5-3.3 1.7-5 3.5-5s3 1.7 3.5 5" />
    </svg>
  );
}

function HeartIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24">
      <path d="M12 19s-7-4.4-7-9.4A3.8 3.8 0 0 1 8.8 5.8c1.4 0 2.5.7 3.2 1.8.7-1.1 1.8-1.8 3.2-1.8A3.8 3.8 0 0 1 19 9.6C19 14.6 12 19 12 19Z" />
    </svg>
  );
}

function VolunteerIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24">
      <path d="M4 15.2h4.3l3 2.2h4.1c1.7 0 3-.9 4.6-2.6" />
      <path d="M8.3 15.2 11 12.8h3.2c1 0 1.8.7 1.8 1.6 0 .7-.5 1.3-1.4 1.5" />
      <circle cx="12" cy="7" r="2.4" />
    </svg>
  );
}

function FocusIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24">
      <circle cx="12" cy="12" r="7" />
      <circle cx="12" cy="12" r="3" />
      <path d="M12 2.8v3" />
      <path d="M12 18.2v3" />
      <path d="M2.8 12h3" />
      <path d="M18.2 12h3" />
    </svg>
  );
}

const icons: Record<string, () => React.ReactNode> = {
  community: CommunityIcon,
  humanitarian: HeartIcon,
  volunteer: VolunteerIcon,
  focus: FocusIcon
};

export function StatCard({ label, icon = "community" }: StatCardProps) {
  const Icon = icons[icon] ?? CommunityIcon;

  return (
    <article className="stat-card">
      <span aria-hidden="true">
        <Icon />
      </span>
      <h3>{label}</h3>
    </article>
  );
}
