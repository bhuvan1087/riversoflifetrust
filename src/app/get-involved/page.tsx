import { buildPageMetadata } from "@/lib/seo";
import { ComingSoonPage } from "@/site-pages/coming-soon/ComingSoonPage";
import { getComingSoonConfig } from "@/site-pages/coming-soon/comingSoonConfig";

export const metadata = buildPageMetadata({
  title: "Get Involved | Rivers of Life Trust",
  description: "Get involved with Rivers of Life Trust through volunteering, partnerships, donations, and community support.",
  path: "/get-involved",
  noIndex: true
});

export default function GetInvolvedRoute() {
  const comingSoon = getComingSoonConfig("/get-involved");

  return (
    <main id="main-content">
      <ComingSoonPage page={comingSoon ?? { eyebrow: "Get Involved", title: "Coming Soon" }} />
    </main>
  );
}