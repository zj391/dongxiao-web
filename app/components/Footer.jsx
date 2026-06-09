'use client'
import DongxiaoLogo from './DongxiaoLogo'

const T = {
  soil: "#3D2B1F",
  soilMid: "#5C3D2A",
  bark: "#6B4F3A",
  barkLight: "#8B6B52",
  barkFaint: "#C4A98A",
  cream: "#FAF7F2",
  creamDark: "#F0EBE1",
  creamMid: "#E8E0D3",
  sand: "#D4B896",
  sandLight: "#E8D5BC",
  white: "#FFFDF9",
  border: "rgba(107,79,58,0.12)",
  borderMid: "rgba(107,79,58,0.22)",
}

const LINKS = {
  Products: [
    ["All Products", "/products"],
    ["Sweaters", "/products?cat=Sweaters"],
    ["Scarves", "/products?cat=Scarves"],
    ["Accessories", "/products?cat=Accessories"],
    ["OEM/ODM", "/products?cat=OEM%2FODM"],
  ],
  Company: [
    ["About Us", "/company"],
    ["Showroom", "/showroom"],
    ["Sustainability", "/sustainability"],
    ["Contact", "/contact"],
  ],
  Contact: [
    ["sourcing@dongxiaocashmere.com", "mailto:sourcing@dongxiaocashmere.com"],
    ["+86 10 1234 5678", "tel:+861012345678"],
  ],
}

const CERTS = [
  { label: "GRS Certified", icon: "✓" },
  { label: "Oeko-Tex", icon: "✓" },
  { label: "ISO 9001", icon: "✓" },
]

export default function Footer() {
  return (
    <footer style={{
      background: T.soil,
      color: T.cream,
      padding: "0",
    }}>
      {/* Main content */}
      <div style={{
        maxWidth: 1200,
        margin: "0 auto",
        padding: "60px 64px 48px",
      }}>
        <div style={{
          display: "grid",
          gridTemplateColumns: "2fr 1fr 1fr 1fr",
          gap: "48px 32px",
        }}>
          {/* Brand column */}
          <div>
            <div style={{ marginBottom: 16 }}>
              <DongxiaoLogo size={36} showText={true} light={true} />
            </div>
            <p style={{ fontSize: 13, color: T.sandLight, lineHeight: 1.7, maxWidth: 280, marginBottom: 24 }}>
              Premium Grade A cashmere sourced directly from Inner Mongolia. Factory-direct pricing with full OEM/ODM capabilities. Trusted by boutique brands worldwide.
            </p>
            {/* Certifications */}
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              {CERTS.map(cert => (
                <span key={cert.label} style={{
                  fontSize: 10, padding: "4px 10px",
                  borderRadius: 99,
                  border: `0.5px solid rgba(232,213,188,0.3)`,
                  color: T.sandLight,
                  letterSpacing: "0.04em",
                }}>
                  {cert.icon} {cert.label}
                </span>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(LINKS).map(([section, links]) => (
            <div key={section}>
              <div style={{
                fontSize: 10, fontWeight: 600, letterSpacing: "0.12em",
                textTransform: "uppercase", color: T.sand,
                marginBottom: 16,
              }}>
                {section}
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {links.map(([label, href]) => (
                  <a
                    key={label}
                    href={href}
                    style={{
                      fontSize: 13,
                      color: T.barkFaint,
                      textDecoration: "none",
                      transition: "color 0.2s",
                      lineHeight: 1.4,
                    }}
                    onMouseEnter={e => (e.target.style.color = T.cream)}
                    onMouseLeave={e => (e.target.style.color = T.barkFaint)}
                  >
                    {label}
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Divider */}
      <div style={{ borderTop: `0.5px solid rgba(232,213,188,0.15)` }} />

      {/* Bottom bar */}
      <div style={{
        maxWidth: 1200,
        margin: "0 auto",
        padding: "20px 64px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        flexWrap: "wrap",
        gap: 12,
      }}>
        <span style={{ fontSize: 12, color: T.barkFaint }}>
          © {new Date().getFullYear()} Dongxiao Cashmere Co., Ltd. All rights reserved.
        </span>
        <div style={{ display: "flex", gap: 24 }}>
          {[["Privacy Policy", "/privacy"], ["Terms of Use", "/terms"]].map(([label, href]) => (
            <a
              key={label}
              href={href}
              style={{
                fontSize: 11, color: T.barkFaint,
                textDecoration: "none",
                letterSpacing: "0.02em",
                transition: "color 0.2s",
              }}
              onMouseEnter={e => (e.target.style.color = T.cream)}
              onMouseLeave={e => (e.target.style.color = T.barkFaint)}
            >
              {label}
            </a>
          ))}
        </div>
      </div>

      <style>{`
        footer a:hover { color: #FAF7F2 !important; }
        @media (max-width: 768px) {
          footer > div:first-child > div {
            grid-template-columns: 1fr 1fr !important;
          }
          footer > div:last-child,
          footer > div:nth-last-child(2) {
            padding-left: 32px !important;
            padding-right: 32px !important;
          }
        }
        @media (max-width: 480px) {
          footer > div:first-child > div {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </footer>
  )
}