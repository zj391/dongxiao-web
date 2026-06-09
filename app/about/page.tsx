import type { Metadata } from "next"
import AboutPageClient from '../components/AboutPage'
import JsonLd from '../components/JsonLd'
import { ORGANIZATION_SCHEMA } from '../lib/seo'

export const metadata: Metadata = {
  title: "About Dongxiao — Our Story and Manufacturing Legacy",
  description: "Learn about Dongxiao Cashmere's heritage in Inner Mongolia. From raw cashmere sourcing to finished garments, we control every step of the supply chain.",
}

export default function AboutPage() {
  return (
    <>
      <JsonLd data={ORGANIZATION_SCHEMA} />
      <AboutPageClient />
    </>
  )
}