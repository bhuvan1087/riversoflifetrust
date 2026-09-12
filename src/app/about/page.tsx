import { buildPageMetadata } from "@/lib/seo";
import { AboutPage } from "@/site-pages/about/AboutPage";
import { ComingSoonPage } from "@/site-pages/coming-soon/ComingSoonPage";
import { getComingSoonConfig } from "@/site-pages/coming-soon/comingSoonConfig";
import aboutPage from "@/data/about.json";

export const metadata = buildPageMetadata({
  title: aboutPage.metadata.title,
  description: aboutPage.metadata.description,
  path: "/about",
  image: "/images/about/aboutUs1.jpeg"
});

export default function AboutRoute() {
  const comingSoon = getComingSoonConfig("/about");

  return (
    <main id="main-content">
      {comingSoon ? <ComingSoonPage page={comingSoon} /> : <AboutPage />}
    </main>
  );
}