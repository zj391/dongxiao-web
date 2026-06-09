// Shared SEO configuration for Dongxiao website
export const SITE_CONFIG = {
  siteName: "Dongxiao Cashmere",
  siteUrl: "https://www.dongxiaocashmere.com",
  ogImage: "/screenshot.png",
  locale: "en_US",
}

export const DEFAULT_METADATA = {
  siteName: SITE_CONFIG.siteName,
  ogImage: SITE_CONFIG.ogImage,
  twitter: { card: "summary_large_image" as const },
}

// Organization structured data (for all pages)
export const ORGANIZATION_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Dongxiao Cashmere",
  url: SITE_CONFIG.siteUrl,
  description: "Premium Grade A cashmere products from Inner Mongolia, China. OEM/ODM manufacturing.",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Inner Mongolia",
    addressCountry: "CN",
  },
  sameAs: [
    "https://www.instagram.com/dongxiaocashmere",
    "https://www.facebook.com/dongxiaocashmere",
    "https://www.linkedin.com/company/dongxiaocashmere",
  ],
}

// Product structured data (for products page)
export const PRODUCTS_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Dongxiao Cashmere Product Catalog",
  description: "Premium cashmere sweaters, scarves, and accessories. MOQ from 50 pieces, OEM/ODM available.",
  numberOfItems: 10,
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Classic Crew Neck", description: "2-ply 250g cashmere sweater, 120 colors available" },
    { "@type": "ListItem", position: 2, name: "Oversized Turtleneck", description: "3-ply 380g relaxed fit turtleneck sweater" },
    { "@type": "ListItem", position: 3, name: "Fine Gauge V-Neck", description: "1-ply 160g lightweight V-neck sweater" },
    { "@type": "ListItem", position: 4, name: "Woven Pashmina Scarf", description: "70×200cm plain weave cashmere scarf, 200+ colors" },
    { "@type": "ListItem", position: 5, name: "Chunky Knit Wrap", description: "180g chunky knit oversized cashmere wrap" },
    { "@type": "ListItem", position: 6, name: "Reversible Color-Block Scarf", description: "2-ply 120g two-tone reversible scarf" },
    { "@type": "ListItem", position: 7, name: "Full ODM Development", description: "Sketch to finished garment, full service" },
    { "@type": "ListItem", position: 8, name: "Private Label Program", description: "Custom branding, labels, and packaging" },
    { "@type": "ListItem", position: 9, name: "Cashmere Beanie", description: "2-ply 80g ribbed or plain knit beanie" },
    { "@type": "ListItem", position: 10, name: "Fingerless Gloves", description: "2-ply 50g elegant fingerless gloves" },
  ],
}

// Contact page structured data
export const CONTACT_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  name: "Contact Dongxiao Cashmere",
  description: "Get in touch for product inquiries, sampling, and OEM/ODM projects.",
  url: `${SITE_CONFIG.siteUrl}/contact`,
}