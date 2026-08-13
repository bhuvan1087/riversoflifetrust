import { ComingSoonPage } from "@/site-pages/coming-soon/ComingSoonPage";
import { getComingSoonConfig } from "@/site-pages/coming-soon/comingSoonConfig";
import { VisionMissionPage } from "@/site-pages/vision-mission/VisionMissionPage";

export default function VisionMissionRoute() {
  const comingSoon = getComingSoonConfig("/vision-mission");

  return (
    <main id="main-content">
      {comingSoon ? <ComingSoonPage page={comingSoon} /> : <VisionMissionPage />}
    </main>
  );
}
