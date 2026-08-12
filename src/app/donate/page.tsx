import { DonateNowPage } from "@/site-pages/donate/DonateNowPage";
import donatePage from "@/site-pages/donate/donate.json";

export default function DonatePage() {
  return (
    <main id="main-content">
      <DonateNowPage config={donatePage} />
    </main>
  );
}
