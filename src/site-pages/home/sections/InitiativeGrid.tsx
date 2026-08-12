import { InitiativeCard } from "./InitiativeCard";

type InitiativeGridProps = {
  items: readonly { title: string; description: string }[];
};

export function InitiativeGrid({ items }: InitiativeGridProps) {
  return (
    <div className="initiative-grid">
      {items.map((item) => (
        <InitiativeCard key={item.title} title={item.title} description={item.description} />
      ))}
    </div>
  );
}
