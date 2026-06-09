import type { Metadata } from "next"
import CompanyPageClient from '../components/CompanyPage'
import JsonLd from '../components/JsonLd'
import { ORGANIZATION_SCHEMA } from '../lib/seo'

export const metadata: Metadata = {
  title: "Our Company — Manufacturing Capabilities & Quality Standards",
  description: "Explore Dongxiao's manufacturing capabilities. Professional knitting, weaving, and finishing facilities in Inner Mongolia. GRS, Oeko-Tex, and ISO 9001 certified.",
}

export default function CompanyPage() {
  return (
    <>
      <JsonLd data={ORGANIZATION_SCHEMA} />
      <CompanyPageClient />
    </>
  )
}