import menuPages from "@/data/menu-pages.json";
import { ComingSoonPage } from "@/site-pages/coming-soon/ComingSoonPage";

export default function GalleryRoute() {
  return (
    <main id="main-content">
      <ComingSoonPage page={menuPages.gallery} />
    </main>
  );
}
