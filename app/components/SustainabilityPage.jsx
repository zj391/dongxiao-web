'use client'
import SharedNav from './SharedNav'
import DongxiaoLogo from './DongxiaoLogo'
import { useScrollReveal } from './DongxiaoHomepage'

const T = {
  cream: "#FAF7F2", creamDark: "#F0EBE1", creamMid: "#E8E0D3",
  bark: "#6B4F3A", barkLight: "#8B6B52", barkFaint: "#C4A98A",
  soil: "#3D2B1F", soilMid: "#5C3D2A",
  sand: "#E8D5BC", sandLight: "#F0E6D3",
  white: "#FFFDF9",
  border: "rgba(107,79,58,0.12)", borderMid: "rgba(107,79,58,0.22)",
  green: "#4A7B5A", greenLight: "#6B9B7A", greenDark: "#3A6148",
  greenMuted: "#7A9B8A",
}

const Pill = ({ children, color = "bark" }) => {
  const bg = color === "green" ? T.green : color === "cream" ? T.cream : T.bark
  const fg = color === "cream" ? T.bark : T.cream
  return (
    <span style={{
      display: "inline-block", padding: "4px 14px", borderRadius: 20,
      background: bg, color: fg, fontSize: 12, fontWeight: 500,
      letterSpacing: "0.02em",
    }}>
      {children}
    </span>
  )
}

const Card = ({ title, value, unit, desc, delay = 0 }) => {
  const { ref, visible } = useScrollReveal(delay)
  return (
    <div ref={ref} className={`tilt-card ${visible ? "visible" : ""}`} style={{
      background: T.white, border: `0.5px solid ${T.borderMid}`,
      borderRadius: 16, padding: "28px 24px",
      textAlign: "center", transition: "all 0.6s ease",
    }}>
      <div style={{ fontSize: 36, fontWeight: 700, color: T.green, letterSpacing: "-0.02em" }}>{value}</div>
      <div style={{ fontSize: 13, color: T.barkLight, marginTop: 2 }}>{unit}</div>
      <div style={{ fontSize: 15, fontWeight: 500, color: T.soil, marginTop: 8 }}>{title}</div>
      <div style={{ fontSize: 12, color: T.barkFaint, marginTop: 6, lineHeight: 1.6 }}>{desc}</div>
    </div>
  )
}

const Milestone = ({ year, title, desc, delay = 0 }) => {
  const { ref, visible } = useScrollReveal(delay)
  return (
    <div ref={ref} className={`reveal ${visible ? "visible" : ""}`} style={{
      display: "flex", gap: 24, alignItems: "flex-start",
      borderLeft: `2px solid ${T.borderMid}`, paddingLeft: 24,
      marginBottom: 28, transition: "all 0.6s ease",
    }}>
      <div style={{ fontSize: 28, fontWeight: 700, color: T.green, minWidth: 80 }}>{year}</div>
      <div>
        <div style={{ fontSize: 15, fontWeight: 600, color: T.soil }}>{title}</div>
        <div style={{ fontSize: 13, color: T.barkLight, marginTop: 4, lineHeight: 1.6 }}>{desc}</div>
      </div>
    </div>
  )
}

const ValueCard = ({ icon, title, desc, delay = 0 }) => {
  const { ref, visible } = useScrollReveal(delay)
  return (
    <div ref={ref} className={`reveal ${visible ? "visible" : ""}`} style={{
      background: T.white, border: `0.5px solid ${T.borderMid}`,
      borderRadius: 16, padding: "24px 20px",
      transition: "all 0.6s ease",
    }}>
      <div style={{ fontSize: 32, marginBottom: 12 }}>{icon}</div>
      <div style={{ fontSize: 15, fontWeight: 600, color: T.soil, marginBottom: 8 }}>{title}</div>
      <div style={{ fontSize: 13, color: T.barkLight, lineHeight: 1.6 }}>{desc}</div>
    </div>
  )
}

const CertBadge = ({ name, delay = 0 }) => {
  const { ref, visible } = useScrollReveal(delay)
  return (
    <div ref={ref} className={`badge-float ${visible ? "visible" : ""}`} style={{
      display: "flex", flexDirection: "column", alignItems: "center", gap: 8,
      background: T.cream, border: `0.5px solid ${T.borderMid}`,
      borderRadius: 12, padding: "20px 16px", minWidth: 120,
      transition: "all 0.5s ease",
    }}>
      <DongxiaoLogo size={32} showText={false} light={false} />
      <div style={{ fontSize: 12, fontWeight: 600, color: T.soil, textAlign: "center" }}>{name}</div>
    </div>
  )
}

