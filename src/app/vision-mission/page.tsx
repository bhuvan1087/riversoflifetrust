import { buildPageMetadata } from "@/lib/seo";
import { ComingSoonPage } from "@/site-pages/coming-soon/ComingSoonPage";
import { getComingSoonConfig } from "@/site-pages/coming-soon/comingSoonConfig";
import { VisionMissionPage } from "@/site-pages/vision-mission/VisionMissionPage";
import visionPage from "@/data/vision-mission.json";

export const metadata = buildPageMetadata({
  title: visionPage.metadata.title,
  description: visionPage.metadata.description,
  path: "/vision-mission"
});

export default function VisionMissionRoute() {
  const comingSoon = getComingSoonConfig("/vision-mission");

  return (
    <main id="main-content">
      {comingSoon ? <ComingSoonPage page={comingSoon} /> : <VisionMissionPage />}
    </main>
  );
}