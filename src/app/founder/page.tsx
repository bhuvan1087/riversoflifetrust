import { ComingSoonPage } from "@/site-pages/coming-soon/ComingSoonPage";
import { getComingSoonConfig } from "@/site-pages/coming-soon/comingSoonConfig";
import { FounderPage } from "@/site-pages/founder/FounderPage";

export default function FounderRoute() {
  const comingSoon = getComingSoonConfig("/founder");

  return (
    <main id="main-content">
      {comingSoon ? <ComingSoonPage page={comingSoon} /> : <FounderPage />}
    </main>
  );
}
