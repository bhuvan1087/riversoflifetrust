import { buildPageMetadata } from "@/lib/seo";
import { GalleryPage } from "@/site-pages/gallery/GalleryPage";
import galleryData from "@/data/gallery.json";

export const metadata = buildPageMetadata({
  title: galleryData.hero.title,
  description: galleryData.hero.description,
  path: "/gallery",
  image: "/images/home/heroSection1.jpeg"
});

export default function GalleryRoute() {
  return <GalleryPage />;
}