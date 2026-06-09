'use client'
import { useState, useEffect, useRef } from "react";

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
};

const S = {
  eyebrow: { fontSize: 10, fontWeight: 500, letterSpacing: "0.12em", textTransform: "uppercase", color: T.barkFaint },
  h1: { fontFamily: "Georgia, 'Times New Roman', serif", fontSize: 52, fontWeight: 400, lineHeight: 1.12, color: T.soil },
  h2: { fontFamily: "Georgia, 'Times New Roman', serif", fontSize: 28, fontWeight: 400, color: T.soil },
  h3: { fontSize: 14, fontWeight: 500, color: T.soil },
  body: { fontSize: 14, color: T.barkLight, lineHeight: 1.75 },
  section: { padding: "80px 80px", borderBottom: `0.5px solid ${T.border}` },
  card: { border: `0.5px solid ${T.border}`, borderRadius: 16, padding: "24px 26px", background: T.white },
  btnPrimary: { fontSize: 13, fontWeight: 500, padding: "12px 28px", background: T.bark, color: T.cream, border: "none", borderRadius: 8, cursor: "pointer", textDecoration: "none", display: "inline-block", lineHeight: "1.6" },
  btnSecondary: { fontSize: 13, padding: "12px 28px", background: "transparent", color: T.soil, border: `0.5px solid ${T.borderMid}`, borderRadius: 8, cursor: "pointer", textDecoration: "none", display: "inline-block", lineHeight: "1.6" },
};

export function useScrollReveal(threshold = 0.12) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    // Small delay so page can fully render before we start watching
    const timer = setTimeout(() => {
      const obs = new IntersectionObserver(([e]) => {
        if (e.isIntersecting) { setVisible(true); obs.disconnect(); }
      }, { threshold });
      obs.observe(el);
    }, 100);
    return () => { clearTimeout(timer); };
  }, [threshold]);
  return [ref, visible];
}

function useTypewriter(text, speed = 38) {
  const [displayed, setDisplayed] = useState("");
  const [done, setDone] = useState(false);
  useEffect(() => {
    setDisplayed(""); setDone(false);
    let i = 0;
    const tick = () => { setDisplayed(text.slice(0, ++i)); if (i < text.length) setTimeout(tick, speed); else setDone(true); };
    setTimeout(tick, speed * 8);
  }, [text, speed]);
  return [displayed, done];
}

function useParallax(speed = 0.18) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const onScroll = () => { if (el) el.style.transform = `translateY(${window.scrollY * speed}px)`; };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [speed]);
  return ref;
}

function Pill({ children, color = "gray" }) {
  const map = { gray: [T.grayBg, T.grayText], teal: [T.tealBg, T.tealText], amber: [T.amberBg, T.amberText] };
  const [bg, fg] = map[color];
  return <span className="pill-hover" style={{ fontSize: 10, fontWeight: 600, padding: "4px 12px", borderRadius: 99, background: bg, color: fg, display: "inline-block", letterSpacing: "0.04em" }}>{children}</span>;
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
          <div style={{ fontSize: 15, fontWeight: 600, letterSpacing: "0.10em", color: light ? T.cream : T.soil, lineHeight: 1 }}>DONGXIAO</div>
          <div style={{ fontSize: 9, letterSpacing: "0.18em", color: light ? T.sandLight : T.barkFaint, marginTop: 2 }}>CASHMERE</div>
        </div>
      )}
    </div>
  );
}

import SharedNav from './SharedNav'

// ─── TrustBadge ───────────────────────────────────────────────────────────────
// Thin certification strip below the nav bar, above Hero
function TrustBadge() {
  const certs = [
    { label: "GRS Certified", icon: "🧵" },
    { label: "OEKO-TEX Standard 100", icon: "✓" },
    { label: "ISO 9001:2015", icon: "⚙" },
    { label: "SGS Inspected", icon: "🔬" },
    { label: "BSCI Compliant", icon: "🏭" },
  ];
  return (
    <div
      style={{
        background: `linear-gradient(90deg, ${T.soilMid}, ${T.bark})`,
        borderTop: `0.5px solid rgba(255,255,255,0.08)`,
        borderBottom: `0.5px solid rgba(255,255,255,0.06)`,
        padding: "8px 24px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 0,
        flexWrap: "wrap",
      }}
    >
      {certs.map((c, i) => (
        <div
          key={c.label}
          style={{
            display: "flex",
            alignItems: "center",
            gap: 6,
            padding: "4px 20px",
            borderRight: i < certs.length - 1 ? `0.5px solid rgba(255,255,255,0.12)` : "none",
          }}
        >
          <span style={{ fontSize: 12, opacity: 0.75 }}>{c.icon}</span>
          <span
            style={{
              fontSize: 10,
              color: T.sandLight,
              letterSpacing: "0.07em",
              textTransform: "uppercase",
              fontWeight: 500,
            }}
          >
            {c.label}
          </span>
        </div>
      ))}
    </div>
  );
}