export default function SustainabilityPage() {
  return (
    <div style={{ background: T.cream, minHeight: "100vh" }}>
      <SharedNav activeLabel="Sustainability" />

      {/* Hero */}
      <section style={{
        position: "relative", overflow: "hidden",
        padding: "80px 80px 100px",
        background: `linear-gradient(160deg, ${T.greenDark} 0%, ${T.green} 60%, ${T.greenMuted} 100%)`,
      }}>
        <div style={{
          position: "absolute", top: -60, right: -60,
          width: 400, height: 400, borderRadius: "50%",
          background: "rgba(255,255,255,0.06)",
          pointerEvents: "none",
        }} />
        <div style={{
          position: "absolute", bottom: -80, left: "30%",
          width: 300, height: 300, borderRadius: "50%",
          background: "rgba(255,255,255,0.04)",
          pointerEvents: "none",
        }} />
        <div style={{ position: "relative", zIndex: 1, maxWidth: 680 }}>
          <div style={{ marginBottom: 16 }}>
            <span style={{
              display: "inline-block", padding: "5px 16px", borderRadius: 20,
              background: "rgba(255,255,255,0.15)", color: T.cream,
              fontSize: 12, fontWeight: 500, letterSpacing: "0.05em",
            }}>
              SUSTAINABILITY
            </span>
          </div>
          <h1 style={{ fontSize: 44, fontWeight: 700, color: T.cream, lineHeight: 1.2, letterSpacing: "-0.02em", marginBottom: 16 }}>
            Ethical Production,<br />Responsible Future
          </h1>
          <p style={{ fontSize: 16, color: "rgba(250,247,242,0.75)", lineHeight: 1.7, maxWidth: 520 }}>
            Every product we make reflects our commitment to environmental responsibility, fair labor practices, and community wellbeing.
          </p>
        </div>
      </section>

      {/* Stats Row */}
      <section style={{
        display: "grid", gridTemplateColumns: "repeat(4, 1fr)",
        gap: 20, padding: "40px 80px",
        background: T.white, borderBottom: `0.5px solid ${T.borderMid}`,
      }}>
        {[
          ["50%", "Carbon Neutral Target", "By 2030, halving our carbon footprint across all production lines"],
          ["100%", "Renewable Energy", "All facilities powered by solar and wind energy partners"],
          ["Zero", "Waste to Landfill", "Closed-loop manufacturing with full material recovery"],
          ["90%", "Recycled Packaging", "Post-consumer recycled materials in all shipping cartons"],
        ].map(([value, unit, desc], i) => (
          <Card key={i} value={value} unit={unit} desc={desc} delay={i * 100} />
        ))}
      </section>

      {/* Mission */}
      <section style={{ padding: "80px 80px", maxWidth: 1100, margin: "0 auto" }}>
        <div className="reveal" style={{ maxWidth: 600, marginBottom: 48 }}>
          <h2 style={{ fontSize: 30, fontWeight: 700, color: T.soil, letterSpacing: "-0.02em", marginBottom: 12 }}>
            Our Sustainability Mission
          </h2>
          <p style={{ fontSize: 15, color: T.barkLight, lineHeight: 1.7 }}>
            We believe luxury cashmere should never come at the cost of the environment or the communities that produce it. From pasture to product, every step is designed to minimize impact and maximize wellbeing.
          </p>
        </div>
        <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
          {["Biodegradable Fibers", "Water Conservation", "Carbon Offset Program", "Fair Trade Certified", "Animal Welfare", "Community Investment"].map((tag, i) => (
            <Pill key={i} color="green">{tag}</Pill>
          ))}
        </div>
      </section>

      {/* Milestones */}
      <section style={{ padding: "0 80px 80px", background: T.cream }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <h2 style={{ fontSize: 24, fontWeight: 700, color: T.soil, marginBottom: 40, letterSpacing: "-0.01em" }}>
            Our Journey to Sustainability
          </h2>
          <div>
            {[
              ["2019", "Foundation", "Established our first ESG committee and set initial carbon reduction targets"],
              ["2020", "Solar Installation", "Completed Phase 1 solar panel installation across all manufacturing facilities"],
              ["2021", "Zero Waste Pledge", "Achieved landfill-free status in 3 of 5 production lines"],
              ["2022", "Water Recycling", "Launched closed-loop water recycling, reducing consumption by 65%"],
              ["2023", "Supply Chain Audit", "Completed full third-party audit of all raw material suppliers"],
              ["2024", "Community Fund", "Launched the Dongxiao Community Investment Fund, allocating 1% of revenue to local education and healthcare"],
            ].map(([year, title, desc], i) => (
              <Milestone key={i} year={year} title={title} desc={desc} delay={i * 80} />
            ))}
          </div>
        </div>
      </section>

      {/* Values Grid */}
      <section style={{ padding: "80px 80px", background: T.white, borderTop: `0.5px solid ${T.borderMid}` }}>
        <h2 style={{ fontSize: 24, fontWeight: 700, color: T.soil, marginBottom: 40, letterSpacing: "-0.01em", textAlign: "center" }}>
          Our Core Values
        </h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20, maxWidth: 1000, margin: "0 auto" }}>
          {[
            ["🌿", "Environmental Stewardship", "We continuously reduce our environmental footprint through innovation in materials, energy, and waste management."],
            ["🤝", "Fair Labor Practices", "All workers receive living wages, safe conditions, and respect. We conduct regular third-party social audits."],
            ["🐑", "Animal Welfare", "Our fibers are sourced from farms that meet strict animal welfare standards, including free-range grazing and humane treatment."],
            ["🔄", "Circular Economy", "Design for durability, offer repair services, and take-back programs to keep products in use longer."],
            ["📊", "Transparent Reporting", "Annual sustainability reports published and verified by independent third parties."],
            ["🌍", "Community Impact", "1% of revenue reinvested into local communities where we operate, supporting education, healthcare, and infrastructure."],
          ].map(([icon, title, desc], i) => (
            <ValueCard key={i} icon={icon} title={title} desc={desc} delay={i * 80} />
          ))}
        </div>
      </section>

      {/* Certifications */}
      <section style={{ padding: "80px 80px", background: T.cream }}>
        <h2 style={{ fontSize: 24, fontWeight: 700, color: T.soil, marginBottom: 12, textAlign: "center", letterSpacing: "-0.01em" }}>
          Certifications & Standards
        </h2>
        <p style={{ fontSize: 14, color: T.barkLight, textAlign: "center", marginBottom: 40 }}>
          Every standard we meet is verified by independent third parties
        </p>
        <div style={{ display: "flex", gap: 20, justifyContent: "center", flexWrap: "wrap" }}>
          {["GOTS Certified", "OEKO-TEX Standard 100", "Fair Trade USA", "Responsible Wool Standard", "B Corp Pending", "ISO 14001"].map((name, i) => (
            <CertBadge key={i} name={name} delay={i * 60} />
          ))}
        </div>
      </section>

      {/* CTA */}
      <section style={{
        padding: "80px 80px", textAlign: "center",
        background: `linear-gradient(135deg, ${T.greenDark}, ${T.green})`,
      }}>
        <h2 style={{ fontSize: 28, fontWeight: 700, color: T.cream, marginBottom: 12, letterSpacing: "-0.02em" }}>
          Sustainability Starts with Transparency
        </h2>
        <p style={{ fontSize: 15, color: "rgba(250,247,242,0.7)", marginBottom: 28 }}>
          Download our full sustainability report or contact us to learn more about our practices.
        </p>
        <div style={{ display: "flex", gap: 16, justifyContent: "center" }}>
          <a href="/contact" className="btn-primary" style={{
            padding: "12px 28px", borderRadius: 8,
            background: T.cream, color: T.green, fontWeight: 600, fontSize: 14,
            textDecoration: "none", display: "inline-block",
          }}>
            Contact Us
          </a>
          <a href="/company" className="btn-primary" style={{
            padding: "12px 28px", borderRadius: 8,
            background: "rgba(255,255,255,0.12)", color: T.cream, fontWeight: 500, fontSize: 14,
            textDecoration: "none", display: "inline-block",
          }}>
            About Company
          </a>
        </div>
      </section>
    </div>
  )
}
