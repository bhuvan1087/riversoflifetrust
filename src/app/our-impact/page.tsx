import { buildPageMetadata } from "@/lib/seo";
import { ComingSoonPage } from "@/site-pages/coming-soon/ComingSoonPage";
import { getComingSoonConfig } from "@/site-pages/coming-soon/comingSoonConfig";
import { OurImpactPage } from "@/site-pages/our-impact/OurImpactPage";
import impactPage from "@/data/impact.json";

export const metadata = buildPageMetadata({
  title: impactPage.metadata.title,
  description: impactPage.metadata.description,
  path: "/our-impact",
  image: "/images/impact/impact-hero.jpeg"
});

export default function OurImpactRoute() {
  const comingSoon = getComingSoonConfig("/our-impact");

  return (
    <main id="main-content">
      {comingSoon ? <ComingSoonPage page={comingSoon} /> : <OurImpactPage />}
    </main>
  );
}