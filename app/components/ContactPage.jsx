'use client'
import { useState } from "react"
import SharedNav from './SharedNav'

// ─── Design tokens (unified with homepage + products page) ────────────────────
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
  successBg: "#E1F5EE", successText: "#085041",
  errorBg: "#FCEAEA", errorText: "#8B1A1A",
}

const PRODUCT_OPTIONS = [
  "Crew Neck Sweater", "V-Neck Sweater", "Turtleneck Sweater",
  "Oversized Sweater", "Cardigan", "Cashmere Scarf",
  "Cashmere Wrap", "Beanie / Hat", "Gloves / Mittens",
  "OEM/ODM Custom Style", "Other",
]

const QUANTITY_OPTIONS = [
  "50–100 pcs", "100–300 pcs", "300–500 pcs",
  "500–1,000 pcs", "1,000–3,000 pcs", "3,000+ pcs",
]

const MARKET_OPTIONS = [
  "United States", "United Kingdom", "Germany", "France",
  "Italy", "Scandinavia", "Middle East", "Australia / NZ",
  "Japan / Korea", "Southeast Asia", "Other",
]

// ─── Small components ─────────────────────────────────────────────────────────
function Label({ children, required }) {
  return (
    <div style={{ fontSize: 11, fontWeight: 500, color: C.barkLight, marginBottom: 5, letterSpacing: "0.03em" }}>
      {children}
      {required && <span style={{ color: C.bark, marginLeft: 3 }}>*</span>}
    </div>
  )
}

function Input({ type = "text", placeholder, value, onChange, error }) {
  return (
    <input
      type={type} placeholder={placeholder} value={value} onChange={onChange}
      className="input-glow"
      style={{
        width: "100%", fontSize: 13, padding: "9px 12px",
        border: `0.5px solid ${error ? "#C0392B" : C.borderMid}`,
        borderRadius: 8, outline: "none",
        background: C.cream, color: C.soil,
        fontFamily: "inherit", transition: "border-color 0.2s ease",
      }}
    />
  )
}

function Textarea({ placeholder, value, onChange, rows = 4 }) {
  return (
    <textarea
      placeholder={placeholder} value={value} onChange={onChange} rows={rows}
      className="input-glow"
      style={{
        width: "100%", fontSize: 13, padding: "9px 12px",
        border: `0.5px solid ${C.borderMid}`, borderRadius: 8,
        outline: "none", background: C.cream, color: C.soil,
        resize: "vertical", fontFamily: "inherit", lineHeight: 1.6,
        transition: "border-color 0.2s ease",
      }}
    />
  )
}

function Select({ value, onChange, options, placeholder }) {
  return (
    <select
      value={value} onChange={onChange}
      className="input-glow"
      style={{
        width: "100%", fontSize: 13, padding: "9px 12px",
        border: `0.5px solid ${C.borderMid}`, borderRadius: 8,
        outline: "none", background: C.cream, color: value ? C.soil : C.barkFaint,
        fontFamily: "inherit", appearance: "none",
        backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' viewBox='0 0 12 8'%3E%3Cpath d='M1 1l5 5 5-5' stroke='%23C4A98A' stroke-width='1.5' fill='none'/%3E%3C/svg%3E")`,
        backgroundRepeat: "no-repeat", backgroundPosition: "right 12px center",
        transition: "border-color 0.2s ease",
      }}
    >
      <option value="">{placeholder}</option>
      {options.map(o => <option key={o} value={o}>{o}</option>)}
    </select>
  )
}

function MultiSelect({ options, selected, onChange, label }) {
  const toggle = (opt) => {
    onChange(selected.includes(opt) ? selected.filter(s => s !== opt) : [...selected, opt])
  }
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
      {options.map(opt => {
        const active = selected.includes(opt)
        return (
          <button key={opt} onClick={() => toggle(opt)} style={{
            fontSize: 11, padding: "5px 12px", borderRadius: 99,
            border: `0.5px solid ${active ? C.bark : C.borderMid}`,
            background: active ? C.bark : "transparent",
            color: active ? C.cream : C.barkLight,
            cursor: "pointer", transition: "all .15s",
          }}>
            {opt}
          </button>
        )
      })}
    </div>
  )
}

