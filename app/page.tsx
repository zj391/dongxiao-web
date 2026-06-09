import type { Metadata } from "next"
import DongxiaoHomepage from './components/DongxiaoHomepage'
import JsonLd from './components/JsonLd'
import { ORGANIZATION_SCHEMA } from './lib/seo'

export const metadata: Metadata = {
  title: "Dongxiao Cashmere — Premium Cashmere Products from Inner Mongolia",
  description: "Sourcing agent for premium Grade A cashmere products. Sweaters, scarves, and accessories crafted in Inner Mongolia. OEM/ODM available, MOQ from 50 pieces.",
}

export default function HomePage() {
  return (
    <>
      <JsonLd data={ORGANIZATION_SCHEMA} />
      <DongxiaoHomepage />
    </>
  )
}