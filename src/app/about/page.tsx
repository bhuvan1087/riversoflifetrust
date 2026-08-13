import { AboutPage } from "@/site-pages/about/AboutPage";
import { ComingSoonPage } from "@/site-pages/coming-soon/ComingSoonPage";
import { getComingSoonConfig } from "@/site-pages/coming-soon/comingSoonConfig";

export default function AboutRoute() {
  const comingSoon = getComingSoonConfig("/about");

  return (
    <main id="main-content">
      {comingSoon ? <ComingSoonPage page={comingSoon} /> : <AboutPage />}
    </main>
  );
}
