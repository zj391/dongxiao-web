import type { Metadata } from "next"
import ShowroomPageClient from '../components/ShowroomPage'
import JsonLd from '../components/JsonLd'
import { ORGANIZATION_SCHEMA } from '../lib/seo'

export const metadata: Metadata = {
  title: "Virtual Showroom — Explore Our Cashmere Collection in 3D",
  description: "Explore Dongxiao's cashmere collection in our interactive virtual showroom. View sweaters, scarves, and accessories in detail.",
}

export default function ShowroomPage() {
  return (
    <>
      <JsonLd data={ORGANIZATION_SCHEMA} />
      <ShowroomPageClient />
    </>
  )
}