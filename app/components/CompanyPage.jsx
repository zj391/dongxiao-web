'use client'
import { useState, useEffect, useRef } from "react"
import SharedNav from './SharedNav'
import DongxiaoLogo from './DongxiaoLogo'

const T = {
  cream: "#FAF7F2", creamDark: "#F0EBE1", creamMid: "#E8E0D3",
  bark: "#6B4F3A", barkLight: "#8B6B52", barkFaint: "#C4A98A",
  soil: "#3D2B1F", soilMid: "#5C3D2A",
  sand: "#E8D5BC", sandLight: "#F0E6D3",
  white: "#FFFDF9",
  border: "rgba(107,79,58,0.12)", borderMid: "rgba(107,79,58,0.22)",
  tealBg: "#E1F5EE", tealText: "#085041",
  amberBg: "#FAEEDA", amberText: "#633806",
  grayBg: "#EDE8E0", grayText: "#5C3D2A",
}

function useScrollReveal(threshold = 0.12) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect() } }, { threshold })
    obs.observe(el)
    return () => obs.disconnect()
  }, [threshold])
  return [ref, visible]
}

function Pill({ children, color = "gray" }) {
  const map = { gray: [T.grayBg, T.grayText], teal: [T.tealBg, T.tealText], amber: [T.amberBg, T.amberText] }
  const [bg, fg] = map[color]
  return <span className="pill-hover" style={{ fontSize: 10, fontWeight: 600, padding: "4px 12px", borderRadius: 99, background: bg, color: fg, display: "inline-block", letterSpacing: "0.04em" }}>{children}</span>
}

// ─── Hero ─────────────────────────────────────────────────────────────────────
function Hero() {
  return (
    <section style={{ position: "relative", overflow: "hidden", borderBottom: `0.5px solid ${T.border}` }}>
      {/* Background */}
      <div style={{ position: "absolute", inset: 0, background: `linear-gradient(150deg, #FFFDF9 0%, #FAF7F2 25%, #F0E6D3 60%, #E8D5BC 100%)`, zIndex: 0 }} />
      <div style={{ position: "absolute", top: -120, right: -80, width: 520, height: 520, borderRadius: "50%", background: `radial-gradient(circle, rgba(196,169,138,0.28) 0%, transparent 60%)`, pointerEvents: "none" }} />
      <div style={{ position: "absolute", bottom: -100, left: -100, width: 460, height: 360, borderRadius: "50%", background: `radial-gradient(circle, rgba(107,79,58,0.10) 0%, transparent 65%)`, pointerEvents: "none" }} />

      <div style={{ position: "relative", zIndex: 1, maxWidth: 860, margin: "0 auto", padding: "64px 64px 0", textAlign: "center" }}>
        {/* Eyebrow */}
        <div style={{ display: "inline-flex", alignItems: "center", gap: 8, marginBottom: 28, background: T.grayBg, padding: "6px 16px", borderRadius: 99 }}>
          <span style={{ width: 6, height: 6, borderRadius: "50%", background: T.bark, display: "inline-block" }} />
          <span style={{ fontSize: 10, fontWeight: 500, letterSpacing: "0.12em", textTransform: "uppercase", color: T.barkLight }}>Company Profile · Est. 2012</span>
        </div>

        <h1 style={{
          fontFamily: "Georgia, 'Times New Roman', serif", fontSize: 48, fontWeight: 400, lineHeight: 1.15,
          color: T.soil, marginBottom: 20,
          animation: "fadeUp 0.7s cubic-bezier(0.22,1,0.36,1) 0.2s both",
        }}>
          From Inner Mongolia<br />
          <em style={{ fontStyle: "italic", color: T.barkFaint }}>to the world.</em>
        </h1>

        <p style={{
          fontSize: 15, color: T.barkLight, lineHeight: 1.8, maxWidth: 500, margin: "0 auto 40px",
          animation: "fadeUp 0.7s cubic-bezier(0.22,1,0.36,1) 0.4s both",
        }}>
          Dongxiao Cashmere is a vertically integrated manufacturer based in Ordos, Inner Mongolia. We spin, knit, dye, and finish cashmere garments for fashion brands, boutiques, and private label buyers across 12 export markets.
        </p>

        <div style={{ display: "flex", gap: 12, justifyContent: "center", marginBottom: 0, animation: "fadeUp 0.7s cubic-bezier(0.22,1,0.36,1) 0.55s both" }}>
          <a href="/contact" className="btn-primary" style={{ fontSize: 14, padding: "12px 30px", boxShadow: "0 4px 16px rgba(107,79,58,0.25)", position: "relative", overflow: "hidden" }}>Get in Touch</a>
          <a href="/products" className="btn-secondary" style={{ fontSize: 14, padding: "12px 30px", position: "relative", overflow: "hidden" }}>View Products</a>
        </div>
      </div>

      {/* Stats strip */}
      <div style={{
        display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 0,
        borderTop: `0.5px solid ${T.border}`, position: "relative", zIndex: 1, marginTop: 56,
      }}>
        {[
          ["2012", "Year founded"], ["300+", "Skilled craftspeople"],
          ["12", "Export markets"], ["200k", "Pieces per year"],
        ].map(([n, l], i) => (
          <div key={n} style={{
            padding: "28px 24px", borderRight: i < 3 ? `0.5px solid ${T.border}` : "none",
            background: i % 2 === 0 ? T.white : T.creamDark, textAlign: "center",
          }}>
            <div style={{ fontSize: 26, fontWeight: 500, color: T.soil, fontFamily: "Georgia, serif" }}>{n}</div>
            <div style={{ fontSize: 11, color: T.barkLight, marginTop: 4 }}>{l}</div>
          </div>
        ))}
      </div>

      {/* Gold bar */}
      <div style={{ height: 3, background: `linear-gradient(90deg, transparent 0%, ${T.bark} 20%, ${T.barkFaint} 50%, ${T.bark} 80%, transparent 100%)`, position: "relative", zIndex: 1 }} />
    </section>
  )
}

