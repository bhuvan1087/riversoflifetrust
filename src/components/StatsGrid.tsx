import { StatCard } from "./StatCard";

type StatsGridProps = {
  items: readonly string[];
};

export function StatsGrid({ items }: StatsGridProps) {
  return (
    <section className="stats-grid section-shell" aria-label="Trust indicators">
      {items.map((item) => (
        <StatCard key={item} label={item} />
      ))}
    </section>
  );
}
