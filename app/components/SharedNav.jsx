'use client'
import { useState, useEffect } from "react"
import DongxiaoLogo from './DongxiaoLogo'

const T = {
  cream: "#FAF7F2", creamDark: "#F0EBE1", creamMid: "#E8E0D3",
  bark: "#6B4F3A", barkLight: "#8B6B52", barkFaint: "#C4A98A",
  soil: "#3D2B1F", soilMid: "#5C3D2A",
  sand: "#E8D5BC", sandLight: "#F0E6D3",
  white: "#FFFDF9",
  border: "rgba(107,79,58,0.12)", borderMid: "rgba(107,79,58,0.22)",
}

// Shared navigation links
const NAV_LINKS = [
  ["Home", "/"],
  ["Products", "/products"],
  ["Company", "/company"],
  ["Showroom", "/showroom"],
  ["Sustainability", "/sustainability"],
  ["Contact", "/contact"],
]

export default function SharedNav({ activeLabel = "", cartCount = 0, onCartClick }) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  // Lock body scroll when menu is open
  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = ""
    }
    return () => { document.body.style.overflow = "" }
  }, [menuOpen])

  return (
    <>
      <nav style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: scrolled ? "10px 80px" : "14px 80px",
        borderBottom: `0.5px solid ${T.border}`,
        background: scrolled ? "rgba(255,253,249,0.92)" : T.white,
        position: "sticky",
        top: 0,
        zIndex: 100,
        backdropFilter: scrolled ? "blur(12px)" : "blur(8px)",
        boxShadow: scrolled ? "0 2px 24px rgba(61,43,31,0.07)" : "none",
        transition: "all 0.4s ease",
      }}>
        {/* Logo */}
        <a href="/" style={{ textDecoration: "none", display: "flex", alignItems: "center", gap: 10 }}>
          <DongxiaoLogo size={36} showText={true} light={false} />
        </a>

        {/* Desktop nav links */}
        <div className="desktop-nav" style={{ display: "flex", gap: 32 }}>
          {NAV_LINKS.map(([label, href]) => (
            <a
              key={label}
              href={href}
              className="nav-link"
              style={{
                fontSize: 13,
                color: activeLabel === label ? T.bark : T.barkLight,
                textDecoration: "none",
                fontWeight: activeLabel === label ? 500 : 400,
                letterSpacing: "0.01em",
              }}
            >
              {label}
            </a>
          ))}
        </div>

        {/* Desktop CTA + cart icon + mobile hamburger */}
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          {cartCount > 0 && (
            <button
              onClick={onCartClick}
              aria-label="Open quote cart"
              style={{
                position: "relative", background: "none", border: "none",
                cursor: "pointer", padding: 6, display: "flex", alignItems: "center",
                color: T.bark,
              }}
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/>
                <line x1="3" y1="6" x2="21" y2="6"/>
                <path d="M16 10a4 4 0 01-8 0"/>
              </svg>
              <span style={{
                position: "absolute", top: 0, right: 0,
                background: T.bark, color: T.cream,
                fontSize: 9, fontWeight: 700, minWidth: 16, height: 16,
                borderRadius: 99, display: "flex", alignItems: "center", justifyContent: "center",
                padding: "0 4px",
              }}>
                {cartCount}
              </span>
            </button>
          )}
          <a href="/contact" className="btn-primary desktop-nav" style={{
            fontSize: 12, fontWeight: 500, padding: "8px 20px",
            background: T.bark, color: T.cream, borderRadius: 8,
            textDecoration: "none", display: "inline-block",
          }}>
            Request a Sample
          </a>
          {/* Hamburger */}
          <button
            onClick={() => setMenuOpen(o => !o)}
            className="hamburger"
            aria-label="Toggle menu"
            style={{
              display: "none",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
              gap: 5,
              width: 38,
              height: 38,
              background: "none",
              border: "none",
              cursor: "pointer",
              padding: 4,
              borderRadius: 8,
            }}
          >
            <span style={{
              display: "block", width: 22, height: 1.5,
              background: T.bark,
              transition: "transform 0.25s, opacity 0.25s",
              transform: menuOpen ? "rotate(45deg) translate(4px, 4px)" : "none",
            }} />
            <span style={{
              display: "block", width: 22, height: 1.5,
              background: T.bark,
              transition: "opacity 0.25s",
              opacity: menuOpen ? 0 : 1,
            }} />
            <span style={{
              display: "block", width: 22, height: 1.5,
              background: T.bark,
              transition: "transform 0.25s, opacity 0.25s",
              transform: menuOpen ? "rotate(-45deg) translate(4px, -4px)" : "none",
            }} />
          </button>
        </div>
      </nav>

      {/* Mobile overlay */}
      {menuOpen && (
        <div
          onClick={() => setMenuOpen(false)}
          style={{
            position: "fixed", inset: 0, background: "rgba(61,43,31,0.45)",
            zIndex: 150, backdropFilter: "blur(4px)",
          }}
        />
      )}

      {/* Mobile drawer */}
      <div style={{
        position: "fixed",
        top: 0,
        right: 0,
        width: 280,
        height: "100vh",
        background: T.white,
        zIndex: 200,
        transform: menuOpen ? "translateX(0)" : "translateX(100%)",
        transition: "transform 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
        boxShadow: menuOpen ? "-8px 0 40px rgba(61,43,31,0.15)" : "none",
        display: "flex",
        flexDirection: "column",
        padding: "24px 0",
      }}>
        {/* Header */}
        <div style={{ display: "flex", justifyContent: "flex-end", padding: "0 20px 20px", borderBottom: `0.5px solid ${T.border}` }}>
          <button
            onClick={() => setMenuOpen(false)}
            style={{ background: "none", border: "none", cursor: "pointer", color: T.barkLight, fontSize: 24, padding: 4, lineHeight: 1 }}
          >
            ×
          </button>
        </div>

        {/* Logo */}
        <div style={{ padding: "16px 24px", borderBottom: `0.5px solid ${T.border}`, display: "flex", alignItems: "center", gap: 10 }}>
          <DongxiaoLogo size={32} showText={true} light={false} />
        </div>

        {/* Nav links */}
        <div style={{ flex: 1, overflow: "auto", padding: "16px 0" }}>
          {NAV_LINKS.map(([label, href]) => (
            <a
              key={label}
              href={href}
              onClick={() => setMenuOpen(false)}
              style={{
                display: "block",
                padding: "14px 24px",
                fontSize: 15,
                color: activeLabel === label ? T.bark : T.barkLight,
                textDecoration: "none",
                fontWeight: activeLabel === label ? 500 : 400,
                borderBottom: `0.5px solid ${T.border}`,
                background: activeLabel === label ? T.cream : "transparent",
              }}
            >
              {label}
            </a>
          ))}
        </div>

        {/* CTA */}
        <div style={{ padding: "20px 24px" }}>
          <a
            href="/contact"
            onClick={() => setMenuOpen(false)}
            style={{
              display: "block",
              textAlign: "center",
              padding: "12px",
              fontSize: 13,
              fontWeight: 500,
              background: T.bark,
              color: T.cream,
              borderRadius: 10,
              textDecoration: "none",
            }}
          >
            Request a Sample
          </a>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .hamburger { display: flex !important; }
        }
      `}</style>
    </>
  )
}