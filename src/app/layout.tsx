import { siteName, siteUrl } from "@/app/site";
import Footer from "@/components/layout/footer";
import SiteHeader from "@/components/layout/site-header";
import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  weight: ["400", "700", "800"],
  subsets: ["latin"],
  display: "swap",
});

const title = `${siteName} | News and top stories`;
const description =
  "The lead story, the newest headlines and three top reads on one page, from Web 3.0 to retro PCs and gaming.";

const shareImage = {
  url: "/opengraph-image.jpg",
  width: 1200,
  height: 630,
  alt: "The W. news homepage leading with The Bright Future of Web 3.0, beside the name W. on a very dark blue ground.",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: {
    title,
    description,
    url: "/",
    siteName,
    locale: "en_US",
    type: "website",
    images: [shareImage],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [shareImage],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#fffdfa",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} antialiased`}>
      <body className="relative flex min-h-dvh flex-col">
        <SiteHeader />
        {children}
        <Footer />
      </body>
    </html>
  );
}
