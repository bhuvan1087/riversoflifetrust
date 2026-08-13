import { StatCard } from "./StatCard";
import { Button } from "@/components/shared/Button";

type StatsGridProps = {
  items: readonly ({ label: string; icon?: string } | string)[];
  cta?: { label: string; href: string };
};

export function StatsGrid({ items, cta }: StatsGridProps) {
  return (
    <div className="stats-section section-shell">
      <section className="stats-grid" aria-label="Trust indicators">
        {items.map((item) => {
          const stat = typeof item === "string" ? { label: item } : item;

          return <StatCard key={stat.label} label={stat.label} icon={stat.icon} />;
        })}
      </section>
      {cta ? (
        <div className="section-action section-action-tight">
          <Button href={cta.href}>{cta.label}</Button>
        </div>
      ) : null}
    </div>
  );
}