// ─── Overview ─────────────────────────────────────────────────────────────────
function Overview() {
  const [ref, visible] = useScrollReveal(0.1)
  return (
    <section style={{ padding: "72px 64px", borderBottom: `0.5px solid ${T.border}`, background: T.white }}>
      <div ref={ref} className={`reveal-group ${visible ? "visible" : ""}`} style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 64, alignItems: "center" }}>
        <div>
          <Pill color="teal">Who we are</Pill>
          <h2 style={{ fontFamily: "Georgia, serif", fontSize: 26, fontWeight: 400, color: T.soil, marginTop: 14, marginBottom: 16, lineHeight: 1.25 }}>
            A manufacturer, not<br />a trading company.
          </h2>
          <p style={{ fontSize: 14, color: T.barkLight, lineHeight: 1.8, marginBottom: 16 }}>
            Dongxiao was established in Ordos, Inner Mongolia in 2012 with a single workshop and a straightforward conviction: that the world's finest cashmere deserved better global representation.
          </p>
          <p style={{ fontSize: 14, color: T.barkLight, lineHeight: 1.8 }}>
            Today we operate a 28,000 sqm production facility with 300+ skilled craftspeople. Every stage — from raw fiber sourcing to finished garment — happens under one roof. We don't outsource finishing, and we don't rebrand other manufacturers' work.
          </p>
          <div style={{ marginTop: 24, display: "flex", gap: 10 }}>
            <a href="/about" className="btn-primary" style={{ fontSize: 12, padding: "9px 20px", position: "relative", overflow: "hidden" }}>Our story →</a>
            <a href="/company" className="btn-secondary" style={{ fontSize: 12, padding: "9px 20px", position: "relative", overflow: "hidden" }}>Company profile</a>
          </div>
        </div>
        <div style={{ background: `linear-gradient(135deg, ${T.soilMid} 0%, ${T.bark} 60%, ${T.barkFaint} 100%)`, borderRadius: 20, height: 300, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 12, position: "relative", overflow: "hidden" }}>
          <div style={{ position: "absolute", width: 180, height: 180, borderRadius: "50%", border: "0.5px solid rgba(255,255,255,0.08)", top: "50%", left: "50%", transform: "translate(-50%,-50%)", animation: "float 5s ease-in-out infinite" }} />
          <DongxiaoLogo size={56} showText={false} light={true} />
          <span style={{ fontSize: 11, background: "rgba(255,255,255,0.12)", color: T.sandLight, border: "0.5px solid rgba(255,255,255,0.2)", borderRadius: 99, padding: "5px 14px", fontWeight: 500 }}>Ordos · Inner Mongolia</span>
          <div style={{ fontSize: 11, color: T.barkFaint, opacity: 0.8 }}>1,000m+ altitude · Extreme climate</div>
        </div>
      </div>
    </section>
  )
}

