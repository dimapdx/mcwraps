import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://magiccitywraps.com"),
  title: "Magic City Wraps | Premium Vehicle Wraps & PPF in Portland",
  description:
    "Luxury vehicle wraps, paint protection film, chrome delete, fleet graphics, and custom vinyl work in Portland, Oregon.",
  keywords: [
    "Portland vehicle wraps",
    "Portland PPF",
    "Magic City Wraps",
    "paint protection film Portland",
    "Tesla wrap Portland",
    "Porsche wrap Portland"
  ],
  openGraph: {
    title: "Magic City Wraps",
    description: "Premium Vehicle Wraps & Paint Protection in Portland, Oregon.",
    url: "https://magiccitywraps.com",
    siteName: "Magic City Wraps",
    images: [
      {
        url: "/images/og-business-info.jpg",
        width: 1200,
        height: 630,
        alt: "Magic City Wraps services and contact information"
      }
    ],
    locale: "en_US",
    type: "website"
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
