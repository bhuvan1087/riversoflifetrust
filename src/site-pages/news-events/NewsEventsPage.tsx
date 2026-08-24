"use client";

import { useState } from "react";
import newsData from "@/data/news.json";
import { Button } from "@/components/shared/Button";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { CategoryFilter, NewsListItem } from "./components";

type TimelineItem = {
  id: string;
  status?: string;
  category: string;
  title: string;
  summary: string;
  date?: string | null;
  location?: string | null;
  cta?: { label: string; href: string };
};

function EmptyState({ title, description }: { title: string; description: string }) {
  return (
    <div className="news-empty-state">
      <h3>{title}</h3>
      <p>{description}</p>
    </div>
  );
}

function NewsSection({ id, title, items, emptyState }: { id: string; title: string; items: TimelineItem[]; emptyState: { title: string; description: string } }) {
  return (
    <section className="news-board-section" aria-labelledby={id}>
      <h2 id={id}>{title}</h2>
      {items.length > 0 ? (
        <ul className="news-simple-list">
          {items.map((item) => (
            <NewsListItem key={item.id} item={item} />
          ))}
        </ul>
      ) : (
        <EmptyState title={emptyState.title} description={emptyState.description} />
      )}
    </section>
  );
}

export function NewsEventsPage() {
  const [activeCategory, setActiveCategory] = useState("all");
  const showNews = activeCategory === "all" || activeCategory === "news";
  const showUpcoming = activeCategory === "all" || activeCategory === "upcoming";
  const showPast = activeCategory === "all" || activeCategory === "past";

  return (
    <main className="news-page">
      <section className="section-shell news-hero" aria-labelledby="news-title">
        <SectionHeader
          eyebrow={newsData.hero.eyebrow}
          title={newsData.hero.title}
          description={newsData.hero.description}
          align="center"
        />
        {newsData.mode === "sample" ? <p className="news-notice">{newsData.notice}</p> : null}
      </section>

      <section className="section-shell news-board" aria-labelledby="news-board-title">
        <div className="news-listing-head">
          <div>
            <p className="news-kicker">Updates</p>
            <h2 id="news-board-title">News, upcoming events and previous events</h2>
          </div>
          <CategoryFilter categories={newsData.categories} activeCategory={activeCategory} onChange={setActiveCategory} />
        </div>

        {showNews ? (
          <NewsSection id="news-section-title" title="News" items={newsData.news as TimelineItem[]} emptyState={newsData.emptyStates.news} />
        ) : null}

        {showUpcoming ? (
          <NewsSection
            id="upcoming-events-title"
            title="Upcoming Events"
            items={newsData.upcomingEvents as TimelineItem[]}
            emptyState={newsData.emptyStates.upcomingEvents}
          />
        ) : null}

        {showPast ? (
          <NewsSection
            id="previous-events-title"
            title="Previous Events"
            items={newsData.pastEvents as TimelineItem[]}
            emptyState={newsData.emptyStates.pastEvents}
          />
        ) : null}
      </section>

      <section className="section-shell news-cta" aria-labelledby="news-cta-title">
        <div>
          <p className="news-kicker">{newsData.cta.eyebrow}</p>
          <h2 id="news-cta-title">{newsData.cta.title}</h2>
          <p>{newsData.cta.description}</p>
        </div>
        <div className="news-cta-actions">
          <Button href={newsData.cta.primaryAction.href}>{newsData.cta.primaryAction.label}</Button>
        </div>
      </section>
    </main>
  );
}
