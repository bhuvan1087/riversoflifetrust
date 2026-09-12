import { buildPageMetadata } from "@/lib/seo";
import { DonateNowPage } from "@/site-pages/donate/DonateNowPage";
import donatePage from "@/site-pages/donate/donate.json";

export const metadata = buildPageMetadata({
  title: "Donate Now | Rivers of Life Trust",
  description: "Support Rivers of Life Trust with a donation to help community development and humanitarian service initiatives.",
  path: "/donate",
  image: "/images/donate/logo.jpeg"
});

export default function DonatePage() {
  return (
    <main id="main-content">
      <DonateNowPage config={donatePage} />
    </main>
  );
}