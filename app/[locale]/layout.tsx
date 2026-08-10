import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { Geist, Geist_Mono } from "next/font/google";
import "../globals.css";
import Footer from "./components/Footer";
import Header from "./components/Header";
import FloatingIM from "./components/FloatingIM";
import CookieConsent from "./components/CookieConsent";
import JsonLd from "./components/JsonLd";
import { locales, type Locale, hreflangMap, seoMeta, factory, SITE_URL } from "../../lib/i18n/config";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist({ variable: "--font-geist-mono", subsets: ["latin"] });

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

type Props = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!locales.includes(locale as Locale)) return {};
  const meta = seoMeta[locale as Locale];

  // hreflang 替代链接 — 每语言互相指向
  const languages: Record<string, string> = {};
  for (const loc of locales) {
    languages[hreflangMap[loc]] = `${SITE_URL}/${loc}`;
  }
  languages["x-default"] = `${SITE_URL}/en`;

  return {
    metadataBase: new URL(SITE_URL),
    title: { default: meta.title, template: `%s | ${factory.name}` },
    description: meta.description,
    keywords: meta.keywords,
    authors: [{ name: factory.name }],
    creator: factory.name,
    alternates: {
      canonical: `${SITE_URL}/${locale}`,
      languages,
    },
    openGraph: {
      type: "website",
      locale: hreflangMap[locale as Locale],
      url: `${SITE_URL}/${locale}`,
      siteName: factory.name,
      title: meta.title,
      description: meta.description,
      images: [{ url: "/og-image.png", width: 1200, height: 630, alt: factory.name }],
    },
    twitter: {
      card: "summary_large_image",
      title: meta.title,
      description: meta.description,
      images: ["/og-image.png"],
    },
    robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } },
  };
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#1a1a1a",
};

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params;
  if (!locales.includes(locale as Locale)) notFound();

  // 全局 Organization Schema — 包含 Ordos 产地
  const orgSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${SITE_URL}/#organization`,
    name: factory.name,
    url: SITE_URL,
    logo: `${SITE_URL}/logo.png`,
    description: seoMeta[locale as Locale].description,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Industrial Park, Dongsheng District",
      addressLocality: "Ordos",
      addressRegion: "Inner Mongolia",
      postalCode: "017000",
      addressCountry: "CN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 39.6086,
      longitude: 109.7813,
    },
    contactPoint: [
      { "@type": "ContactPoint", telephone: factory.whatsapp, contactType: "sales", availableLanguage: ["English", "Chinese", "German", "French", "Japanese", "Korean"] },
      { "@type": "ContactPoint", email: factory.email, contactType: "customer service" },
    ],
    areaServed: ["Worldwide", "EU", "USA", "Japan", "Korea"],
  };

  return (
    <html lang={hreflangMap[locale as Locale]} className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-white text-neutral-900">
        <JsonLd data={orgSchema} />
        <Header locale={locale as Locale} />
        <div style={{ flex: 1 }}>{children}</div>
        <Footer locale={locale as Locale} />
        <FloatingIM locale={locale as Locale} />
        <CookieConsent locale={locale as Locale} />
      </body>
    </html>
  );
}