'use client'
import { useState } from "react"
import SharedNav from './SharedNav'

const C = {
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

function DongxiaoLogo({ size = 36, showText = true, light = false }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: showText ? 10 : 0 }}>
      <img src="/logo.png" alt="Dongxiao Cashmere" style={{
        height: size,
        width: "auto",
        filter: light ? "drop-shadow(0 0 10px rgba(255,255,255,0.55)) drop-shadow(0 0 24px rgba(255,255,255,0.2))" : "none",
      }} />
      {showText && (
        <div>
          <div style={{ fontSize: 15, fontWeight: 600, letterSpacing: "0.10em", color: light ? C.cream : C.soil, lineHeight: 1 }}>DONGXIAO</div>
          <div style={{ fontSize: 9, letterSpacing: "0.18em", color: light ? C.sandLight : C.barkFaint, marginTop: 2 }}>CASHMERE</div>
        </div>
      )}
    </div>
  );
}

// ─── Hero ─────────────────────────────────────────────────────────────────────
function Hero() {
  return (
    <div style={{ background: `linear-gradient(135deg, ${C.soilMid} 0%, ${C.bark} 60%, ${C.barkFaint} 100%)`, padding: "56px 64px 48px" }}>
      <div style={{ fontSize: 10, color: C.sandLight, letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 12, display: "flex", alignItems: "center", gap: 8, opacity: 0.8 }}>
        <span style={{ display: "inline-block", width: 24, height: 1, background: C.sandLight, opacity: 0.5 }} />
        Our story
      </div>
      <h1 style={{ fontFamily: "Georgia, 'Times New Roman', serif", fontSize: 32, fontWeight: 400, color: C.cream, marginBottom: 12, lineHeight: 1.25, maxWidth: 560 }}>
        A family business built on the world's finest fiber.
      </h1>
      <p style={{ fontSize: 13, color: C.sandLight, maxWidth: 500, lineHeight: 1.75, opacity: 0.85 }}>
        Dongxiao Cashmere was founded in Ordos, Inner Mongolia — the heartland of the world's best cashmere. Over a decade later, we still source every fiber from the same plateau, and we still believe that quality is never accidental.
      </p>
      <div style={{ display: "flex", gap: 36, marginTop: 32, paddingTop: 28, borderTop: "0.5px solid rgba(255,255,255,0.15)" }}>
        {[["10+", "Years in business"], ["300+", "Staff & craftspeople"], ["12", "Export markets"], ["200k", "Pieces per year"]].map(([n, l]) => (
          <div key={n}>
            <div style={{ fontSize: 22, fontWeight: 500, color: C.cream }}>{n}</div>
            <div style={{ fontSize: 10, color: C.sandLight, opacity: 0.7, marginTop: 3, lineHeight: 1.4 }}>{l}</div>
          </div>
        ))}
      </div>
    </div>
  )
}

