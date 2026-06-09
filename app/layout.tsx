import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Footer from "./components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.dongxiaocashmere.com"),
  title: {
    default: "Dongxiao Cashmere — Premium Cashmere Products from Inner Mongolia",
    template: "%s | Dongxiao Cashmere",
  },
  description: "Sourcing agent for premium Grade A cashmere products. Sweaters, scarves, and accessories crafted in Inner Mongolia. OEM/ODM available, MOQ from 50 pieces.",
  keywords: ["cashmere", "Grade A cashmere", "Inner Mongolia cashmere", "cashmere manufacturer", "OEM cashmere", "ODM cashmere", "cashmere supplier", "wholesale cashmere"],
  authors: [{ name: "Dongxiao Cashmere" }],
  creator: "Dongxiao Cashmere",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://www.dongxiaocashmere.com",
    siteName: "Dongxiao Cashmere",
    title: "Dongxiao Cashmere — Premium Cashmere Products from Inner Mongolia",
    description: "Sourcing agent for premium Grade A cashmere products. OEM/ODM available, MOQ from 50 pieces.",
    images: [{
      url: "/screenshot.png",
      width: 1200,
      height: 630,
      alt: "Dongxiao Cashmere products",
    }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Dongxiao Cashmere — Premium Cashmere from Inner Mongolia",
    description: "Sourcing agent for premium Grade A cashmere products. OEM/ODM available.",
    images: ["/screenshot.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  verification: {
    google: "your-google-site-verification-code", // replace with actual code
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
      <div style={{ flex: 1 }}>{children}</div>
      <Footer />
    </body>
    </html>
  );
}