// ─── Nav ──────────────────────────────────────────────────────────────────────
function Nav() {
  return (
    <nav style={{
      display: "flex", alignItems: "center", justifyContent: "space-between",
      padding: "14px 64px", borderBottom: `0.5px solid ${C.border}`,
      background: C.white, position: "sticky", top: 0, zIndex: 100,
    }}>
      <a href="/" style={{ textDecoration: "none" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <img src="/logo.png" alt="Dongxiao Cashmere" style={{ height: 36, width: "auto" }} />
          <div>
            <div style={{ fontSize: 15, fontWeight: 600, letterSpacing: "0.10em", color: C.soil, lineHeight: 1 }}>DONGXIAO</div>
            <div style={{ fontSize: 9, letterSpacing: "0.18em", color: C.barkFaint, marginTop: 2 }}>CASHMERE</div>
          </div>
        </div>
      </a>
      <div style={{ display: "flex", gap: 24 }}>
        {[["Products", "/products"], ["About", "/about"], ["Sustainability", "#"], ["Contact", "/contact"]].map(([l, href]) => (
          <a key={l} href={href} style={{ fontSize: 12, color: l === "Contact" ? C.bark : C.barkLight, textDecoration: "none", fontWeight: l === "Contact" ? 500 : 400 }}>{l}</a>
        ))}
      </div>
      <a href="/contact" style={{ fontSize: 12, padding: "7px 16px", background: C.bark, color: C.cream, border: "none", borderRadius: 8, textDecoration: "none", display: "inline-block" }}>Request a Sample</a>
    </nav>
  )
}

// ─── Hero banner ─────────────────────────────────────────────────────────────
function Hero() {
  return (
    <div style={{
      background: `linear-gradient(135deg, ${C.soilMid} 0%, ${C.bark} 60%, ${C.barkFaint} 100%)`,
      padding: "48px 64px 40px",
    }}>
      <div style={{ fontSize: 10, color: C.sandLight, letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 12, display: "flex", alignItems: "center", gap: 8, opacity: 0.8 }}>
        <span style={{ display: "inline-block", width: 24, height: 1, background: C.sandLight, opacity: 0.5 }} />
        Get in touch
      </div>
      <h1 style={{ fontFamily: "Georgia, 'Times New Roman', serif", fontSize: 30, fontWeight: 400, color: C.cream, marginBottom: 10, lineHeight: 1.25 }}>
        Let's talk about your next<br />cashmere collection.
      </h1>
      <p style={{ fontSize: 13, color: C.sandLight, maxWidth: 460, lineHeight: 1.7, opacity: 0.85 }}>
        Fill in the form and we'll get back to you within 24 hours with pricing, availability, and a sampling proposal tailored to your brief.
      </p>
      {/* Quick info row */}
      <div style={{ display: "flex", gap: 24, marginTop: 28, flexWrap: "wrap" }}>
        {[
          ["⏱", "Response within 24h"],
          ["📦", "Samples in 7–10 days"],
          ["🔒", "NDA available on request"],
        ].map(([icon, text]) => (
          <div key={text} style={{ display: "flex", alignItems: "center", gap: 7, fontSize: 12, color: C.sandLight, opacity: 0.8 }}>
            <span>{icon}</span>{text}
          </div>
        ))}
      </div>
    </div>
  )
}

// ─── Contact info sidebar ─────────────────────────────────────────────────────
function ContactSidebar() {
  const items = [
    { icon: "📧", label: "Email", value: "sourcing@dongxiaocashmere.com", sub: "For general inquiries" },
    { icon: "💬", label: "WhatsApp", value: "+86 xxx xxxx xxxx", sub: "Mon–Fri, 9am–6pm CST" },
    { icon: "📍", label: "Factory", value: "Inner Mongolia, China", sub: "Visits welcome by appointment" },
    { icon: "🌐", label: "Export markets", value: "EU · US · UK · Middle East · Asia", sub: "FOB Tianjin or CIF" },
  ]
  const certs = ["GRS Certified", "OEKO-TEX 100", "ISO 9001", "SGS"]
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
      {/* Contact details */}
      <div style={{ background: C.white, border: `0.5px solid ${C.border}`, borderRadius: 12, padding: "20px 22px", marginBottom: 12 }}>
        <div style={{ fontSize: 10, fontWeight: 500, letterSpacing: "0.08em", textTransform: "uppercase", color: C.barkFaint, marginBottom: 14 }}>Contact details</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          {items.map(item => (
            <div key={item.label} className="card-hover" style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
              <span style={{ fontSize: 16, marginTop: 1 }}>{item.icon}</span>
              <div>
                <div style={{ fontSize: 11, color: C.barkFaint, marginBottom: 2 }}>{item.label}</div>
                <div style={{ fontSize: 12, fontWeight: 500, color: C.soil }}>{item.value}</div>
                <div style={{ fontSize: 11, color: C.barkLight }}>{item.sub}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* Certifications */}
      <div style={{ background: C.white, border: `0.5px solid ${C.border}`, borderRadius: 12, padding: "20px 22px", marginBottom: 12 }}>
        <div style={{ fontSize: 10, fontWeight: 500, letterSpacing: "0.08em", textTransform: "uppercase", color: C.barkFaint, marginBottom: 12 }}>Certifications</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 7 }}>
          {certs.map(c => (
            <div key={c} style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 12, color: C.barkLight }}>
              <span style={{ width: 16, height: 16, borderRadius: "50%", background: C.tealBg, color: C.tealText, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 9, fontWeight: 600, flexShrink: 0 }}>✓</span>
              {c}
            </div>
          ))}
        </div>
      </div>
      {/* Trade show notice */}
      <div style={{ background: C.amberBg, border: `0.5px solid rgba(186,117,23,0.2)`, borderRadius: 12, padding: "16px 18px" }}>
        <div style={{ fontSize: 11, fontWeight: 500, color: C.amberText, marginBottom: 4 }}>🗓 Upcoming trade shows</div>
        <div style={{ fontSize: 11, color: C.amberText, lineHeight: 1.6, opacity: 0.85 }}>
          Intertextile Shanghai · Oct 2026<br />
          Première Vision Paris · Feb 2027<br />
          <span style={{ opacity: 0.7 }}>Book a meeting at the show via this form.</span>
        </div>
      </div>
    </div>
  )
}

