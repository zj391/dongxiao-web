import type { Metadata } from "next"
import ProductsPageClient from '../components/ProductsPage'
import JsonLd from '../components/JsonLd'
import { ORGANIZATION_SCHEMA, PRODUCTS_SCHEMA } from '../lib/seo'

export const metadata: Metadata = {
  title: "Product Catalog — Premium Cashmere Sweaters, Scarves & Accessories",
  description: "Browse Dongxiao's cashmere product catalog. 10+ style families, 300+ stock colors. Sweaters, scarves, beanies, and more. OEM/ODM available, MOQ from 50 pieces.",
  openGraph: {
    title: "Cashmere Product Catalog | Dongxiao Cashmere",
    description: "Premium Grade A cashmere products. 10+ styles, 300+ colors. OEM/ODM available.",
    images: [{ url: "/screenshot.png", width: 1200, height: 630, alt: "Dongxiao Cashmere Products" }],
  },
}

export default function ProductsPage() {
  return (
    <>
      <JsonLd data={[ORGANIZATION_SCHEMA, PRODUCTS_SCHEMA]} />
      <ProductsPageClient />
    </>
  )
}