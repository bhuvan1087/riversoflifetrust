import { ComingSoonPage } from "@/site-pages/coming-soon/ComingSoonPage";
import { getComingSoonConfig } from "@/site-pages/coming-soon/comingSoonConfig";

export default function NewsEventsRoute() {
  const comingSoon = getComingSoonConfig("/news-events");

  return (
    <main id="main-content">
      <ComingSoonPage page={comingSoon ?? { eyebrow: "News & Events", title: "Coming Soon" }} />
    </main>
  );
}
