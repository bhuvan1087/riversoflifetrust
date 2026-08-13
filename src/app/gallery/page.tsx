import { ComingSoonPage } from "@/site-pages/coming-soon/ComingSoonPage";
import { getComingSoonConfig } from "@/site-pages/coming-soon/comingSoonConfig";

export default function GalleryRoute() {
  const comingSoon = getComingSoonConfig("/gallery");

  return (
    <main id="main-content">
      <ComingSoonPage page={comingSoon ?? { eyebrow: "Gallery", title: "Coming Soon" }} />
    </main>
  );
}
