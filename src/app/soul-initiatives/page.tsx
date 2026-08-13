import { ComingSoonPage } from "@/site-pages/coming-soon/ComingSoonPage";
import { getComingSoonConfig } from "@/site-pages/coming-soon/comingSoonConfig";
import { SoulInitiativesPage } from "@/site-pages/soul-initiatives/SoulInitiativesPage";

export default function SoulInitiativesRoute() {
  const comingSoon = getComingSoonConfig("/soul-initiatives");

  return (
    <main id="main-content">
      {comingSoon ? <ComingSoonPage page={comingSoon} /> : <SoulInitiativesPage />}
    </main>
  );
}
