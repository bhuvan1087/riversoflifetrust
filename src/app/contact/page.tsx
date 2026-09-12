import { buildPageMetadata } from "@/lib/seo";
import { ComingSoonPage } from "@/site-pages/coming-soon/ComingSoonPage";
import { getComingSoonConfig } from "@/site-pages/coming-soon/comingSoonConfig";
import { ContactPage } from "@/site-pages/contact/ContactPage";
import contactPage from "@/data/contact.json";

export const metadata = buildPageMetadata({
  title: contactPage.metadata.title,
  description: contactPage.metadata.description,
  path: "/contact",
  image: "/images/contact/contact-hero.jpg"
});

export default function ContactRoute() {
  const comingSoon = getComingSoonConfig("/contact");

  return (
    <main id="main-content">
      {comingSoon ? <ComingSoonPage page={comingSoon} /> : <ContactPage />}
    </main>
  );
}