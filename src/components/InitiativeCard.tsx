type InitiativeCardProps = {
  title: string;
  description: string;
};

export function InitiativeCard({ title, description }: InitiativeCardProps) {
  return (
    <article className="initiative-card">
      <span aria-hidden="true">SOUL</span>
      <h3>{title}</h3>
      <p>{description}</p>
    </article>
  );
}
