import { buildPageMetadata } from "@/lib/seo";
import { ComingSoonPage } from "@/site-pages/coming-soon/ComingSoonPage";
import { getComingSoonConfig } from "@/site-pages/coming-soon/comingSoonConfig";
import { FounderPage } from "@/site-pages/founder/FounderPage";
import founderPage from "@/data/founder.json";

export const metadata = buildPageMetadata({
  title: founderPage.metadata.title,
  description: founderPage.metadata.description,
  path: "/founder",
  image: "/images/founder/founderImage.jpeg"
});

export default function FounderRoute() {
  const comingSoon = getComingSoonConfig("/founder");

  return (
    <main id="main-content">
      {comingSoon ? <ComingSoonPage page={comingSoon} /> : <FounderPage />}
    </main>
  );
}