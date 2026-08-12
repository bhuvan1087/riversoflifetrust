import type { Metadata } from "next";
import { Footer } from "@/components/shared/Footer";
import { Header } from "@/components/shared/Header";
import homePage from "@/site-pages/home/home.json";
import "@/styles/globals.css";

export const metadata: Metadata = {
  title: homePage.metadata.title,
  description: homePage.metadata.description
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
      </body>
    </html>
  );
}
