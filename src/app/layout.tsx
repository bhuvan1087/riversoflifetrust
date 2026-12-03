import type { Metadata, Viewport } from "next";
import { ComingSoonLanding } from "@/components/shared/ComingSoonLanding";
import "@/styles/globals.css";

export const metadata: Metadata = {
  title: "Coming Soon | Rivers of Life Trust",
  description: "The Rivers of Life Trust website is coming soon.",
  robots: {
    index: false,
    follow: false
  }
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5
};

export default function RootLayout() {
  return (
    <html lang="en">
      <body>
        <ComingSoonLanding />
      </body>
    </html>
  );
}
