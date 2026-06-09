import type { Metadata } from "next"
import SustainabilityPageClient from "../components/SustainabilityPage"
import JsonLd from "../components/JsonLd"
import { ORGANIZATION_SCHEMA } from "../lib/seo"

export const metadata: Metadata = {
  title: "Sustainability — Ethical Cashmere from Inner Mongolia",
  description: "Dongxiao's commitment to sustainable and ethical cashmere production. GRS certified, responsible grazing practices, and transparent supply chain from raw fiber to finished product.",
}

export default function SustainabilityPage() {
  return (
    <>
      <JsonLd data={ORGANIZATION_SCHEMA} />
      <SustainabilityPageClient />
    </>
  )
}