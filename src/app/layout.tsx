import type { Metadata, Viewport } from "next";
import { Footer } from "@/components/shared/Footer";
import { Header } from "@/components/shared/Header";
import { organizationSchema, siteConfig } from "@/lib/seo";
import homePage from "@/site-pages/home/home.json";
import "@/styles/globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: homePage.metadata.title,
    template: "%s | Rivers of Life Trust"
  },
  description: homePage.metadata.description,
  applicationName: siteConfig.name,
  authors: [{ name: siteConfig.name }],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  keywords: [
    "Rivers of Life Trust",
    "Hyderabad NGO",
    "Telangana charity",
    "community development",
    "humanitarian service",
    "SOUL initiatives",
    "CSR partnership"
  ],
  alternates: {
    canonical: siteConfig.url
  },
  openGraph: {
    title: homePage.metadata.title,
    description: homePage.metadata.description,
    url: siteConfig.url,
    siteName: siteConfig.name,
    images: [
      {
        url: "/images/home/logo.jpeg",
        width: 1200,
        height: 630,
        alt: "Rivers of Life Trust logo"
      }
    ],
    locale: "en_IN",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: homePage.metadata.title,
    description: homePage.metadata.description,
    images: ["/images/home/logo.jpeg"]
  },
  robots: {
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

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5
};

function resolvePageImage(image: { imageKey: string; alt: string }) {
  return {
    src: homePage.images[image.imageKey as keyof typeof homePage.images],
    alt: image.alt
  };
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#main-content">Skip to content</a>
        <Header content={{ ...homePage.header, logo: resolvePageImage(homePage.header.logo) }} />
        {children}
        <Footer content={{ ...homePage.footer, logo: resolvePageImage(homePage.footer.logo) }} />
        <script
          type="application/ld+json"
          suppressHydrationWarning
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema()) }}
        />
      </body>
    </html>
  );
}