// ─── Hero (纯色背景 + 金色装饰带) ──────────────────────────────────────────────
function Hero() {
  const [ref, visible] = useScrollReveal(0.05);
  const [statsRef, statsVisible] = useScrollReveal(0.1);
  return (
    <section style={{ position: "relative", overflow: "hidden", borderBottom: `0.5px solid ${T.border}` }}>
      {/* Gradient background — warm cream to sand, noticeable */}
      <div style={{ position: "absolute", inset: 0, background: `linear-gradient(150deg, #FFFDF9 0%, #FAF7F2 30%, #F0E6D3 65%, #E8D5BC 100%)`, zIndex: 0 }} />
      {/* Decorative overlay shapes */}
      <div style={{ position: "absolute", top: -140, right: -100, width: 620, height: 620, borderRadius: "50%", background: `radial-gradient(circle, rgba(196,169,138,0.30) 0%, transparent 60%)`, pointerEvents: "none" }} />
      <div style={{ position: "absolute", bottom: -120, left: -140, width: 540, height: 400, borderRadius: "50%", background: `radial-gradient(circle, rgba(107,79,58,0.10) 0%, transparent 65%)`, pointerEvents: "none" }} />

      {/* Main content */}
      <div ref={ref} className={visible ? "reveal visible" : "reveal"} style={{ maxWidth: 900, margin: "0 auto", padding: "80px 64px 0", textAlign: "center", position: "relative", zIndex: 1 }}>
        {/* Eyebrow */}
        <div style={{ display: "inline-flex", alignItems: "center", gap: 8, marginBottom: 32, background: T.grayBg, padding: "6px 16px", borderRadius: 99, width: "fit-content", animation: "fadeIn 0.6s ease 0.2s both" }}>
          <span style={{ width: 6, height: 6, borderRadius: "50%", background: T.bark, display: "inline-block" }} />
          <span style={{ ...S.eyebrow, color: T.barkLight, fontSize: 10 }}>Inner Mongolia · Est. 2012 · Grade A Cashmere</span>
        </div>

        {/* Heading */}
        <h1 style={{ ...S.h1, marginBottom: 24, animation: "fadeUp 0.7s cubic-bezier(0.22,1,0.36,1) 0.35s both", fontSize: 60 }}>
          The cashmere your<br />
          customers will ask<br />
          <em style={{ fontStyle: "italic", color: T.barkFaint }}>about by name.</em>
        </h1>

        {/* Subtext */}
        <p style={{ ...S.body, maxWidth: 520, margin: "0 auto 40px", fontSize: 15, lineHeight: 1.8, animation: "fadeUp 0.7s cubic-bezier(0.22,1,0.36,1) 0.5s both" }}>
          We manufacture premium Inner Mongolia cashmere for fashion brands, boutiques, and private label buyers worldwide. MOQ from 50 pieces. Sampling in 7 days.
        </p>

        {/* CTA Buttons */}
        <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap", marginBottom: 64, animation: "fadeUp 0.7s cubic-bezier(0.22,1,0.36,1) 0.65s both" }}>
          <a href="/contact" className="btn-primary" style={{ ...S.btnPrimary, fontSize: 14, padding: "13px 32px", boxShadow: "0 4px 16px rgba(107,79,58,0.25)", position: "relative", overflow: "hidden" }}>Request Free Samples</a>
          <a href="/products" className="btn-secondary" style={{ ...S.btnSecondary, fontSize: 14, padding: "13px 32px", position: "relative", overflow: "hidden" }}>View Catalog</a>
        </div>

        {/* Product collage — visual proof of real products */}
        <div style={{ animation: "fadeUp 0.8s cubic-bezier(0.22,1,0.36,1) 0.8s both" }}>
          <div style={{ maxWidth: 900, margin: "0 auto", position: "relative" }}>
            {/* Floating label */}
            <div style={{
              position: "absolute", top: 16, left: 16, zIndex: 2,
              background: "rgba(255,253,249,0.88)", backdropFilter: "blur(8px)",
              border: `0.5px solid ${T.border}`, borderRadius: 8,
              padding: "6px 14px", display: "flex", alignItems: "center", gap: 8,
              boxShadow: "0 2px 12px rgba(61,43,31,0.08)",
            }}>
              <span style={{ width: 7, height: 7, borderRadius: "50%", background: T.bark, display: "inline-block", animation: "pulse-dot 2s ease-in-out infinite" }} />
              <span style={{ fontSize: 10, color: T.bark, fontWeight: 600, letterSpacing: "0.06em", textTransform: "uppercase" }}>From our catalog</span>
            </div>

            {/* Asymmetric collage grid */}
            <div style={{
              display: "grid",
              gridTemplateColumns: "1.1fr 0.9fr",
              gridTemplateRows: "auto auto",
              gap: 10,
              borderRadius: 16,
              overflow: "hidden",
              boxShadow: "0 16px 48px rgba(61,43,31,0.14), 0 4px 16px rgba(61,43,31,0.08)",
            }}>
              {/* Large left — main catalogue spread */}
              <div style={{ gridRow: "1 / 3", position: "relative", overflow: "hidden", minHeight: 360 }}>
                <img
                  src="/products/catalogue_page_01.png"
                  alt="Cashmere sweater collection"
                  style={{ width: "100%", height: "100%", objectFit: "cover", display: "block", transition: "transform 0.6s ease" }}
                  onMouseEnter={e => e.currentTarget.style.transform = "scale(1.03)"}
                  onMouseLeave={e => e.currentTarget.style.transform = "scale(1)"}
                />
                <div style={{
                  position: "absolute", bottom: 0, left: 0, right: 0,
                  background: "linear-gradient(transparent, rgba(61,43,31,0.55))",
                  padding: "32px 20px 18px",
                }}>
                  <div style={{ fontFamily: "Georgia, serif", fontSize: 15, color: T.cream, fontStyle: "italic" }}>Classic Crew Neck</div>
                  <div style={{ fontSize: 10, color: T.sandLight, marginTop: 2, letterSpacing: "0.06em" }}>100% Grade A · 14.5µm</div>
                </div>
              </div>

              {/* Top right */}
              <div style={{ position: "relative", overflow: "hidden", height: 175 }}>
                <img
                  src="/products/catalogue_page_02.png"
                  alt="Woven pashmina scarf"
                  style={{ width: "100%", height: "100%", objectFit: "cover", display: "block", transition: "transform 0.6s ease" }}
                  onMouseEnter={e => e.currentTarget.style.transform = "scale(1.03)"}
                  onMouseLeave={e => e.currentTarget.style.transform = "scale(1)"}
                />
                <div style={{
                  position: "absolute", bottom: 0, left: 0, right: 0,
                  background: "linear-gradient(transparent, rgba(61,43,31,0.5))",
                  padding: "20px 14px 12px",
                }}>
                  <div style={{ fontFamily: "Georgia, serif", fontSize: 12, color: T.cream, fontStyle: "italic" }}>Woven Pashmina</div>
                </div>
              </div>

              {/* Bottom right — color swatches */}
              <div style={{ position: "relative", overflow: "hidden", height: 175 }}>
                <img
                  src="/products/catalogue_page_03.png"
                  alt="Color card swatches"
                  style={{ width: "100%", height: "100%", objectFit: "cover", display: "block", transition: "transform 0.6s ease" }}
                  onMouseEnter={e => e.currentTarget.style.transform = "scale(1.03)"}
                  onMouseLeave={e => e.currentTarget.style.transform = "scale(1)"}
                />
                <div style={{
                  position: "absolute", bottom: 0, left: 0, right: 0,
                  background: "linear-gradient(transparent, rgba(61,43,31,0.5))",
                  padding: "20px 14px 12px",
                }}>
                  <div style={{ fontFamily: "Georgia, serif", fontSize: 12, color: T.cream, fontStyle: "italic" }}>300+ Colors</div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* Stats row */}
      <div ref={statsRef} className={`reveal-group ${statsVisible ? "visible" : ""}`} style={{
        display: "grid",
        gridTemplateColumns: "repeat(4, 1fr)",
        gap: 0,
        borderTop: `0.5px solid ${T.border}`,
        marginTop: 0,
        position: "relative",
        zIndex: 1,
      }}>
        {[["20+", "Years\nmanufacturing"], ["14.5µm", "Avg. fiber\ndiameter"], ["50 pcs", "Min. order\nquantity"], ["98%", "Repeat order\nrate"]].map(([n, l], i) => (
          <div key={n} style={{
            flex: 1,
            padding: "32px 24px",
            borderRight: i < 3 ? `0.5px solid ${T.border}` : "none",
            background: i % 2 === 0 ? T.white : T.creamDark,
            textAlign: "center",
          }}>
            <div style={{ fontSize: 28, fontWeight: 500, color: T.soil, fontFamily: "Georgia, serif" }}>{n}</div>
            <div style={{ fontSize: 11, color: T.barkLight, marginTop: 4, lineHeight: 1.5, whiteSpace: "pre-line" }}>{l}</div>
          </div>
        ))}
      </div>

      {/* Gold decorative bar */}
      <div style={{ height: 4, background: `linear-gradient(90deg, transparent 0%, ${T.bark} 20%, ${T.barkFaint} 50%, ${T.bark} 80%, transparent 100%)`, position: "relative", zIndex: 1 }} />

      {/* Certifications strip */}
      <div style={{ background: T.creamDark, padding: "20px 64px", display: "flex", alignItems: "center", justifyContent: "center", gap: 32, position: "relative", zIndex: 1 }}>
        <span style={{ fontSize: 10, color: T.barkFaint, letterSpacing: "0.12em", textTransform: "uppercase" }}>Certified by</span>
        {["OEKO-TEX", "GRS", "ISO 9001", "SGS"].map(c => (
          <span key={c} style={{ fontSize: 11, fontWeight: 600, color: T.bark, letterSpacing: "0.04em" }}>{c}</span>
        ))}
        <span style={{ fontSize: 10, color: T.barkFaint, letterSpacing: "0.08em", textTransform: "uppercase", marginLeft: 16 }}>From Ordos · Inner Mongolia</span>
      </div>
    </section>
  );
}