// ─── Numbers ──────────────────────────────────────────────────────────────────
function Numbers() {
  const [ref, visible] = useScrollReveal(0.1)
  const stats = [
    ["20+", "Years in manufacturing", T.soilMid],
    ["14.5µm", "Average fiber diameter", T.bark],
    ["50 pcs", "Minimum order quantity", T.soilMid],
    ["98%", "Repeat order rate", T.bark],
  ]
  return (
    <section style={{ padding: "64px 64px", borderBottom: `0.5px solid ${T.border}`, background: T.creamDark }}>
      <div style={{ textAlign: "center", marginBottom: 40 }}>
        <div style={{ fontSize: 10, fontWeight: 500, letterSpacing: "0.12em", textTransform: "uppercase", color: T.barkFaint, marginBottom: 8 }}>By the numbers</div>
        <h2 style={{ fontFamily: "Georgia, serif", fontSize: 26, fontWeight: 400, color: T.soil }}>The metrics our clients<br />track over time</h2>
      </div>
      <div ref={ref} className={`reveal-group ${visible ? "visible" : ""}`} style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 14 }}>
        {stats.map(([n, l, bg]) => (
          <div key={n} className="card-hover" style={{ background: `linear-gradient(135deg, ${bg}, ${T.bark})`, borderRadius: 16, padding: "28px 20px", textAlign: "center" }}>
            <div style={{ fontFamily: "Georgia, serif", fontSize: 30, fontWeight: 400, color: T.cream }}>{n}</div>
            <div style={{ fontSize: 12, color: T.sandLight, marginTop: 6, opacity: 0.85 }}>{l}</div>
          </div>
        ))}
      </div>
    </section>
  )
}

