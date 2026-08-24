import { Button } from "@/components/shared/Button";

type ContentMetaProps = {
  date?: string | null;
  location?: string | null;
  status?: string;
};

type TimelineItem = {
  title: string;
  summary: string;
  date?: string | null;
  location?: string | null;
  status?: string;
  cta?: { label: string; href: string };
};

type CategoryFilterProps = {
  categories: Array<{ id: string; label: string }>;
  activeCategory: string;
  onChange: (category: string) => void;
};

export function ContentMeta({ date, location }: ContentMetaProps) {
  return (
    <div className="news-meta">
      <span>{date || "Date to be published"}</span>
      {location ? <span>{location}</span> : null}
    </div>
  );
}

export function CategoryFilter({ categories, activeCategory, onChange }: CategoryFilterProps) {
  return (
    <div className="news-category-filter" role="tablist" aria-label="News and event sections">
      {categories.map((category) => (
        <button
          key={category.id}
          type="button"
          role="tab"
          aria-selected={activeCategory === category.id}
          className={activeCategory === category.id ? "is-active" : ""}
          onClick={() => onChange(category.id)}
        >
          {category.label}
        </button>
      ))}
    </div>
  );
}

export function NewsListItem({ item }: { item: TimelineItem }) {
  return (
    <li className="news-list-item">
      <ContentMeta date={item.date} location={item.location} />
      <h3>{item.title}</h3>
      <p>{item.summary}</p>
      {item.cta ? (
        <Button href={item.cta.href} variant="secondary" className="news-inline-action">
          {item.cta.label}
        </Button>
      ) : null}
    </li>
  );
}
