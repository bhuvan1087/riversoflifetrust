import { buildPageMetadata } from "@/lib/seo";
import { HomePage } from "@/site-pages/home/HomePage";
import homePage from "@/site-pages/home/home.json";

export const metadata = buildPageMetadata({
  title: homePage.metadata.title,
  description: homePage.metadata.description,
  path: "/",
  image: "/images/home/heroSection1.jpeg"
});

export default function Home() {
  return <HomePage />;
}