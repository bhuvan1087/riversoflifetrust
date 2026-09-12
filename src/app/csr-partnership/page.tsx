import { buildPageMetadata } from "@/lib/seo";
import { ComingSoonPage } from "@/site-pages/coming-soon/ComingSoonPage";
import { getComingSoonConfig } from "@/site-pages/coming-soon/comingSoonConfig";
import { CsrPartnershipPage } from "@/site-pages/csr-partnership/CsrPartnershipPage";
import csrPage from "@/data/csr.json";

export const metadata = buildPageMetadata({
  title: csrPage.metadata.title,
  description: csrPage.metadata.description,
  path: "/csr-partnership",
  image: "/images/csr/csr-hero.png"
});

export default function CsrPartnershipRoute() {
  const comingSoon = getComingSoonConfig("/csr-partnership");

  return (
    <main id="main-content">
      {comingSoon ? <ComingSoonPage page={comingSoon} /> : <CsrPartnershipPage />}
    </main>
  );
}