import type { Metadata } from "next";
import { GoogleAnalytics } from "@next/third-parties/google";
import { Geist } from "next/font/google";
import "./globals.css";

import OrganizationSchema from "./components/seo/organization-schema";
import WebsiteSchema from "./components/seo/website-schema";

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
  display: "swap",
});

const siteName = "LoisBanks Beauty";
const siteUrl =
  process.env.NEXT_PUBLIC_APP_URL || "https://loisbanksbeauty.com";

const title =
  "LoisBanks Beauty | Premium Human Hair Wigs in Lagos, Nigeria";
const description =
  "Shop premium human hair wigs at LoisBanks Beauty. Discover luxury wigs at great prices. Order online worldwide or visit our store in Lekki, Lagos.";

const ogImage =
  "https://res.cloudinary.com/datpkisht/image/upload/v1787147828/i1avstooywwwrsd0l99t.jpg";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  title: {
    default: title,
    template: `%s | ${siteName}`,
  },

  description,

  applicationName: siteName,

  keywords: [
    "LoisBanks Beauty",
    "hair vendors in Lagos",
    "human hair wig vendors in Lagos",
    "human hair wigs in Lagos",
    "wig vendors in Lekki",
    "human hair wigs in Lekki",
    "hair vendors in Lekki Lagos",
    "human hair wigs Nigeria",
    "luxury wigs in Lagos",
    "100% human hair wigs",
    "premium wig store in Lagos",
    "human hair extensions Nigeria",
  ],

  authors: [{ name: siteName }],
  creator: siteName,
  publisher: siteName,

  openGraph: {
    type: "website",
    locale: "en_NG",
    siteName,
    title,
    description,
    images: [
      {
        url: ogImage,
        width: 1200,
        height: 630,
        alt: "LoisBanks Beauty - Premium Human Hair Wigs in Lagos, Nigeria",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [ogImage],
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={geist.variable}>
      <body className="bg-white text-black antialiased">
        <WebsiteSchema />
        <OrganizationSchema />
        {children}
        <GoogleAnalytics gaId="G-C1HWX0D2PR" />
      </body>
    </html>
  );
}