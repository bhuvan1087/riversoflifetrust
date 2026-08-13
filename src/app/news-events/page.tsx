import menuPages from "@/data/menu-pages.json";
import { ComingSoonPage } from "@/site-pages/coming-soon/ComingSoonPage";

export default function NewsEventsRoute() {
  return (
    <main id="main-content">
      <ComingSoonPage page={menuPages.newsEvents} />
    </main>
  );
}
