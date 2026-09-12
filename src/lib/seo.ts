import type { Metadata } from "next";

export const siteConfig = {
  name: "Rivers of Life Trust",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.riversoflife.org.in",
  description:
    "Rivers of Life Trust is a registered non-profit charitable organization based in Hyderabad, Telangana, serving communities through humanitarian and community development initiatives.",
  image: "/images/home/logo.jpeg",
  email: "info.riversoflife@gmail.com",
  location: "Hyderabad, Telangana, India"
};

type SeoInput = {
  title: string;
  description: string;
  path?: string;
  image?: string;
  noIndex?: boolean;
};

export function absoluteUrl(path = "/") {
  return new URL(path, siteConfig.url).toString();
}

export function buildPageMetadata({ title, description, path = "/", image = siteConfig.image, noIndex = false }: SeoInput): Metadata {
  const url = absoluteUrl(path);
  const imageUrl = absoluteUrl(image);

  return {
    title,
    description,
    alternates: {
      canonical: url
    },
    openGraph: {
      title,
      description,
      url,
      siteName: siteConfig.name,
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: `${siteConfig.name} logo`
        }
      ],
      locale: "en_IN",
      type: "website"
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [imageUrl]
    },
    robots: noIndex
      ? {
          index: false,
          follow: true
        }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-image-preview": "large",
            "max-snippet": -1,
            "max-video-preview": -1
          }
        }
  };
}

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "NGO",
    name: siteConfig.name,
    url: siteConfig.url,
    logo: absoluteUrl(siteConfig.image),
    email: siteConfig.email,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Hyderabad",
      addressRegion: "Telangana",
      addressCountry: "IN"
    },
    areaServed: ["Telangana", "Andhra Pradesh"],
    sameAs: [
      "https://www.facebook.com/profile.php?id=61592993145113",
      "https://www.instagram.com/riversoflife_trust/",
      "https://www.youtube.com/"
    ]
  };
}