import { ComingSoonPage } from "@/site-pages/coming-soon/ComingSoonPage";
import { getComingSoonConfig } from "@/site-pages/coming-soon/comingSoonConfig";
import { OurImpactPage } from "@/site-pages/our-impact/OurImpactPage";

export default function OurImpactRoute() {
  const comingSoon = getComingSoonConfig("/our-impact");

  return (
    <main id="main-content">
      {comingSoon ? <ComingSoonPage page={comingSoon} /> : <OurImpactPage />}
    </main>
  );
}