// ─── Milestones ───────────────────────────────────────────────────────────────
function Milestones() {
  const [ref, visible] = useScrollReveal(0.1)
  const events = [
    { year: "2012", title: "Founded in Ordos", desc: "Dongxiao established with a single knitting workshop and a commitment to Grade A fiber." },
    { year: "2014", title: "First export orders", desc: "First international shipments to South Korea and Japan. Word-of-mouth drives early growth." },
    { year: "2016", title: "Factory expansion", desc: "Production capacity doubled. Dedicated quality control department established." },
    { year: "2018", title: "ISO 9001 certified", desc: "Formal quality management system implemented and certified after rigorous audit." },
    { year: "2020", title: "OEKO-TEX & GRS", desc: "Sustainability certifications achieved, marking commitment to responsible sourcing." },
    { year: "2022", title: "European market entry", desc: "First major OEM partnerships with UK, France, and Germany boutique brands." },
    { year: "2024", title: "300+ staff, 12 markets", desc: "Team grows to 300+ craftspeople. Now serving 12 countries across 4 continents." },
    { year: "2026", title: "Digital sourcing platform", desc: "International website with AI-powered buyer support launches." },
  ]
  return (
    <section style={{ padding: "72px 64px", borderBottom: `0.5px solid ${T.border}`, background: T.white }}>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 64, alignItems: "start" }}>
        <div>
          <Pill color="gray">Our timeline</Pill>
          <h2 style={{ fontFamily: "Georgia, serif", fontSize: 26, fontWeight: 400, color: T.soil, marginTop: 14, lineHeight: 1.25 }}>
            Fourteen years of<br />building on craft.
          </h2>
          <p style={{ fontSize: 14, color: T.barkLight, lineHeight: 1.75, marginTop: 16 }}>
            From a single workshop in 2012 to a vertically integrated facility serving 12 export markets — every milestone was built on the same principle: consistent quality earns long-term partnerships.
          </p>
          <a href="/about" style={{ display: "inline-block", marginTop: 24, fontSize: 12, color: T.bark, fontWeight: 500, textDecoration: "none" }}>
            Full company story →
          </a>
        </div>
        <div ref={ref} className={`reveal-group ${visible ? "visible" : ""}`} style={{ display: "flex", flexDirection: "column", gap: 0 }}>
          {events.map((e, i) => (
            <div key={e.year} className="card-hover" style={{ display: "flex", gap: 16, alignItems: "flex-start", padding: "14px 0", borderBottom: i < events.length - 1 ? `0.5px solid ${T.border}` : "none" }}>
              <div style={{ width: 48, flexShrink: 0, textAlign: "right" }}>
                <div style={{ fontSize: 13, fontWeight: 600, color: T.bark, fontFamily: "Georgia, serif" }}>{e.year}</div>
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 13, fontWeight: 500, color: T.soil, marginBottom: 4 }}>{e.title}</div>
                <div style={{ fontSize: 12, color: T.barkLight, lineHeight: 1.6 }}>{e.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ─── Values ───────────────────────────────────────────────────────────────────
function Values() {
  const [ref, visible] = useScrollReveal(0.1)
  const values = [
    { icon: "🌿", title: "Honest sourcing", desc: "Every batch of fiber is traceable to its source region. We publish origin certificates and welcome third-party audits.", color: "gray" },
    { icon: "🤝", title: "Long-term partnerships", desc: "98% of clients place repeat orders. We treat every brand — ordering 50 or 50,000 pieces — as a long-term partner.", color: "teal" },
    { icon: "⚒", title: "Craft over speed", desc: "We run our lines at the pace quality demands. Pre-shipment inspection is standard. We'd rather delay than ship something we're not proud of.", color: "amber" },
  ]
  return (
    <section style={{ padding: "72px 64px", borderBottom: `0.5px solid ${T.border}`, background: T.creamDark }}>
      <div style={{ marginBottom: 40 }}>
        <Pill color="gray">What we stand for</Pill>
        <h2 style={{ fontFamily: "Georgia, serif", fontSize: 26, fontWeight: 400, color: T.soil, marginTop: 14 }}>Values we don't<br />compromise on</h2>
      </div>
      <div ref={ref} className={`reveal-group ${visible ? "visible" : ""}`} style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 14 }}>
        {values.map(v => (
          <div key={v.title} className="card-hover" style={{ border: `0.5px solid ${T.border}`, borderRadius: 16, padding: "26px 24px", background: T.white }}>
            <div style={{ width: 44, height: 44, borderRadius: 10, background: T.creamDark, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, marginBottom: 18 }}>{v.icon}</div>
            <div style={{ fontSize: 15, fontWeight: 500, color: T.soil, marginBottom: 8 }}>{v.title}</div>
            <p style={{ fontSize: 13, color: T.barkLight, lineHeight: 1.7 }}>{v.desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

// ─── Factory ───────────────────────────────────────────────────────────────────
function Factory() {
  const [ref, visible] = useScrollReveal(0.1)
  const facts = [
    ["🏭", "Factory size", "28,000 sqm production facility in Ordos, Inner Mongolia"],
    ["🧶", "Knitting lines", "120+ computerized knitting machines, 12 gauge to 3 gauge"],
    ["🎨", "Dyeing capacity", "In-house yarn dyeing, 10kg minimum, Pantone-matched"],
    ["🔬", "QC lab", "On-site fiber testing — micron count, pilling resistance, wash fastness"],
    ["📦", "Annual output", "Up to 200,000 finished pieces per year"],
    ["✈", "Lead times", "Sampling 7–10 days · Bulk 30–45 days FOB Tianjin"],
  ]
  return (
    <section style={{ padding: "72px 64px", borderBottom: `0.5px solid ${T.border}`, background: T.white }}>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 64, alignItems: "center" }}>
        <div>
          <Pill color="teal">Our facility</Pill>
          <h2 style={{ fontFamily: "Georgia, serif", fontSize: 26, fontWeight: 400, color: T.soil, marginTop: 14, marginBottom: 16, lineHeight: 1.25 }}>
            Built for quality<br />at scale.
          </h2>
          <p style={{ fontSize: 14, color: T.barkLight, lineHeight: 1.8, marginBottom: 28 }}>
            Our Ordos facility is purpose-built for premium cashmere production. Every stage — from yarn winding to final pressing — happens under one roof, giving us complete control over quality and timeline.
          </p>
          <div style={{ display: "flex", gap: 10 }}>
            <a href="/contact" className="btn-primary" style={{ fontSize: 12, padding: "9px 20px", position: "relative", overflow: "hidden" }}>Request a factory visit →</a>
          </div>
        </div>
        <div ref={ref} className={`reveal-group ${visible ? "visible" : ""}`} style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
          {facts.map(([icon, title, desc]) => (
            <div key={title} className="card-hover" style={{ background: T.creamDark, border: `0.5px solid ${T.border}`, borderRadius: 12, padding: "16px 18px" }}>
              <div style={{ fontSize: 20, marginBottom: 10 }}>{icon}</div>
              <div style={{ fontSize: 12, fontWeight: 500, color: T.soil, marginBottom: 4 }}>{title}</div>
              <div style={{ fontSize: 11, color: T.barkLight, lineHeight: 1.5 }}>{desc}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ─── Team ─────────────────────────────────────────────────────────────────────
function Team() {
  const [ref, visible] = useScrollReveal(0.1)
  const members = [
    { initials: "ZJ", name: "Zhang Wei", role: "Founder & General Manager", desc: "Born in Ordos. Founded Dongxiao with the conviction that Inner Mongolia's fiber deserved better global representation." },
    { initials: "LM", name: "Li Ming", role: "Head of Production", desc: "20+ years in knitwear manufacturing. Oversees all knitting and finishing operations with zero tolerance for quality drift." },
    { initials: "WX", name: "Wang Xia", role: "International Sales Director", desc: "Manages buyer relationships across Europe, North America, and the Middle East. Fluent in English and French." },
    { initials: "CY", name: "Chen Yu", role: "Quality Control Manager", desc: "Leads the QC team through every production stage. Nothing ships without her sign-off." },
  ]
  return (
    <section style={{ padding: "72px 64px", borderBottom: `0.5px solid ${T.border}`, background: T.creamDark }}>
      <div style={{ marginBottom: 40 }}>
        <Pill color="gray">Leadership</Pill>
        <h2 style={{ fontFamily: "Georgia, serif", fontSize: 26, fontWeight: 400, color: T.soil, marginTop: 14 }}>The people behind<br />the product</h2>
      </div>
      <div ref={ref} className={`reveal-group ${visible ? "visible" : ""}`} style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12 }}>
        {members.map(m => (
          <div key={m.name} className="card-hover" style={{ border: `0.5px solid ${T.border}`, borderRadius: 14, padding: "22px 20px", background: T.white }}>
            <div style={{ width: 48, height: 48, borderRadius: "50%", background: `linear-gradient(135deg, ${T.soilMid}, ${T.bark})`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 15, fontWeight: 500, color: T.cream, marginBottom: 14 }}>
              {m.initials}
            </div>
            <div style={{ fontSize: 13, fontWeight: 500, color: T.soil, marginBottom: 3 }}>{m.name}</div>
            <div style={{ fontSize: 11, color: T.bark, marginBottom: 10 }}>{m.role}</div>
            <p style={{ fontSize: 11, color: T.barkLight, lineHeight: 1.65 }}>{m.desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

// ─── Certifications ───────────────────────────────────────────────────────────
function Certifications() {
  const [ref, visible] = useScrollReveal(0.1)
  const certs = [
    { icon: "🌿", name: "GRS Certified", full: "Global Recycled Standard", desc: "Verifies recycled content of blended yarns and responsible processing throughout our supply chain." },
    { icon: "✅", name: "OEKO-TEX Standard 100", full: "Confidence in Textiles", desc: "Every component — fiber, yarn, dye, accessory — is tested for harmful substances." },
    { icon: "📋", name: "ISO 9001:2015", full: "Quality Management System", desc: "Production and quality processes meet the highest international standards." },
    { icon: "🔬", name: "SGS Qualified Supplier", full: "Independent Testing", desc: "Regular third-party audits and product testing by the world's leading inspection company." },
  ]
  return (
    <section style={{ padding: "72px 64px", borderBottom: `0.5px solid ${T.border}`, background: T.white }}>
      <div style={{ marginBottom: 40 }}>
        <Pill color="gray">Certifications</Pill>
        <h2 style={{ fontFamily: "Georgia, serif", fontSize: 26, fontWeight: 400, color: T.soil, marginTop: 14 }}>Third-party verified.<br />Always.</h2>
        <p style={{ fontSize: 14, color: T.barkLight, lineHeight: 1.7, maxWidth: 420, marginTop: 12 }}>
          We don't ask buyers to take our word for it. Every certification is independently verified and available for download on request.
        </p>
      </div>
      <div ref={ref} className={`reveal-group ${visible ? "visible" : ""}`} style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12 }}>
        {certs.map(c => (
          <div key={c.name} className="card-hover" style={{ border: `0.5px solid ${T.border}`, borderRadius: 14, padding: "22px 20px", background: T.creamDark }}>
            <div style={{ fontSize: 26, marginBottom: 14 }}>{c.icon}</div>
            <div style={{ fontSize: 13, fontWeight: 500, color: T.soil, marginBottom: 3 }}>{c.name}</div>
            <div style={{ fontSize: 10, color: T.bark, marginBottom: 10, fontStyle: "italic" }}>{c.full}</div>
            <p style={{ fontSize: 11, color: T.barkLight, lineHeight: 1.65 }}>{c.desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

// ─── CTA ──────────────────────────────────────────────────────────────────────
function CTA() {
  return (
    <section style={{ padding: "72px 64px", background: `linear-gradient(135deg, ${T.soilMid} 0%, ${T.bark} 60%, ${T.barkFaint} 100%)`, position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", width: 500, height: 500, borderRadius: "50%", border: "0.5px solid rgba(255,255,255,0.06)", top: "50%", left: "60%", transform: "translate(-50%,-50%)" }} />
      <div style={{ position: "relative", maxWidth: 520 }}>
        <Pill color="teal">Next step</Pill>
        <h2 style={{ fontFamily: "Georgia, serif", fontSize: 32, fontWeight: 400, color: T.cream, marginTop: 18, marginBottom: 14, lineHeight: 1.25 }}>
          Ready to work with<br />a manufacturer you can trust?
        </h2>
        <p style={{ fontSize: 14, color: T.sandLight, marginBottom: 30, lineHeight: 1.8, opacity: 0.88 }}>
          Request a free sample pack — our most popular styles, delivered to your door within 10 business days.
        </p>
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
          <a href="/contact" className="btn-primary" style={{ background: T.cream, color: T.bark, fontSize: 14, padding: "12px 30px", boxShadow: "0 4px 20px rgba(0,0,0,0.15)", position: "relative", overflow: "hidden" }}>Request Free Sample Pack</a>
          <a href="/products" style={{ color: T.cream, borderColor: "rgba(255,255,255,0.3)", fontSize: 14, padding: "12px 30px", background: "transparent", border: "0.5px solid rgba(255,255,255,0.3)", borderRadius: 8, textDecoration: "none", display: "inline-block" }}>Browse Product Catalog</a>
        </div>
      </div>
    </section>
  )
}

// ─── Footer ───────────────────────────────────────────────────────────────────
function Footer() {
  const certs = [{ label: "OEKO-TEX®\nSTANDARD 100", icon: "🌿" }, { label: "RWS\nCertified", icon: "🐑" }, { label: "ISO\n9001", icon: "✦" }, { label: "SGS\nQualified", icon: "🔬" }]
  const socials = [{ label: "Instagram", icon: "📷", href: "#" }, { label: "Facebook", icon: "f", href: "#" }, { label: "LinkedIn", icon: "in", href: "#" }, { label: "Pinterest", icon: "P", href: "#" }, { label: "X", icon: "𝕏", href: "#" }]
  return (
    <footer style={{ background: T.soil }}>
      <div style={{ borderBottom: `0.5px solid rgba(196,169,138,0.2)`, padding: "24px 64px", display: "flex", alignItems: "center", justifyContent: "center", gap: 32 }}>
        <div style={{ fontSize: 11, color: T.barkFaint, letterSpacing: "0.06em", textTransform: "uppercase", marginRight: 8 }}>Certified by</div>
        {certs.map(c => (
          <div key={c.label} className="badge-float" style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 5 }}>
            <div style={{ width: 38, height: 38, borderRadius: "50%", border: `0.5px solid rgba(196,169,138,0.3)`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 17 }}>{c.icon}</div>
            <div style={{ fontSize: 9, color: T.barkFaint, textAlign: "center", lineHeight: 1.4, whiteSpace: "pre-line", letterSpacing: "0.04em" }}>{c.label}</div>
          </div>
        ))}
        <div style={{ width: 1, height: 44, background: "rgba(196,169,138,0.2)" }} />
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 5 }}>
          <div style={{ fontSize: 20 }}>🏠</div>
          <div style={{ fontSize: 9, color: T.barkFaint, textAlign: "center", lineHeight: 1.4, letterSpacing: "0.04em" }}>FROM ORDOS<br />INNER MONGOLIA</div>
        </div>
      </div>
      <div style={{ borderBottom: `0.5px solid rgba(196,169,138,0.15)`, padding: "16px 64px", display: "flex", alignItems: "center", justifyContent: "center", gap: 20 }}>
        {socials.map(s => (
          <a key={s.label} href={s.href} className="social-icon" style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 5, textDecoration: "none" }}>
            <div style={{ width: 34, height: 34, borderRadius: "50%", background: "rgba(196,169,138,0.1)", border: `0.5px solid rgba(196,169,138,0.22)`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, color: T.barkFaint }}>{s.icon}</div>
            <div style={{ fontSize: 9, color: T.barkFaint, opacity: 0.55, letterSpacing: "0.06em", textTransform: "uppercase" }}>{s.label}</div>
          </a>
        ))}
      </div>
      <div style={{ padding: "16px 64px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <DongxiaoLogo size={26} showText={false} light={true} />
          <div style={{ fontSize: 11, color: T.barkFaint, opacity: 0.6 }}>© 2026 Dongxiao Cashmere · Inner Mongolia, China</div>
        </div>
        <div style={{ display: "flex", gap: 20 }}>
          {[["Privacy", "#"], ["Terms", "#"], ["Contact", "/contact"], ["About", "/about"]].map(([l, href]) => (
            <a key={l} href={href} style={{ fontSize: 11, color: T.barkFaint, textDecoration: "none", opacity: 0.6 }}>{l}</a>
          ))}
        </div>
      </div>
    </footer>
  )
}

// ─── Main ─────────────────────────────────────────────────────────────────────
export default function CompanyPage() {
  const [progress, setProgress] = useState(0)
  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY
      const docHeight = document.documentElement.scrollHeight - window.innerHeight
      setProgress(docHeight > 0 ? (scrollTop / docHeight) * 100 : 0)
    }
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])
  return (
    <div style={{ fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif", background: T.cream, minHeight: "100vh" }}>
      <div className="scroll-progress" style={{ width: `${progress}%` }} />
      <SharedNav activeLabel="Company" />
      <Hero />
      <Overview />
      <Numbers />
      <Milestones />
      <Values />
      <Factory />
      <Team />
      <Certifications />
      <CTA />
      <Footer />
    </div>
  )
}