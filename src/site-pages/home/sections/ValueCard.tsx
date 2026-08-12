type ValueCardProps = {
  title: string;
  description: string;
};

export function ValueCard({ title, description }: ValueCardProps) {
  return (
    <article className="value-card">
      <h3>{title}</h3>
      <p>{description}</p>
    </article>
  );
}
