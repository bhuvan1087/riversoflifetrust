import { buildPageMetadata } from "@/lib/seo";
import { NewsEventsPage } from "@/site-pages/news-events/NewsEventsPage";
import newsData from "@/data/news.json";

export const metadata = buildPageMetadata({
  title: `${newsData.hero.title} | Rivers of Life Trust`,
  description: newsData.hero.description,
  path: "/news-events",
  noIndex: true
});

export default function NewsEventsRoute() {
  return <NewsEventsPage />;
}