// ─── CategoryBanner ────────────────────────────────────────────────────────────
// Full-width product category entry strip between Hero and Pillars
function CategoryBanner() {
  const categories = [
    {
      label: "Sweaters",
      sub: "Crew necks, cardigans & turtlenecks",
      href: "/products?cat=Sweaters",
      img: "/products/catalogue_page_04.png",
      accent: T.bark,
    },
    {
      label: "Scarves",
      sub: "Woven pashmina & printed designs",
      href: "/products?cat=Scarves",
      img: "/products/catalogue_page_05.png",
      accent: T.soilMid,
    },
    {
      label: "Accessories",
      sub: "Hats, gloves, wraps & more",
      href: "/products?cat=Accessories",
      img: "/products/catalogue_page_06.png",
      accent: T.barkLight,
    },
    {
      label: "OEM / ODM",
      sub: "Custom production from scratch",
      href: "/products?cat=OEM%2FODM",
      img: "/products/catalogue_page_07.png",
      accent: T.soilMid,
    },
  ];

  return (
    <section style={{ padding: "32px 0 48px", background: T.cream }}>
      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 24px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12 }}>
          {categories.map((cat) => (
            <a
              key={cat.label}
              href={cat.href}
              style={{
                display: "block",
                position: "relative",
                borderRadius: 14,
                overflow: "hidden",
                textDecoration: "none",
                aspectRatio: "3 / 4",
                boxShadow: "0 4px 20px rgba(61,43,31,0.10)",
              }}
            >
              {/* Background image */}
              <img
                src={cat.img}
                alt={cat.label}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  display: "block",
                  transition: "transform 0.55s cubic-bezier(0.22,1,0.36,1)",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.06)")}
                onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
              />
              {/* Dark gradient overlay */}
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background: "linear-gradient(to top, rgba(61,43,31,0.72) 35%, rgba(61,43,31,0.08) 70%, transparent 100%)",
                }}
              />
              {/* Text content */}
              <div
                style={{
                  position: "absolute",
                  bottom: 0,
                  left: 0,
                  right: 0,
                  padding: "20px 16px 18px",
                }}
              >
                <div
                  style={{
                    fontSize: 10,
                    color: "rgba(255,253,249,0.7)",
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                    marginBottom: 4,
                  }}
                >
                  Explore
                </div>
                <div
                  style={{
                    fontFamily: "Georgia, serif",
                    fontSize: 17,
                    color: T.cream,
                    fontWeight: 400,
                    lineHeight: 1.2,
                    marginBottom: 4,
                  }}
                >
                  {cat.label}
                </div>
                <div
                  style={{
                    fontSize: 10,
                    color: "rgba(255,253,249,0.6)",
                    letterSpacing: "0.02em",
                  }}
                >
                  {cat.sub}
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Pillars ──────────────────────────────────────────────────────────────────
function Pillars() {
  const [ref, visible] = useScrollReveal(0.1);
  const items = [
    { icon: "⛰", title: "Origin you can verify", desc: "100% Grade A Inner Mongolia cashmere. Fiber origin certificates available for every production run. No blends, no shortcuts.", tag: "Traceable supply chain", color: "gray" },
    { icon: "📐", title: "Flexible from day one", desc: "MOQ of 50 pieces per style. Custom colors, labels, and packaging. Full OEM/ODM support from sketch to finished garment.", tag: "MOQ from 50pcs", color: "teal" },
    { icon: "⏱", title: "Timelines that hold", desc: "Sample ready in 7–10 days. Bulk production in 30–45 days. We build delivery reliability into every order — not just the first one.", tag: "7-day sampling", color: "amber" },
  ];
  return (
    <section style={{ ...S.section, background: T.white }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 40 }}>
        <div>
          <div style={S.eyebrow}>Why buyers choose us</div>
          <h2 style={{ ...S.h2, marginTop: 10 }}>Built for brands that care<br />about what they source</h2>
        </div>
        <a href="/about" className="btn-secondary" style={{ ...S.btnSecondary, fontSize: 12, padding: "9px 20px", position: "relative", overflow: "hidden" }}>Learn about us →</a>
      </div>
      <div ref={ref} className={`reveal-group ${visible ? "visible" : ""}`} style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 16 }}>
        {items.map(item => (
          <div key={item.title} className="card-hover" style={{ ...S.card, background: T.creamDark }}>
            <div style={{ width: 44, height: 44, borderRadius: 10, background: T.white, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, marginBottom: 18, border: `0.5px solid ${T.border}` }}>{item.icon}</div>
            <div style={{ ...S.h3, marginBottom: 8, fontSize: 15 }}>{item.title}</div>
            <p style={{ ...S.body, fontSize: 13 }}>{item.desc}</p>
            <div style={{ marginTop: 18, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <Pill color={item.color}>{item.tag}</Pill>
              <a href="/contact" style={{ fontSize: 11, color: T.bark, textDecoration: "none", fontWeight: 500 }}>Inquire →</a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

// ─── Origin ───────────────────────────────────────────────────────────────────
function Origin() {
  const [ref, visible] = useScrollReveal(0.1);
  const specs = [["Fiber fineness", "14.0 – 15.5 microns"], ["Fiber length", "36mm – 42mm avg."], ["Purity grade", "Grade A · <0.3% VM"], ["Annual capacity", "200,000 pieces"]];
  return (
    <section style={{ ...S.section, background: T.creamDark }}>
      <div ref={ref} className={`reveal-group ${visible ? "visible" : ""}`} style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 64, alignItems: "center" }}>
        <div style={{ background: `linear-gradient(135deg, ${T.soilMid} 0%, ${T.bark} 70%, ${T.barkFaint} 100%)`, borderRadius: 20, height: 280, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 12, position: "relative", overflow: "hidden" }}>
          <div style={{ position: "absolute", width: 200, height: 200, borderRadius: "50%", border: "0.5px solid rgba(255,255,255,0.08)", top: "50%", left: "50%", transform: "translate(-50%,-50%)", animation: "float 5s ease-in-out infinite" }} />
          <DongxiaoLogo size={56} showText={false} light={true} />
          <span style={{ fontSize: 11, background: "rgba(255,255,255,0.12)", color: T.sandLight, border: "0.5px solid rgba(255,255,255,0.2)", borderRadius: 99, padding: "5px 14px", fontWeight: 500 }}>Inner Mongolia Plateau · 1,000m+</span>
          <div style={{ fontSize: 11, color: T.barkFaint, opacity: 0.8 }}>Alxa · Ordos · Xilingol</div>
        </div>
        <div>
          <Pill color="gray">Raw material origin</Pill>
          <h2 style={{ ...S.h2, marginTop: 16, marginBottom: 16, lineHeight: 1.25 }}>Where exceptional<br />cashmere begins</h2>
          <p style={{ ...S.body, marginBottom: 28 }}>The Mongolian plateau's extreme climate forces cashmere goats to grow an exceptionally fine undercoat. This is the fiber we work with. No substitutes.</p>
          <div style={{ display: "flex", flexDirection: "column", gap: 10, background: T.white, borderRadius: 12, padding: "16px 20px", border: `0.5px solid ${T.border}` }}>
            {specs.map(([k, v]) => (
              <div key={k} style={{ display: "flex", alignItems: "center", gap: 12, fontSize: 13 }}>
                <span style={{ width: 6, height: 6, borderRadius: "50%", background: T.bark, flexShrink: 0, opacity: 0.6 }} />
                <span style={{ color: T.barkLight, width: 140, flexShrink: 0 }}>{k}</span>
                <span style={{ fontWeight: 500, color: T.soil }}>{v}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Process ──────────────────────────────────────────────────────────────────
function Process() {
  const [ref, visible] = useScrollReveal(0.1);
  const steps = [
    ["01", "Share your brief", "Send us your design, specs, or inspiration image. We respond within 24 hours.", "📋"],
    ["02", "Receive your sample", "Physical sample shipped within 7–10 business days. Revisions welcome.", "📦"],
    ["03", "Approve & produce", "Lock in your order. Production with a dedicated QC team on your run.", "✅"],
    ["04", "Ship & track", "FOB or CIF. Full tracking + pre-shipment inspection report included.", "✈"],
  ];
  return (
    <section style={{ ...S.section, background: T.white }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 40 }}>
        <div>
          <div style={S.eyebrow}>How we work</div>
          <h2 style={{ ...S.h2, marginTop: 10 }}>From inquiry to delivery</h2>
        </div>
        <a href="/contact" className="btn-primary" style={{ ...S.btnPrimary, fontSize: 12, padding: "9px 20px", position: "relative", overflow: "hidden" }}>Start now →</a>
      </div>
      <div ref={ref} className={`reveal-group ${visible ? "visible" : ""}`} style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 12 }}>
        {steps.map(([num, name, desc, icon], i) => (
          <div key={num} className="card-hover" style={{ background: T.creamDark, borderRadius: 16, padding: "24px 22px", position: "relative" }}>
            <div style={{ fontSize: 11, fontWeight: 600, color: T.barkFaint, letterSpacing: "0.08em", marginBottom: 16 }}>{num}</div>
            <div style={{ fontSize: 22, marginBottom: 14 }}>{icon}</div>
            <div style={{ ...S.h3, marginBottom: 8 }}>{name}</div>
            <p style={{ fontSize: 12, color: T.barkLight, lineHeight: 1.65 }}>{desc}</p>
            {i < steps.length - 1 && (
              <div style={{ position: "absolute", right: -8, top: "50%", transform: "translateY(-50%)", fontSize: 14, color: T.barkFaint, zIndex: 1 }}>→</div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

// ─── OEM ──────────────────────────────────────────────────────────────────────
function OEM() {
  const [ref, visible] = useScrollReveal(0.1);
  const items = [
    ["🏷", "Private label", "Your logo, your labels, your packaging. Full confidentiality guaranteed."],
    ["✏️", "Custom design (ODM)", "Bring a concept or sketch. We develop patterns, silhouettes, and colorways."],
    ["🎨", "Color & yarn matching", "300+ Pantone-matched colors. Custom dyeing from 10kg minimums."],
    ["📦", "Packaging & retail-ready", "Hangtags, polybags, gift boxes, tissue paper — retail-ready."],
  ];
  return (
    <section style={{ ...S.section, background: T.creamDark }}>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 64, alignItems: "center" }}>
        <div>
          <div style={S.eyebrow}>OEM & ODM services</div>
          <h2 style={{ ...S.h2, marginTop: 10, marginBottom: 16, lineHeight: 1.25 }}>Your brand.<br />Our craft.</h2>
          <p style={{ ...S.body, marginBottom: 28 }}>Whether you have a finished design or just a starting point, we can take it to production — with full branding support from day one.</p>
          <div style={{ display: "flex", gap: 10 }}>
            <a href="/contact" className="btn-primary" style={{ ...S.btnPrimary, position: "relative", overflow: "hidden" }}>Discuss your project →</a>
            <a href="/products" className="btn-secondary" style={{ ...S.btnSecondary, position: "relative", overflow: "hidden" }}>View catalog</a>
          </div>
        </div>
        <div ref={ref} className={`reveal-group ${visible ? "visible" : ""}`} style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
          {items.map(([icon, title, desc]) => (
            <div key={title} className="card-hover" style={{ ...S.card }}>
              <div style={{ fontSize: 20, marginBottom: 10 }}>{icon}</div>
              <div style={{ ...S.h3, marginBottom: 6, fontSize: 13 }}>{title}</div>
              <p style={{ fontSize: 12, color: T.barkLight, lineHeight: 1.6 }}>{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Trust ───────────────────────────────────────────────────────────────────
function Trust() {
  const [ref, visible] = useScrollReveal(0.1);
  const stats = [["20yr", "Factory history"], ["12", "Export markets"], ["98%", "Repeat orders"], ["200k", "Pieces/year"]];
  const certs = ["GRS Certified", "OEKO-TEX Standard 100", "ISO 9001:2015", "SGS Inspected"];
  return (
    <section style={{ ...S.section, background: T.white }}>
      <div style={S.eyebrow}>Track record</div>
      <h2 style={{ ...S.h2, marginTop: 10, marginBottom: 32 }}>Numbers that matter to buyers</h2>
      <div ref={ref} className={`reveal-group ${visible ? "visible" : ""}`} style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 12, marginBottom: 24 }}>
        {stats.map(([n, l]) => (
          <div key={n} className="card-hover" style={{ background: `linear-gradient(135deg, ${T.soilMid}, ${T.bark})`, borderRadius: 16, padding: "28px 24px", textAlign: "center" }}>
            <div style={{ fontFamily: "Georgia, serif", fontSize: 32, fontWeight: 400, color: T.cream }}>{n}</div>
            <div style={{ fontSize: 12, color: T.sandLight, marginTop: 6, opacity: 0.8 }}>{l}</div>
          </div>
        ))}
      </div>
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
        {certs.map(c => (
          <span key={c} style={{ border: `0.5px solid ${T.border}`, borderRadius: 99, padding: "7px 16px", fontSize: 11, color: T.barkLight, display: "flex", alignItems: "center", gap: 6, background: T.creamDark }}>
            <span style={{ color: T.bark, fontWeight: 600 }}>✓</span> {c}
          </span>
        ))}
      </div>
    </section>
  );
}

// ─── Testimonials ─────────────────────────────────────────────────────────────
function Testimonials() {
  const [ref, visible] = useScrollReveal(0.1);
  const items = [
    { quote: "The fiber quality is genuinely comparable to what we've sourced from Scottish mills — at a significantly better price point. Sampling was fast and communication was clear throughout.", name: "Sarah R.", co: "Senior Buyer · US Knitwear Brand", initials: "SR", tag: "Sweaters" },
    { quote: "We've now placed four orders. Lead times are consistent, quality checks are thorough, and they flagged a minor yarn lot issue before we did. That kind of proactivity is rare.", name: "Thomas H.", co: "Founder · European Private Label Brand", initials: "TH", tag: "Scarves" },
    { quote: "Started with a 60-piece trial. Their willingness to work at that scale — with full branding — made it easy to test the market. We've since scaled to 500+ per style.", name: "Amanda L.", co: "Owner · Boutique Knitwear Label, UK", initials: "AL", tag: "OEM / ODM" },
    { quote: "The sustainability documentation they provided — fiber origin certificates, GRS paperwork — made our compliance process straightforward. Our customers ask about sourcing, and we have answers.", name: "Maja N.", co: "Sourcing Director · Scandinavian Brand", initials: "MN", tag: "Accessories" },
  ];
  const stats = [
    { n: "150+", l: "Active buyer accounts" },
    { n: "14", l: "Countries served" },
    { n: "98%", l: "Would recommend" },
    { n: "4.9★", l: "Average rating" },
  ];
  return (
    <section style={{ ...S.section, background: T.creamDark }}>
      {/* Stats bar */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 1, background: T.border, marginBottom: 40, borderRadius: 14, overflow: "hidden" }}>
        {stats.map(({ n, l }) => (
          <div key={l} style={{ background: T.cream, padding: "20px 16px", textAlign: "center" }}>
            <div style={{ fontFamily: "Georgia, serif", fontSize: 26, color: T.soil, fontWeight: 400 }}>{n}</div>
            <div style={{ fontSize: 10, color: T.barkLight, marginTop: 4, letterSpacing: "0.05em" }}>{l}</div>
          </div>
        ))}
      </div>

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 28 }}>
        <div>
          <div style={S.eyebrow}>Client voices</div>
          <h2 style={{ ...S.h2, marginTop: 10 }}>What our buyers say</h2>
        </div>
        <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
          {[1,2,3,4,5].map(s => <span key={s} style={{ color: T.bark, fontSize: 14 }}>★</span>)}
          <span style={{ fontSize: 12, color: T.barkLight, marginLeft: 4 }}>4.9 / 5 · verified reviews</span>
        </div>
      </div>
      <div ref={ref} className={`reveal-group ${visible ? "visible" : ""}`} style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
        {items.map(item => (
          <div key={item.name} className="card-hover tilt-card" style={{ ...S.card, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12 }}>
              <div style={{ fontSize: 32, color: T.sand, fontFamily: "Georgia, serif", lineHeight: 1 }}>"</div>
              <span style={{ fontSize: 9, fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", color: T.barkLight, background: T.creamDark, border: `0.5px solid ${T.border}`, borderRadius: 99, padding: "3px 10px" }}>{item.tag}</span>
            </div>
            <p style={{ fontFamily: "Georgia, serif", fontSize: 14, color: T.soil, lineHeight: 1.8, fontStyle: "italic", marginBottom: 20, flex: 1 }}>{item.quote}</p>
            <div style={{ display: "flex", alignItems: "center", gap: 10, paddingTop: 16, borderTop: `0.5px solid ${T.border}` }}>
              <div style={{ width: 36, height: 36, borderRadius: "50%", background: `linear-gradient(135deg, ${T.soilMid}, ${T.bark})`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 600, color: T.cream, flexShrink: 0 }}>{item.initials}</div>
              <div>
                <div style={{ fontSize: 12, fontWeight: 600, color: T.soil }}>{item.name}</div>
                <div style={{ fontSize: 11, color: T.barkLight }}>{item.co}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

// ─── FAQ ──────────────────────────────────────────────────────────────────────
function FAQ() {
  const [ref, visible] = useScrollReveal(0.1);
  const [open, setOpen] = useState(null);
  const items = [
    ["What is your minimum order quantity?", "50 pieces per style, per color. For new clients placing their first order, we're flexible — contact us to discuss your specific requirements."],
    ["How long does sampling take?", "Standard samples are ready in 7–10 business days from the time we confirm your spec sheet. Expedited 5-day sampling is available for an additional fee."],
    ["Can you match our existing colorway or Pantone reference?", "Yes. We match to Pantone TPX and physical swatches. Color approval samples are sent before bulk production begins."],
    ["What payment terms do you offer?", "Standard terms: 30% deposit to start production, 70% balance before shipment. For established clients, we offer net-30 and letter of credit arrangements."],
    ["Do you offer FOB and CIF pricing?", "Both. FOB Tianjin is our default. CIF to your port of choice is available — please specify your destination when requesting a quote."],
  ];
  return (
    <section style={{ ...S.section, background: `linear-gradient(160deg, ${T.creamDark} 0%, ${T.cream} 50%), url('/products/catalogue_page_09.png') center/cover no-repeat`, position: "relative" }}>
      {/* Subtle dark overlay so text remains legible */}
      <div style={{ position: "absolute", inset: 0, background: "rgba(61,43,31,0.04)", pointerEvents: "none" }} />
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 64 }}>
        <div>
          <div style={S.eyebrow}>Buyer FAQ</div>
          <h2 style={{ ...S.h2, marginTop: 10, marginBottom: 16, lineHeight: 1.3 }}>Questions we hear<br />from new clients</h2>
          <p style={{ ...S.body, fontSize: 13, marginBottom: 28 }}>Can't find what you're looking for? Our sourcing team responds within 24 hours.</p>
          <a href="/contact" className="btn-primary" style={{ ...S.btnPrimary, position: "relative", overflow: "hidden" }}>Ask us directly →</a>
        </div>
        <div ref={ref} className={visible ? "reveal visible" : "reveal"} style={{ transitionDelay: "0.2s" }}>
          {items.map(([q, a], i) => (
            <div key={q} style={{ borderBottom: `0.5px solid ${T.border}`, padding: "18px 0" }}>
              <button onClick={() => setOpen(open === i ? null : i)} style={{ width: "100%", textAlign: "left", background: "none", border: "none", cursor: "pointer", display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12 }}>
                <span style={{ fontSize: 13, fontWeight: 500, color: T.soil }}>{q}</span>
                <span style={{ color: T.bark, fontSize: 18, flexShrink: 0, fontWeight: 300, transition: "transform 0.3s ease", transform: open === i ? "rotate(180deg)" : "rotate(0deg)" }}>▼</span>
              </button>
              {open === i ? <p className="faq-answer open" style={{ ...S.body, fontSize: 13, marginTop: 12 }}>{a}</p> : null}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── CTA ──────────────────────────────────────────────────────────────────────
function CTA() {
  const [ref, visible] = useScrollReveal(0.1);
  const [email, setEmail] = useState("");
  return (
    <section ref={ref} className={visible ? "reveal visible" : "reveal"} style={{ padding: "80px", background: `linear-gradient(135deg, ${T.soilMid} 0%, ${T.bark} 60%, ${T.barkFaint} 100%)`, position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", width: 600, height: 600, borderRadius: "50%", border: "0.5px solid rgba(255,255,255,0.06)", top: "50%", left: "60%", transform: "translate(-50%,-50%)" }} />
      <div style={{ position: "relative", maxWidth: 560 }}>
        <Pill color="teal">Start a conversation</Pill>
        <h2 style={{ fontFamily: "Georgia, serif", fontSize: 36, fontWeight: 400, color: T.cream, marginTop: 20, marginBottom: 14, lineHeight: 1.2 }}>
          Ready to see the quality<br />for yourself?
        </h2>
        <p style={{ fontSize: 14, color: T.sandLight, marginBottom: 32, lineHeight: 1.75, opacity: 0.88, maxWidth: 440 }}>
          Request a complimentary sample pack — our most popular styles, delivered to your door within 10 business days.
        </p>
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginBottom: 28 }}>
          <a href="/contact" className="btn-primary" style={{ background: T.cream, color: T.bark, fontSize: 14, padding: "13px 32px", boxShadow: "0 4px 20px rgba(0,0,0,0.15)", position: "relative", overflow: "hidden" }}>Request Free Sample Pack</a>
          <a href="/products" className="btn-secondary" style={{ color: T.cream, borderColor: "rgba(255,255,255,0.3)", fontSize: 14, padding: "13px 32px", position: "relative", overflow: "hidden" }}>View Product Catalog</a>
        </div>
        <div style={{ display: "flex", gap: 8, maxWidth: 400 }}>
          <input type="email" placeholder="Your work email" value={email} onChange={e => setEmail(e.target.value)}
            className="input-glow"
            style={{ flex: 1, fontSize: 13, padding: "10px 16px", border: "0.5px solid rgba(255,255,255,0.25)", borderRadius: 8, outline: "none", background: "rgba(255,255,255,0.1)", color: T.cream, transition: "border-color 0.2s ease" }} />
          <button className="btn-primary" style={{ background: T.cream, color: T.bark, whiteSpace: "nowrap", padding: "10px 20px", position: "relative", overflow: "hidden" }}>Get catalog</button>
        </div>
        <p style={{ fontSize: 11, marginTop: 12, color: T.sandLight, opacity: 0.55 }}>No spam. Just our latest lookbook. Unsubscribe anytime.</p>
      </div>
    </section>
  );
}

// ─── Footer ───────────────────────────────────────────────────────────────────
function Footer() {
  const certs = [{ label: "OEKO-TEX®\nSTANDARD 100", icon: "🌿" }, { label: "RWS\nCertified", icon: "🐑" }, { label: "ISO\n9001", icon: "✦" }, { label: "SGS\nQualified", icon: "🔬" }];
  const socials = [{ label: "Instagram", icon: "📷", href: "#" }, { label: "Facebook", icon: "f", href: "#" }, { label: "LinkedIn", icon: "in", href: "#" }, { label: "Pinterest", icon: "P", href: "#" }, { label: "X", icon: "𝕏", href: "#" }];
  return (
    <footer style={{ background: T.soil }}>
      <div style={{ borderBottom: `0.5px solid rgba(196,169,138,0.2)`, padding: "28px 80px", display: "flex", alignItems: "center", justifyContent: "center", gap: 36 }}>
        <div style={{ fontSize: 11, color: T.barkFaint, letterSpacing: "0.08em", textTransform: "uppercase" }}>Certified by</div>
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
      <div style={{ borderBottom: `0.5px solid rgba(196,169,138,0.15)`, padding: "18px 80px", display: "flex", alignItems: "center", justifyContent: "center", gap: 24 }}>
        {socials.map(s => (
          <a key={s.label} href={s.href} className="social-icon" style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 5, textDecoration: "none" }}>
            <div style={{ width: 34, height: 34, borderRadius: "50%", background: "rgba(196,169,138,0.1)", border: `0.5px solid rgba(196,169,138,0.22)`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, color: T.barkFaint }}>{s.icon}</div>
            <div style={{ fontSize: 9, color: T.barkFaint, opacity: 0.55, letterSpacing: "0.06em", textTransform: "uppercase" }}>{s.label}</div>
          </a>
        ))}
      </div>
      <div style={{ padding: "18px 80px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <DongxiaoLogo size={26} showText={false} light={true} />
          <div style={{ fontSize: 11, color: T.barkFaint, opacity: 0.6 }}>© 2026 Dongxiao Cashmere · Inner Mongolia, China</div>
        </div>
        <div style={{ display: "flex", gap: 24 }}>
          {[["Privacy", "#"], ["Terms", "#"], ["Contact", "/contact"], ["About", "/about"]].map(([l, href]) => (
            <a key={l} href={href} style={{ fontSize: 11, color: T.barkFaint, textDecoration: "none", opacity: 0.6 }}>{l}</a>
          ))}
        </div>
      </div>
    </footer>
  );
}

// ─── AI Chat ──────────────────────────────────────────────────────────────────
function AIChatWidget() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([{ role: "ai", text: "Hi! I'm Dongxiao's sourcing assistant. Ask me about products, MOQ, pricing, or sampling." }]);
  const [loading, setLoading] = useState(false);
  const inputRef = useRef(null);
  const send = async () => {
    if (!input.trim() || loading) return;
    const userMsg = input.trim();
    setMessages(m => [...m, { role: "user", text: userMsg }]);
    setInput("");
    setLoading(true);
    try {
      const res = await fetch('/api/chat', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ model: 'glm-4-flash', messages: [...messages.slice(1).map(m => ({ role: m.role === 'ai' ? 'assistant' : 'user', content: m.text })), { role: 'user', content: userMsg }] }) });
      const data = await res.json();
      setMessages(m => [...m, { role: "ai", text: data.content?.[0]?.text || "Sorry, please try again." }]);
    } catch { setMessages(m => [...m, { role: "ai", text: "Connection issue. Please try again." }]); }
    setLoading(false);
  };
  return (
    <div style={{ position: "fixed", bottom: 32, right: 32, zIndex: 1000 }}>
      {open && (
        <div style={{ width: 340, background: T.white, border: `0.5px solid ${T.border}`, borderRadius: 16, boxShadow: "0 8px 40px rgba(61,43,31,0.16)", marginBottom: 12, overflow: "hidden", display: "flex", flexDirection: "column" }}>
          <div style={{ padding: "14px 18px", borderBottom: `0.5px solid ${T.border}`, display: "flex", alignItems: "center", justifyContent: "space-between", background: T.creamDark }}>
            <div><div style={{ fontSize: 13, fontWeight: 500, color: T.soil }}>Sourcing Assistant</div><div style={{ fontSize: 11, color: T.barkLight }}>Dongxiao Cashmere · Powered by AI</div></div>
            <button onClick={() => setOpen(false)} style={{ background: "none", border: "none", cursor: "pointer", color: T.barkLight, fontSize: 18 }}>×</button>
          </div>
          <div style={{ padding: "14px 16px", maxHeight: 260, overflowY: "auto", display: "flex", flexDirection: "column", gap: 10 }}>
            {messages.map((m, i) => (
              <div key={i} style={{ display: "flex", justifyContent: m.role === "user" ? "flex-end" : "flex-start" }}>
                <div style={{ maxWidth: "82%", fontSize: 12, lineHeight: 1.65, padding: "8px 12px", borderRadius: m.role === "user" ? "12px 12px 4px 12px" : "12px 12px 12px 4px", background: m.role === "user" ? T.bark : T.creamDark, color: m.role === "user" ? T.cream : T.soil, userSelect: "text" }}>{m.text}</div>
              </div>
            ))}
            {loading && <div style={{ alignSelf: "flex-start", padding: "8px 14px", borderRadius: "12px 12px 12px 4px", background: T.creamDark, fontSize: 12, color: T.barkLight }}>Thinking...</div>}
          </div>
          <div style={{ padding: "10px 14px", borderTop: `0.5px solid ${T.border}`, display: "flex", gap: 8 }}>
            <input
              ref={inputRef}
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => { if (e.key === "Enter") { e.preventDefault(); send(); } }}
              placeholder="Ask about MOQ, sampling, colors..."
              disabled={loading}
              style={{ flex: 1, fontSize: 12, padding: "8px 12px", border: `0.5px solid ${T.border}`, borderRadius: 8, outline: "none", background: T.creamDark, color: T.soil, caretColor: T.bark, userSelect: "text" }}
            />
            <button onClick={send} disabled={loading || !input.trim()} style={{ fontSize: 13, fontWeight: 500, padding: "8px 14px", background: T.bark, color: T.cream, border: "none", borderRadius: 8, cursor: loading || !input.trim() ? "default" : "pointer", opacity: loading || !input.trim() ? 0.5 : 1 }}>Send</button>
          </div>
        </div>
      )}
      <button onClick={() => setOpen(o => !o)} className="chat-btn chat-btn-pulse" style={{ width: 54, height: 54, borderRadius: "50%", background: T.bark, border: "none", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 4px 20px rgba(61,43,31,0.28)", color: T.cream, fontSize: 22, position: "relative" }}>
        {open ? "×" : "💬"}
      </button>
    </div>
  );
}

export default function DongxiaoHomepage() {
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(docHeight > 0 ? (scrollTop / docHeight) * 100 : 0);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <div style={{ fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif", background: T.cream, minHeight: "100vh" }}>
      {/* Scroll progress bar */}
      <div className="scroll-progress" style={{ width: `${progress}%` }} />
      <SharedNav />
      <TrustBadge />
      <Hero />
      <CategoryBanner />
      <Pillars />
      <Origin />
      <Process />
      <OEM />
      <Trust />
      <Testimonials />
      <FAQ />
      <CTA />
      <Footer />
      <AIChatWidget />
    </div>
  );
}
