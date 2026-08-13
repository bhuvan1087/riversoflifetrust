import { ComingSoonPage } from "@/site-pages/coming-soon/ComingSoonPage";
import { getComingSoonConfig } from "@/site-pages/coming-soon/comingSoonConfig";
import { CsrPartnershipPage } from "@/site-pages/csr-partnership/CsrPartnershipPage";

export default function CsrPartnershipRoute() {
  const comingSoon = getComingSoonConfig("/csr-partnership");

  return (
    <main id="main-content">
      {comingSoon ? <ComingSoonPage page={comingSoon} /> : <CsrPartnershipPage />}
    </main>
  );
}
