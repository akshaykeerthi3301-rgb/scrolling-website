import type { Metadata } from "next";
import { Urbanist } from "next/font/google";
import { AdSenseScript } from "@/components/ads/adsense-script";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { getSiteUrl, profile } from "@/lib/site";
import "./globals.css";

const urbanist = Urbanist({ subsets: ["latin"], variable: "--ff-body", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: {
    default: `${profile.name} | AI product builder, IIM Sambalpur MBA`,
    template: `%s | ${profile.name}`,
  },
  description: profile.title,
  applicationName: profile.name,
  authors: [{ name: profile.name }],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: `${profile.name} | AI product builder, IIM Sambalpur MBA`,
    description: profile.title,
    url: getSiteUrl(),
    siteName: `${profile.name}`,
    images: ["/opengraph-image"],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${profile.name} | AI product builder, IIM Sambalpur MBA`,
    description: profile.title,
    images: ["/opengraph-image"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${urbanist.variable} h-full antialiased`}>
      <body className="min-h-full bg-paper text-ink">
        <SiteHeader />
        {children}
        <SiteFooter />
        <AdSenseScript />
      </body>
    </html>
  );
}