// ─── Mission ──────────────────────────────────────────────────────────────────
function Mission() {
  const values = [
    { icon: "🌿", title: "Honest sourcing", desc: "Every batch of fiber is traceable to its source region. We publish origin certificates and welcome third-party audits. Transparency is not a marketing claim — it's a operating standard." },
    { icon: "🤝", title: "Long-term partnerships", desc: "98% of our clients place repeat orders. We attribute that to treating every brand — whether ordering 50 or 50,000 pieces — as a long-term partner, not a transaction." },
    { icon: "⚒", title: "Craft over speed", desc: "We run our knitting and finishing lines at the pace quality demands. Pre-shipment inspection is standard on every order. We'd rather delay a shipment than send one we're not proud of." },
  ]
  return (
    <section style={{ padding: "52px 64px", borderBottom: `0.5px solid ${C.border}`, background: C.white }}>
      <div style={{ fontSize: 10, fontWeight: 500, letterSpacing: "0.10em", textTransform: "uppercase", color: C.barkFaint, marginBottom: 8 }}>What we stand for</div>
      <h2 style={{ fontFamily: "Georgia, serif", fontSize: 24, fontWeight: 400, color: C.soil, marginBottom: 6 }}>Values we don't compromise on</h2>
      <p style={{ fontSize: 13, color: C.barkLight, lineHeight: 1.7, maxWidth: 480, marginBottom: 32 }}>
        We're a manufacturer, not a trading company. Every decision — from the goat herds we work with to the packaging we ship — is made in-house.
      </p>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 12 }}>
        {values.map(v => (
          <div key={v.title} className="card-hover" style={{ border: `0.5px solid ${C.border}`, borderRadius: 12, padding: "22px 22px 18px", background: C.creamDark }}>
            <div style={{ fontSize: 22, marginBottom: 12 }}>{v.icon}</div>
            <div style={{ fontSize: 14, fontWeight: 500, color: C.soil, marginBottom: 8 }}>{v.title}</div>
            <p style={{ fontSize: 12, color: C.barkLight, lineHeight: 1.7 }}>{v.desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

// ─── Timeline ─────────────────────────────────────────────────────────────────
function Timeline() {
  const events = [
    { year: "2012", title: "Founded in Ordos", desc: "Dongxiao Cashmere is established in Ordos, Inner Mongolia, with a single knitting workshop and a focus on quality over volume." },
    { year: "2014", title: "First export orders", desc: "Our first international shipments go to buyers in South Korea and Japan. Word-of-mouth drives early growth." },
    { year: "2016", title: "Factory expansion", desc: "We double production capacity, adding new knitting lines and a dedicated quality control department." },
    { year: "2018", title: "ISO 9001 certification", desc: "Formal quality management system implemented. ISO 9001:2015 certification achieved after a rigorous audit process." },
    { year: "2020", title: "OEKO-TEX & GRS certified", desc: "Sustainability certifications mark our commitment to responsible fiber sourcing and chemical safety standards." },
    { year: "2022", title: "European market entry", desc: "First major OEM partnerships with boutique brands in the UK, France, and Germany. EU compliance documentation added to standard offering." },
    { year: "2024", title: "300+ staff, 12 markets", desc: "The team grows to over 300 skilled craftspeople. We now serve buyers in 12 countries across Europe, North America, the Middle East, and Asia." },
    { year: "2026", title: "Digital sourcing platform", desc: "Launch of our international sourcing website with AI-powered buyer support — making it easier for brands worldwide to source cashmere with confidence." },
  ]
  const [activeIdx, setActiveIdx] = useState(events.length - 1)
  return (
    <section style={{ padding: "52px 64px", borderBottom: `0.5px solid ${C.border}`, background: C.creamDark }}>
      <div style={{ fontSize: 10, fontWeight: 500, letterSpacing: "0.10em", textTransform: "uppercase", color: C.barkFaint, marginBottom: 8 }}>Our journey</div>
      <h2 style={{ fontFamily: "Georgia, serif", fontSize: 24, fontWeight: 400, color: C.soil, marginBottom: 32 }}>Over a decade of craft</h2>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 40, alignItems: "start" }}>
        {/* Year selector */}
        <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
          {events.map((e, i) => (
            <button key={e.year} onClick={() => setActiveIdx(i)} style={{
              display: "flex", alignItems: "center", gap: 16, padding: "12px 16px",
              background: activeIdx === i ? C.white : "transparent",
              border: "none", borderRadius: 8, cursor: "pointer",
              textAlign: "left", transition: "background .15s",
            }}>
              <div style={{
                width: 10, height: 10, borderRadius: "50%", flexShrink: 0,
                background: activeIdx === i ? C.bark : C.barkFaint,
                border: `2px solid ${activeIdx === i ? C.bark : C.creamMid}`,
                transition: "all .15s",
              }} />
              <div style={{ fontSize: 13, fontWeight: activeIdx === i ? 500 : 400, color: activeIdx === i ? C.soil : C.barkLight }}>{e.year}</div>
              <div style={{ fontSize: 12, color: activeIdx === i ? C.barkLight : C.barkFaint }}>{e.title}</div>
            </button>
          ))}
        </div>
        {/* Detail panel */}
        <div style={{ background: C.white, border: `0.5px solid ${C.border}`, borderRadius: 16, padding: "32px 32px 28px", position: "sticky", top: 80 }}>
          <div style={{ fontSize: 36, fontWeight: 500, color: C.creamMid, fontFamily: "Georgia, serif", marginBottom: 4 }}>{events[activeIdx].year}</div>
          <div style={{ fontSize: 18, fontWeight: 500, color: C.soil, fontFamily: "Georgia, serif", marginBottom: 14 }}>{events[activeIdx].title}</div>
          <p style={{ fontSize: 13, color: C.barkLight, lineHeight: 1.75 }}>{events[activeIdx].desc}</p>
          <div style={{ marginTop: 24, paddingTop: 18, borderTop: `0.5px solid ${C.border}`, display: "flex", gap: 8 }}>
            {activeIdx > 0 && (
              <button onClick={() => setActiveIdx(i => i - 1)} style={{ fontSize: 12, padding: "6px 14px", background: "transparent", color: C.barkLight, border: `0.5px solid ${C.borderMid}`, borderRadius: 6, cursor: "pointer" }}>
                ← {events[activeIdx - 1].year}
              </button>
            )}
            {activeIdx < events.length - 1 && (
              <button onClick={() => setActiveIdx(i => i + 1)} style={{ fontSize: 12, padding: "6px 14px", background: C.bark, color: C.cream, border: "none", borderRadius: 6, cursor: "pointer", marginLeft: "auto" }}>
                {events[activeIdx + 1].year} →
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

// ─── Team ─────────────────────────────────────────────────────────────────────
function Team() {
  const members = [
    { initials: "ZJ", name: "Zhang Wei", role: "Founder & General Manager", desc: "Born in Ordos, Zhang Wei grew up around the cashmere industry. He founded Dongxiao with a conviction that Inner Mongolia's fiber deserved better global representation." },
    { initials: "LM", name: "Li Ming", role: "Head of Production", desc: "20+ years in knitwear manufacturing. Li Ming oversees all knitting and finishing operations, setting the quality benchmarks every order is held to." },
    { initials: "WX", name: "Wang Xia", role: "International Sales Director", desc: "Wang Xia manages relationships with buyers across Europe, North America, and the Middle East. Fluent in English and French." },
    { initials: "CY", name: "Chen Yu", role: "Quality Control Manager", desc: "Chen Yu leads the QC team through every stage of production — from fiber inspection to pre-shipment checks. Nothing ships without her sign-off." },
  ]
  return (
    <section style={{ padding: "52px 64px", borderBottom: `0.5px solid ${C.border}`, background: C.white }}>
      <div style={{ fontSize: 10, fontWeight: 500, letterSpacing: "0.10em", textTransform: "uppercase", color: C.barkFaint, marginBottom: 8 }}>The people behind the product</div>
      <h2 style={{ fontFamily: "Georgia, serif", fontSize: 24, fontWeight: 400, color: C.soil, marginBottom: 6 }}>Leadership team</h2>
      <p style={{ fontSize: 13, color: C.barkLight, lineHeight: 1.7, maxWidth: 440, marginBottom: 32 }}>
        300+ skilled craftspeople power our production. Here are the people who set the standards they work to.
      </p>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 12 }}>
        {members.map(m => (
          <div key={m.name} className="card-hover" style={{ border: `0.5px solid ${C.border}`, borderRadius: 12, padding: "20px 18px", background: C.white }}>
            <div style={{ width: 48, height: 48, borderRadius: "50%", background: `linear-gradient(135deg, ${C.soilMid}, ${C.bark})`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 15, fontWeight: 500, color: C.cream, marginBottom: 14 }}>
              {m.initials}
            </div>
            <div style={{ fontSize: 13, fontWeight: 500, color: C.soil, marginBottom: 2 }}>{m.name}</div>
            <div style={{ fontSize: 11, color: C.bark, marginBottom: 10 }}>{m.role}</div>
            <p style={{ fontSize: 11, color: C.barkLight, lineHeight: 1.6 }}>{m.desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

// ─── Factory snapshot ──────────────────────────────────────────────────────────
function FactorySnapshot() {
  const facts = [
    ["🏭", "Factory size", "28,000 sqm production facility in Ordos, Inner Mongolia"],
    ["🧶", "Knitting lines", "120+ computerized knitting machines, 12 gauge to 3 gauge"],
    ["🎨", "Dyeing capacity", "In-house yarn dyeing, 10kg minimum, Pantone-matched"],
    ["🔬", "QC lab", "On-site fiber testing lab — micron, pilling, wash resistance"],
    ["📦", "Annual output", "Up to 200,000 finished pieces per year"],
    ["✈", "Lead times", "Sampling 7–10 days · Bulk 30–45 days"],
  ]
  return (
    <section style={{ padding: "52px 64px", borderBottom: `0.5px solid ${C.border}`, background: C.creamDark }}>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 48, alignItems: "center" }}>
        <div>
          <div style={{ fontSize: 10, fontWeight: 500, letterSpacing: "0.10em", textTransform: "uppercase", color: C.barkFaint, marginBottom: 8 }}>Factory at a glance</div>
          <h2 style={{ fontFamily: "Georgia, serif", fontSize: 24, fontWeight: 400, color: C.soil, marginBottom: 12 }}>Built for quality at scale</h2>
          <p style={{ fontSize: 13, color: C.barkLight, lineHeight: 1.7, marginBottom: 28 }}>
            Our Ordos facility is purpose-built for premium cashmere production. Every stage — from yarn winding to final pressing — happens under one roof, giving us complete control over quality and timeline.
          </p>
          <a href="/contact" style={{ fontSize: 13, fontWeight: 500, padding: "10px 24px", background: C.bark, color: C.cream, border: "none", borderRadius: 8, cursor: "pointer", textDecoration: "none", display: "inline-block" }}>
            Request a factory visit →
          </a>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
          {facts.map(([icon, title, desc]) => (
            <div key={title} className="card-hover" style={{ background: C.white, border: `0.5px solid ${C.border}`, borderRadius: 10, padding: "14px 16px" }}>
              <div style={{ fontSize: 18, marginBottom: 8 }}>{icon}</div>
              <div style={{ fontSize: 11, fontWeight: 500, color: C.soil, marginBottom: 3 }}>{title}</div>
              <div style={{ fontSize: 11, color: C.barkLight, lineHeight: 1.5 }}>{desc}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ─── Certifications ───────────────────────────────────────────────────────────
function Certifications() {
  const certs = [
    { icon: "🌿", name: "GRS Certified", full: "Global Recycled Standard", desc: "Verifies the recycled content of our blended yarns and ensures responsible processing throughout the supply chain." },
    { icon: "✅", name: "OEKO-TEX Standard 100", full: "Confidence in Textiles", desc: "Every component of our garments — fiber, yarn, dye, accessory — is tested for harmful substances. Certificate No. 2LHCN.69561." },
    { icon: "📋", name: "ISO 9001:2015", full: "Quality Management System", desc: "Our production and quality processes meet the highest international standards for consistency and continuous improvement." },
    { icon: "🔬", name: "SGS Qualified Supplier", full: "Independent Testing", desc: "Regular third-party audits and product testing by SGS, the world's leading inspection and verification company." },
  ]
  return (
    <section style={{ padding: "52px 64px", borderBottom: `0.5px solid ${C.border}`, background: C.white }}>
      <div style={{ fontSize: 10, fontWeight: 500, letterSpacing: "0.10em", textTransform: "uppercase", color: C.barkFaint, marginBottom: 8 }}>Certifications</div>
      <h2 style={{ fontFamily: "Georgia, serif", fontSize: 24, fontWeight: 400, color: C.soil, marginBottom: 6 }}>Third-party verified</h2>
      <p style={{ fontSize: 13, color: C.barkLight, lineHeight: 1.7, maxWidth: 440, marginBottom: 32 }}>
        We don't ask buyers to take our word for it. Every certification below is independently verified and available for download on request.
      </p>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 12 }}>
        {certs.map(c => (
          <div key={c.name} className="card-hover" style={{ border: `0.5px solid ${C.border}`, borderRadius: 12, padding: "20px 18px", background: C.creamDark }}>
            <div style={{ fontSize: 24, marginBottom: 12 }}>{c.icon}</div>
            <div style={{ fontSize: 12, fontWeight: 500, color: C.soil, marginBottom: 2 }}>{c.name}</div>
            <div style={{ fontSize: 10, color: C.bark, marginBottom: 10, fontStyle: "italic" }}>{c.full}</div>
            <p style={{ fontSize: 11, color: C.barkLight, lineHeight: 1.6 }}>{c.desc}</p>
            <a href="/contact" style={{ fontSize: 10, color: C.bark, textDecoration: "none", display: "inline-block", marginTop: 10 }}>Request certificate →</a>
          </div>
        ))}
      </div>
    </section>
  )
}

// ─── CTA ──────────────────────────────────────────────────────────────────────
function CTA() {
  return (
    <section style={{ padding: "52px 64px", background: `linear-gradient(135deg, ${C.soilMid} 0%, ${C.bark} 60%, ${C.barkFaint} 100%)`, textAlign: "center" }}>
      <h2 style={{ fontFamily: "Georgia, serif", fontSize: 26, fontWeight: 400, color: C.cream, marginBottom: 10 }}>
        Want to see the factory for yourself?
      </h2>
      <p style={{ fontSize: 13, color: C.sandLight, maxWidth: 420, margin: "0 auto 28px", lineHeight: 1.7, opacity: 0.88 }}>
        We welcome buyer visits to our Ordos facility. Or if you'd prefer to start with a sample, we can have one to you within 10 days.
      </p>
      <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
        <a href="/contact" style={{ fontSize: 13, fontWeight: 500, padding: "10px 24px", background: C.cream, color: C.bark, border: "none", borderRadius: 8, cursor: "pointer", textDecoration: "none", display: "inline-block" }}>
          Request a factory visit
        </a>
        <a href="/contact" style={{ fontSize: 13, padding: "10px 24px", background: "transparent", color: C.cream, border: "0.5px solid rgba(255,255,255,0.35)", borderRadius: 8, cursor: "pointer", textDecoration: "none", display: "inline-block" }}>
          Request free samples
        </a>
      </div>
    </section>
  )
}

// ─── Footer ───────────────────────────────────────────────────────────────────
function Footer() {
  const certs = [{ label: "OEKO-TEX®\nSTANDARD 100", icon: "🌿" }, { label: "RWS\nCertified", icon: "🐑" }, { label: "ISO\n9001", icon: "✦" }, { label: "SGS\nQualified", icon: "🔬" }]
  const socials = [{ label: "Instagram", icon: "📷", href: "#" }, { label: "Facebook", icon: "f", href: "#" }, { label: "LinkedIn", icon: "in", href: "#" }, { label: "Pinterest", icon: "P", href: "#" }, { label: "X", icon: "𝕏", href: "#" }]
  return (
    <footer style={{ background: C.soil }}>
      <div style={{ borderBottom: `0.5px solid rgba(196,169,138,0.2)`, padding: "24px 64px", display: "flex", alignItems: "center", justifyContent: "center", gap: 32 }}>
        <div style={{ fontSize: 11, color: C.barkFaint, letterSpacing: "0.06em", textTransform: "uppercase", marginRight: 8 }}>Certified by</div>
        {certs.map(c => (
          <div key={c.label} className="badge-float" style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
            <div style={{ width: 36, height: 36, borderRadius: "50%", border: `0.5px solid rgba(196,169,138,0.3)`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16 }}>{c.icon}</div>
            <div style={{ fontSize: 9, color: C.barkFaint, textAlign: "center", lineHeight: 1.4, whiteSpace: "pre-line", letterSpacing: "0.04em" }}>{c.label}</div>
          </div>
        ))}
        <div style={{ width: 1, height: 40, background: "rgba(196,169,138,0.2)", margin: "0 8px" }} />
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
          <div style={{ fontSize: 18 }}>🏠</div>
          <div style={{ fontSize: 9, color: C.barkFaint, textAlign: "center", lineHeight: 1.4, letterSpacing: "0.04em" }}>FROM ORDOS<br />INNER MONGOLIA</div>
        </div>
      </div>
      <div style={{ borderBottom: `0.5px solid rgba(196,169,138,0.15)`, padding: "16px 64px", display: "flex", alignItems: "center", justifyContent: "center", gap: 20 }}>
        {socials.map(s => (
          <a key={s.label} href={s.href} className="social-icon" style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4, textDecoration: "none" }}>
            <div style={{ width: 32, height: 32, borderRadius: "50%", background: "rgba(196,169,138,0.12)", border: `0.5px solid rgba(196,169,138,0.25)`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, color: C.barkFaint }}>{s.icon}</div>
            <div style={{ fontSize: 9, color: C.barkFaint, opacity: 0.6, letterSpacing: "0.06em", textTransform: "uppercase" }}>{s.label}</div>
          </a>
        ))}
      </div>
      <div style={{ padding: "16px 64px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <DongxiaoLogo size={24} showText={false} />
          <div style={{ fontSize: 11, color: C.barkFaint, opacity: 0.7 }}>© 2026 Dongxiao Cashmere · Inner Mongolia, China</div>
        </div>
        <div style={{ display: "flex", gap: 20 }}>
          {[["Privacy", "#"], ["Terms", "#"], ["Contact", "/contact"], ["LinkedIn", "#"]].map(([l, href]) => (
            <a key={l} href={href} style={{ fontSize: 11, color: C.barkFaint, textDecoration: "none", opacity: 0.7 }}>{l}</a>
          ))}
        </div>
      </div>
    </footer>
  )
}

// ─── Main ─────────────────────────────────────────────────────────────────────
export default function AboutPage() {
  return (
    <div style={{ minHeight: "100vh", background: C.cream, fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" }}>
      <SharedNav />
      <Hero />
      <Mission />
      <Timeline />
      <Team />
      <FactorySnapshot />
      <Certifications />
      <CTA />
      <Footer />
    </div>
  )
}
