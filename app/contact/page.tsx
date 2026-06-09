import type { Metadata } from "next"
import ContactPageClient from '../components/ContactPage'
import JsonLd from '../components/JsonLd'
import { ORGANIZATION_SCHEMA, CONTACT_SCHEMA } from '../lib/seo'

export const metadata: Metadata = {
  title: "Contact Us — Get a Cashmere Sample or Quote",
  description: "Contact Dongxiao Cashmere for product inquiries, sampling, and OEM/ODM projects. We respond within 24 hours.",
  openGraph: {
    title: "Contact Dongxiao Cashmere",
    description: "Get in touch for product inquiries, sampling, and OEM/ODM projects.",
    images: [{ url: "/screenshot.png", width: 1200, height: 630, alt: "Contact Dongxiao Cashmere" }],
  },
}

export default function ContactPage() {
  return (
    <>
      <JsonLd data={[ORGANIZATION_SCHEMA, CONTACT_SCHEMA]} />
      <ContactPageClient />
    </>
  )
}