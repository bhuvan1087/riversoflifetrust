import { ComingSoonPage } from "@/site-pages/coming-soon/ComingSoonPage";
import { getComingSoonConfig } from "@/site-pages/coming-soon/comingSoonConfig";
import { ContactPage } from "@/site-pages/contact/ContactPage";

export default function ContactRoute() {
  const comingSoon = getComingSoonConfig("/contact");

  return (
    <main id="main-content">
      {comingSoon ? <ComingSoonPage page={comingSoon} /> : <ContactPage />}
    </main>
  );
}