// ─── Main inquiry form ────────────────────────────────────────────────────────
function InquiryForm() {
  const [form, setForm] = useState({
    firstName: "", lastName: "", email: "", company: "",
    country: "", website: "", phone: "",
    products: [], quantity: "", targetMarket: "",
    timeline: "", budget: "", colorRef: "",
    requirements: "", tradeShow: false,
    howFound: "",
  })
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState("idle") // idle | loading | success | error

  const set = (key, val) => setForm(f => ({ ...f, [key]: val }))
  const setE = (key, val) => setErrors(e => ({ ...e, [key]: val }))

  const validate = () => {
    const e = {}
    if (!form.firstName.trim()) e.firstName = true
    if (!form.lastName.trim()) e.lastName = true
    if (!form.email.trim() || !form.email.includes("@")) e.email = true
    if (!form.company.trim()) e.company = true
    if (form.products.length === 0) e.products = true
    if (!form.quantity) e.quantity = true
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleSubmit = async () => {
    if (!validate()) return
    setStatus("loading")
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      })
      if (res.ok) {
        setStatus("success")
      } else {
        setStatus("error")
      }
    } catch {
      setStatus("error")
    }
  }

  if (status === "success") {
    return (
      <div style={{ background: C.white, border: `0.5px solid ${C.border}`, borderRadius: 16, padding: "52px 40px", textAlign: "center" }}>
        <div style={{ fontSize: 40, marginBottom: 16 }}>✓</div>
        <h2 style={{ fontFamily: "Georgia, serif", fontSize: 22, fontWeight: 400, color: C.soil, marginBottom: 10 }}>
          Inquiry received
        </h2>
        <p style={{ fontSize: 13, color: C.barkLight, lineHeight: 1.7, maxWidth: 380, margin: "0 auto 24px" }}>
          Thank you for reaching out. Our sourcing team will review your brief and get back to you within 24 hours with a tailored proposal.
        </p>
        <div style={{ background: C.creamDark, borderRadius: 10, padding: "14px 18px", display: "inline-block", textAlign: "left" }}>
          <div style={{ fontSize: 11, color: C.barkFaint, marginBottom: 6 }}>What happens next</div>
          {["We'll review your product requirements", "Prepare a pricing & MOQ overview", "Send a sampling proposal within 24h"].map((s, i) => (
            <div key={s} style={{ display: "flex", gap: 8, alignItems: "flex-start", fontSize: 12, color: C.barkLight, marginBottom: 4 }}>
              <span style={{ color: C.bark, fontWeight: 500, flexShrink: 0 }}>{i + 1}.</span>{s}
            </div>
          ))}
        </div>
        <div style={{ marginTop: 24 }}>
          <a href="/products" style={{ fontSize: 12, color: C.bark, textDecoration: "underline" }}>Browse our product catalog while you wait →</a>
        </div>
      </div>
    )
  }

  return (
    <div style={{ background: C.white, border: `0.5px solid ${C.border}`, borderRadius: 16, padding: "28px 32px" }}>
      <div style={{ fontSize: 14, fontWeight: 500, color: C.soil, marginBottom: 4 }}>Sourcing inquiry</div>
      <div style={{ fontSize: 12, color: C.barkLight, marginBottom: 24 }}>Fields marked * are required. We'll respond within 24 hours.</div>

      {/* Section: About you */}
      <div style={{ fontSize: 10, fontWeight: 500, letterSpacing: "0.08em", textTransform: "uppercase", color: C.barkFaint, marginBottom: 14, paddingBottom: 8, borderBottom: `0.5px solid ${C.border}` }}>About you</div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 12 }}>
        <div>
          <Label required>First name</Label>
          <Input placeholder="Jane" value={form.firstName} onChange={e => set("firstName", e.target.value)} error={errors.firstName} />
        </div>
        <div>
          <Label required>Last name</Label>
          <Input placeholder="Smith" value={form.lastName} onChange={e => set("lastName", e.target.value)} error={errors.lastName} />
        </div>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 12 }}>
        <div>
          <Label required>Work email</Label>
          <Input type="email" placeholder="jane@yourbrand.com" value={form.email} onChange={e => set("email", e.target.value)} error={errors.email} />
        </div>
        <div>
          <Label required>Company / Brand name</Label>
          <Input placeholder="Your Brand Ltd." value={form.company} onChange={e => set("company", e.target.value)} error={errors.company} />
        </div>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12, marginBottom: 24 }}>
        <div>
          <Label>Country</Label>
          <Select value={form.country} onChange={e => set("country", e.target.value)} options={MARKET_OPTIONS} placeholder="Select country" />
        </div>
        <div>
          <Label>Website</Label>
          <Input placeholder="www.yourbrand.com" value={form.website} onChange={e => set("website", e.target.value)} />
        </div>
        <div>
          <Label>WhatsApp / Phone</Label>
          <Input placeholder="+1 555 000 0000" value={form.phone} onChange={e => set("phone", e.target.value)} />
        </div>
      </div>

      {/* Section: Your requirements */}
      <div style={{ fontSize: 10, fontWeight: 500, letterSpacing: "0.08em", textTransform: "uppercase", color: C.barkFaint, marginBottom: 14, paddingBottom: 8, borderBottom: `0.5px solid ${C.border}` }}>Your requirements</div>
      <div style={{ marginBottom: 12 }}>
        <Label required>Products of interest</Label>
        <MultiSelect options={PRODUCT_OPTIONS} selected={form.products} onChange={v => set("products", v)} />
        {errors.products && <div style={{ fontSize: 11, color: "#C0392B", marginTop: 5 }}>Please select at least one product.</div>}
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 12 }}>
        <div>
          <Label required>Estimated quantity (per style)</Label>
          <Select value={form.quantity} onChange={e => set("quantity", e.target.value)} options={QUANTITY_OPTIONS} placeholder="Select quantity range" />
          {errors.quantity && <div style={{ fontSize: 11, color: "#C0392B", marginTop: 5 }}>Please select a quantity.</div>}
        </div>
        <div>
          <Label>Target market</Label>
          <Select value={form.targetMarket} onChange={e => set("targetMarket", e.target.value)} options={MARKET_OPTIONS} placeholder="Select market" />
        </div>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 12 }}>
        <div>
          <Label>Timeline / delivery date</Label>
          <Input placeholder="e.g. Q3 2026, or Oct 2026" value={form.timeline} onChange={e => set("timeline", e.target.value)} />
        </div>
        <div>
          <Label>Pantone / color references</Label>
          <Input placeholder="e.g. Pantone 18-1048, or send swatches" value={form.colorRef} onChange={e => set("colorRef", e.target.value)} />
        </div>
      </div>
      <div style={{ marginBottom: 12 }}>
        <Label>Budget per piece (approx.)</Label>
        <Select value={form.budget} onChange={e => set("budget", e.target.value)}
          options={["Under $30", "$30–$60", "$60–$100", "$100–$150", "$150+", "To be discussed"]}
          placeholder="Select budget range" />
      </div>
      <div style={{ marginBottom: 24 }}>
        <Label>Additional requirements or notes</Label>
        <Textarea
          placeholder="Tell us about your brand, specific style requirements, packaging needs, certifications needed, or anything else we should know..."
          value={form.requirements} onChange={e => set("requirements", e.target.value)}
          rows={5}
        />
      </div>

      {/* Section: Extra */}
      <div style={{ fontSize: 10, fontWeight: 500, letterSpacing: "0.08em", textTransform: "uppercase", color: C.barkFaint, marginBottom: 14, paddingBottom: 8, borderBottom: `0.5px solid ${C.border}` }}>A few more things</div>
      <div style={{ marginBottom: 12 }}>
        <Label>How did you find us?</Label>
        <Select value={form.howFound} onChange={e => set("howFound", e.target.value)}
          options={["Google search", "Trade show", "Referral from a contact", "LinkedIn", "Instagram", "Industry directory", "Other"]}
          placeholder="Select one" />
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 28 }}>
        <input type="checkbox" id="tradeshow" checked={form.tradeShow} onChange={e => set("tradeShow", e.target.checked)}
          style={{ width: 14, height: 14, accentColor: C.bark, cursor: "pointer" }} />
        <label htmlFor="tradeshow" style={{ fontSize: 12, color: C.barkLight, cursor: "pointer" }}>
          I'm interested in meeting at an upcoming trade show (Intertextile, PV Paris, etc.)
        </label>
      </div>

      {/* Error state */}
      {status === "error" && (
        <div style={{ background: C.errorBg, border: `0.5px solid rgba(192,57,43,0.2)`, borderRadius: 8, padding: "10px 14px", marginBottom: 16, fontSize: 12, color: C.errorText }}>
          Something went wrong. Please try again or email us directly at sourcing@dongxiaocashmere.com
        </div>
      )}

      {/* Submit */}
      <button onClick={handleSubmit} disabled={status === "loading"} style={{
        width: "100%", padding: "11px", fontSize: 13, fontWeight: 500,
        background: status === "loading" ? C.barkFaint : C.bark,
        color: C.cream, border: "none", borderRadius: 8, cursor: status === "loading" ? "not-allowed" : "pointer",
        transition: "background .2s",
      }}>
        {status === "loading" ? "Sending..." : "Send Inquiry →"}
      </button>
      <p style={{ fontSize: 11, color: C.barkFaint, textAlign: "center", marginTop: 10, lineHeight: 1.5 }}>
        By submitting this form you agree to be contacted about your sourcing inquiry. We never share your information with third parties.
      </p>
    </div>
  )
}

// ─── Main page ────────────────────────────────────────────────────────────────
export default function ContactPage() {
  return (
    <div style={{ minHeight: "100vh", background: C.cream, fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" }}>
      <SharedNav />
      <Hero />
      <div style={{ padding: "36px 64px 64px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 340px", gap: 24, alignItems: "start" }}>
          <InquiryForm />
          <ContactSidebar />
        </div>
      </div>
    </div>
  )
}
