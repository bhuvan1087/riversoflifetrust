import { ComingSoonPage } from "@/site-pages/coming-soon/ComingSoonPage";
import { getComingSoonConfig } from "@/site-pages/coming-soon/comingSoonConfig";

export default function GetInvolvedRoute() {
  const comingSoon = getComingSoonConfig("/get-involved");

  return (
    <main id="main-content">
      <ComingSoonPage page={comingSoon ?? { eyebrow: "Get Involved", title: "Coming Soon" }} />
    </main>
  );
}
