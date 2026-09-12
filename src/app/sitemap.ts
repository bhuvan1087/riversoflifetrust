import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/seo";

const indexableRoutes = [
  "",
  "/about",
  "/founder",
  "/soul-initiatives",
  "/our-impact",
  "/csr-partnership",
  "/gallery",
  "/contact",
  "/donate",
  "/vision-mission"
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return indexableRoutes.map((route) => ({
    url: new URL(route || "/", siteConfig.url).toString(),
    lastModified,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : route === "/donate" || route === "/contact" ? 0.9 : 0.7
  }));
}