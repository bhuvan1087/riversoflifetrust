import { buildPageMetadata } from "@/lib/seo";
import { ComingSoonPage } from "@/site-pages/coming-soon/ComingSoonPage";
import { getComingSoonConfig } from "@/site-pages/coming-soon/comingSoonConfig";
import { SoulInitiativesPage } from "@/site-pages/soul-initiatives/SoulInitiativesPage";
import soulPage from "@/data/soul.json";

export const metadata = buildPageMetadata({
  title: soulPage.metadata.title,
  description: soulPage.metadata.description,
  path: "/soul-initiatives",
  image: "/images/soul/soul-hero.jpeg"
});

export default function SoulInitiativesRoute() {
  const comingSoon = getComingSoonConfig("/soul-initiatives");

  return (
    <main id="main-content">
      {comingSoon ? <ComingSoonPage page={comingSoon} /> : <SoulInitiativesPage />}
    </main>
  );
}