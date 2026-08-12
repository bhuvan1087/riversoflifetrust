type StatCardProps = {
  label: string;
};

export function StatCard({ label }: StatCardProps) {
  return (
    <article className="stat-card">
      <span aria-hidden="true">{label.slice(0, 2)}</span>
      <h3>{label}</h3>
    </article>
  );
}
