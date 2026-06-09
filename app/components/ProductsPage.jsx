'use client'

import { useState } from "react"
import SharedNav from './SharedNav'
import { useQuoteCart } from './Cart/useQuoteCart'
import CartPanel from './Cart/CartPanel'
import PRODUCTS from './PRODUCTS'

// ─── Design tokens ────────────────────────────────────────────────────────────
const C = {
  cream: "#FAF7F2",
  creamDark: "#F0EBE1",
  creamMid: "#E8E0D3",
  bark: "#6B4F3A",
  barkLight: "#8B6B52",
  barkFaint: "#C4A98A",
  soil: "#3D2B1F",
  soilMid: "#5C3D2A",
  sand: "#D4B896",
  sandLight: "#E8D5BC",
  white: "#FFFDF9",
  border: "rgba(107,79,58,0.12)",
  borderMid: "rgba(107,79,58,0.22)",
}

// ─── Categories ───────────────────────────────────────────────────────────────
const CATEGORIES = ["All", "Sweaters", "Scarves", "Accessories", "Yarn"]

// ─── Tag badge ───────────────────────────────────────────────────────────────
function Tag({ label }) {
  const warm = label === "Bestseller" || label === "Trending"
  return (
    <span className="pill-hover" style={{
      fontSize: 9, fontWeight: 600, letterSpacing: "0.07em",
      textTransform: "uppercase", padding: "3px 8px", borderRadius: 99,
      background: warm ? C.bark : C.creamMid,
      color: warm ? C.cream : C.barkLight,
      display: "inline-block",
    }}>
      {label}
    </span>
  )
}

// ─── Product card ─────────────────────────────────────────────────────────────
function ProductCard({ product, onInquire, onDetail, onAddToCart, isInCart }) {
  const [hovered, setHovered] = useState(false)
  const [addHovered, setAddHovered] = useState(false)
  const [inquireHovered, setInquireHovered] = useState(false)
  const primaryImg = product.images && product.images[0]

  return (
    <div
      onClick={() => onDetail(product)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="card-hover"
      style={{
        background: C.white, border: `0.5px solid ${C.border}`,
        borderRadius: 16, overflow: "hidden",
        transition: "box-shadow 0.2s, transform 0.2s",
        boxShadow: "0 1px 4px rgba(61,43,31,0.04)",
        transform: "none",
        display: "flex", flexDirection: "column",
        cursor: "pointer",
      }}
    >
      {/* Product image */}
      <div style={{
        height: 220, background: `linear-gradient(135deg, ${C.creamDark} 0%, ${C.sandLight} 100%)`,
        position: "relative", overflow: "hidden",
      }}>
        {primaryImg ? (
          <img
            src={primaryImg}
            alt={product.name}
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
            onError={e => { e.target.style.display = 'none' }}
          />
        ) : (
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", height: "100%" }}>
            <div style={{ fontSize: 36 }}>🧶</div>
          </div>
        )}

        <div style={{ position: "absolute", bottom: 12, right: 12, opacity: hovered ? 1 : 0, transition: "opacity 0.2s", background: C.bark, color: C.cream, fontSize: 10, padding: "4px 10px", borderRadius: 8 }}>
          View details →
        </div>
        {product.price && (
          <div style={{ position: "absolute", bottom: 12, left: 12, background: "rgba(61,43,31,0.82)", color: "#FAF7F2", fontSize: 11, fontWeight: 600, padding: "4px 10px", borderRadius: 6, backdropFilter: "blur(4px)" }}>
            {product.price}
          </div>
        )}
      </div>
      {/* Content */}
      <div style={{ padding: "18px 20px 20px", flex: 1, display: "flex", flexDirection: "column" }}>
        <div style={{ fontSize: 10, color: C.barkFaint, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 5 }}>
          {product.category}
        </div>
        <div style={{ fontSize: 15, fontWeight: 500, color: C.soil, marginBottom: 6, fontFamily: "Georgia, serif" }}>
          {product.name}
        </div>
        <p style={{ fontSize: 12, color: C.barkLight, lineHeight: 1.6, marginBottom: 14, flex: 1 }}>
          {product.desc}
        </p>
        {/* Specs */}
        <div style={{
          background: C.cream, borderRadius: 8, padding: "10px 12px",
          display: "grid", gridTemplateColumns: "1fr 1fr", gap: "6px 12px", marginBottom: 14,
        }}>
          {[["MOQ", product.moq], ["Lead time", product.lead_time], ["Material", product.material], ["Color", product.colors === "多种颜色可选" ? "Multiple" : product.colors]].map(([k, v]) => (
            <div key={k}>
              <div style={{ fontSize: 9, color: C.barkFaint, letterSpacing: "0.06em", textTransform: "uppercase" }}>{k}</div>
              <div style={{ fontSize: 11, color: C.soil, fontWeight: 500, marginTop: 1 }}>{v}</div>
            </div>
          ))}
        </div>
        {/* Action buttons */}
        <div style={{ display: "flex", gap: 8 }}>
          <button
            onClick={(e) => { e.stopPropagation(); onAddToCart(product) }}
            onMouseEnter={() => setAddHovered(true)}
            onMouseLeave={() => setAddHovered(false)}
            style={{
              flex: 1, padding: "8px", fontSize: 12, fontWeight: 500,
              background: isInCart ? C.creamDark : (addHovered ? C.bark : C.cream),
              color: isInCart ? C.barkLight : (addHovered ? C.cream : C.bark),
              border: `0.5px solid ${isInCart ? C.border : (addHovered ? C.bark : C.bark)}`,
              borderRadius: 8, cursor: "pointer",
              transition: "all 0.2s",
            }}
          >
            {isInCart ? "✓ In Cart" : "+ Add to Quote"}
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); onInquire(product) }}
            onMouseEnter={() => setInquireHovered(true)}
            onMouseLeave={() => setInquireHovered(false)}
            style={{
              flex: 1, padding: "8px", fontSize: 12, fontWeight: 500,
              background: inquireHovered ? C.bark : "transparent",
              color: inquireHovered ? C.cream : C.bark,
              border: `0.5px solid ${C.bark}`, borderRadius: 8, cursor: "pointer",
              transition: "background 0.2s, color 0.2s",
            }}
          >
            Request Sample / Quote
          </button>
        </div>
      </div>
    </div>
  )
}

// ─── Product detail modal ────────────────────────────────────────────────────
function ProductDetailModal({ product, onClose, onInquire, onAddToCart, isInCart }) {
  if (!product) return null
  const [activeImg, setActiveImg] = useState(0)
  const imgs = product.images || []

  return (
    <div
      onClick={onClose}
      style={{
        position: "fixed", inset: 0, background: "rgba(61,43,31,0.55)",
        display: "flex", alignItems: "center", justifyContent: "center",
        zIndex: 2000, backdropFilter: "blur(6px)", padding: "20px",
      }}
    >
      <div onClick={e => e.stopPropagation()} style={{
        background: C.white, borderRadius: 20,
        width: 820, maxWidth: "95vw", maxHeight: "90vh",
        overflow: "hidden", display: "flex", flexDirection: "column",
        boxShadow: "0 24px 80px rgba(61,43,31,0.22)",
      }}>
        {/* Header bar */}
        <div style={{
          padding: "16px 24px", borderBottom: `0.5px solid ${C.border}`,
          display: "flex", alignItems: "center", justifyContent: "space-between",
          background: C.cream,
        }}>
          <div>
            <div style={{ fontSize: 10, color: C.barkFaint, letterSpacing: "0.08em", textTransform: "uppercase" }}>{product.category} · {product.code}</div>
            <div style={{ fontFamily: "Georgia, serif", fontSize: 18, color: C.soil, marginTop: 2 }}>{product.name}</div>
          </div>
          <button onClick={onClose} style={{ background: "none", border: "none", cursor: "pointer", color: C.barkLight, fontSize: 22, padding: 4 }}>×</button>
        </div>

        {/* Body: image left, specs right */}
        <div style={{ display: "flex", flex: 1, overflow: "hidden" }}>
          {/* Image gallery */}
          <div style={{ width: 380, flexShrink: 0, background: C.creamDark, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: 28, position: "relative" }}>
            {/* Main image */}
            <div style={{
              width: 280, height: 280, borderRadius: 16, overflow: "hidden",
              background: `linear-gradient(135deg, ${C.creamMid} 0%, ${C.sandLight} 100%)`,
              display: "flex", alignItems: "center", justifyContent: "center",
              boxShadow: "0 8px 32px rgba(61,43,31,0.12)",
            }}>
              {imgs.length > 0 ? (
                <img src={imgs[activeImg]} alt={product.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              ) : (
                <span style={{ fontSize: 64 }}>🧶</span>
              )}
            </div>
            {/* Thumbnail strip */}
            {imgs.length > 1 && (
              <div style={{ display: "flex", gap: 8, marginTop: 16 }}>
                {imgs.map((src, i) => (
                  <button key={i} onClick={() => setActiveImg(i)} style={{
                    width: 48, height: 48, borderRadius: 8, overflow: "hidden",
                    border: `2px solid ${activeImg === i ? C.bark : "transparent"}`,
                    cursor: "pointer", padding: 0,
                  }}>
                    <img src={src} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                  </button>
                ))}
              </div>
            )}
            {/* Tags */}
            <div style={{ display: "flex", gap: 6, marginTop: 16, flexWrap: "wrap", justifyContent: "center" }}>
              {product.tags.map(t => <Tag key={t} label={t} />)}
            </div>
          </div>

          {/* Specs panel */}
          <div style={{ flex: 1, overflow: "auto", padding: "28px 32px" }}>
            {/* Description */}
            <p style={{ fontSize: 13, color: C.barkLight, lineHeight: 1.75, marginBottom: 24 }}>{product.desc}</p>

            {/* Specs grid — category-specific */}
            <div style={{ background: C.cream, borderRadius: 12, padding: "18px 20px", marginBottom: 20 }}>
              <div style={{ fontSize: 10, color: C.barkFaint, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 14 }}>Specifications</div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px 24px" }}>
                {(product.category === "Accessories" && (product.name.includes("Hat") || product.name.includes("hat") || product.name.includes("Cap")) ? [
                  ["FOB Price", product.price],
                  ["MOQ", product.moq],
                  ["Target Users", product.target_users],
                  ["Material", product.material],
                  ["Color", product.colors],
                  ["Brim", product.brim || "—"],
                  ["Crown", product.crown || "—"],
                  ["Sample Time", product.sample_time],
                  ["Lead Time", product.lead_time],
                  ["Packing", "Individual polybag / custom box"],
                ] : [
                  ["FOB Price", product.price],
                  ["MOQ", product.moq],
                  ["Target Users", product.target_users],
                  ["Material", product.material],
                  ["Color", product.colors],
                  ["Sample Time", product.sample_time],
                  ["Lead Time", product.lead_time],
                  ["Packing", "Individual polybag / custom box"],
                ]).filter(([, v]) => v).map(([k, v]) => (
                  <div key={k}>
                    <div style={{ fontSize: 9, color: C.barkFaint, letterSpacing: "0.06em", textTransform: "uppercase", marginBottom: 2 }}>{k}</div>
                    <div style={{ fontSize: 12, color: C.soil, fontWeight: 500 }}>{v}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Color palette preview */}
            <div style={{ marginBottom: 20 }}>
              <div style={{ fontSize: 10, color: C.barkFaint, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 10 }}>Sample Colors</div>
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                {(product.colorPalette || ["#E8D5BC","#C4A98A","#8B6B52","#D4B896","#6B4F3A","#3D2B1F","#F0EBE1","#A08060"]).map((hex, i) => (
                  <div key={i} style={{ width: 32, height: 32, borderRadius: 8, background: hex, border: `1px solid ${C.borderMid}`, cursor: "default" }} title={hex} />
                ))}
                {product.colors && product.colors !== "多种颜色可选" && (
                  <div style={{ width: 32, height: 32, borderRadius: 8, background: C.creamMid, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10, color: C.barkLight }}>+{product.colors}</div>
                )}
              </div>
            </div>

            {/* Certifications */}
            <div style={{ display: "flex", gap: 10, marginBottom: 24, flexWrap: "wrap" }}>
              {["GRS Certified", "Oeko-Tex", "ISO 9001"].map(cert => (
                <span key={cert} style={{ fontSize: 10, padding: "4px 10px", borderRadius: 99, border: `0.5px solid ${C.borderMid}`, color: C.barkLight, letterSpacing: "0.04em" }}>✓ {cert}</span>
              ))}
            </div>

            {/* Actions */}
            <div style={{ display: "flex", gap: 10 }}>
              <button
                onClick={() => { onClose(); onInquire(product) }}
                style={{ flex: 1, padding: "11px", fontSize: 13, fontWeight: 500, background: C.bark, color: C.cream, border: "none", borderRadius: 10, cursor: "pointer" }}
              >
                Request Sample / Quote
              </button>
              <button
                onClick={() => { onClose(); onAddToCart(product) }}
                style={{ padding: "11px 16px", fontSize: 13, fontWeight: 500, background: isInCart ? C.creamDark : C.cream, color: isInCart ? C.barkLight : C.bark, border: `0.5px solid ${isInCart ? C.border : C.bark}`, borderRadius: 10, cursor: "pointer", transition: "all 0.2s" }}
              >
                {isInCart ? "✓ In Cart" : "+ Add to Quote"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

// ─── Inquiry modal ─────────────────────────────────────────────────────────────
function InquiryModal({ product, onClose }) {
  const [form, setForm] = useState({ name: "", email: "", company: "", qty: "", notes: "" })
  const [sent, setSent] = useState(false)
  if (!product) return null
  const handleSubmit = () => {
    // TODO: connect to email API
    setSent(true)
  }
  return (
    <div style={{
      position: "fixed", inset: 0, background: "rgba(61,43,31,0.45)",
      display: "flex", alignItems: "center", justifyContent: "center", zIndex: 2000,
      backdropFilter: "blur(4px)",
    }} onClick={onClose}>
      <div onClick={e => e.stopPropagation()} style={{
        background: C.white, borderRadius: 20, padding: "32px 36px",
        width: 460, maxWidth: "92vw", boxShadow: "0 20px 60px rgba(61,43,31,0.18)",
      }}>
        {sent ? (
          <div style={{ textAlign: "center", padding: "20px 0" }}>
            <div style={{ fontSize: 36, marginBottom: 12 }}>✓</div>
            <div style={{ fontFamily: "Georgia, serif", fontSize: 18, color: C.soil, marginBottom: 8 }}>Inquiry received</div>
            <p style={{ fontSize: 13, color: C.barkLight, lineHeight: 1.6 }}>
              Our team will get back to you within 24 hours with pricing and availability for <strong>{product.name}</strong>.
            </p>
            <button onClick={onClose} style={{ marginTop: 20, padding: "9px 24px", background: C.bark, color: C.cream, border: "none", borderRadius: 8, cursor: "pointer", fontSize: 13 }}>
              Close
            </button>
          </div>
        ) : (
          <>
            <div style={{ marginBottom: 20 }}>
              <div style={{ fontSize: 10, color: C.barkFaint, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 4 }}>
                Inquiry for
              </div>
              <div style={{ fontFamily: "Georgia, serif", fontSize: 18, color: C.soil }}>{product.name}</div>
              <div style={{ fontSize: 11, color: C.barkLight, marginTop: 2 }}>{product.code} · MOQ {product.moq}</div>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {[["Your name", "name", "text"], ["Work email", "email", "email"], ["Company", "company", "text"], ["Estimated quantity", "qty", "text"]].map(([label, key, type]) => (
                <div key={key}>
                  <div style={{ fontSize: 11, color: C.barkLight, marginBottom: 4 }}>{label}</div>
                  <input
                    type={type} value={form[key]}
                    onChange={e => setForm(f => ({ ...f, [key]: e.target.value }))}
                    className="input-glow"
                    style={{ width: "100%", padding: "8px 12px", fontSize: 13, border: `0.5px solid ${C.borderMid}`, borderRadius: 8, background: C.cream, color: C.soil, outline: "none", transition: "border-color 0.2s ease" }}
                  />
                </div>
              ))}
              <div>
                <div style={{ fontSize: 11, color: C.barkLight, marginBottom: 4 }}>Additional notes</div>
                <textarea
                  value={form.notes} onChange={e => setForm(f => ({ ...f, notes: e.target.value }))}
                  rows={3} placeholder="Colors, customization requirements, timeline…"
                  className="input-glow"
                  style={{ width: "100%", padding: "8px 12px", fontSize: 13, border: `0.5px solid ${C.borderMid}`, borderRadius: 8, background: C.cream, color: C.soil, outline: "none", resize: "none", transition: "border-color 0.2s ease" }}
                />
              </div>
            </div>
            <div style={{ display: "flex", gap: 10, marginTop: 18 }}>
              <button onClick={onClose} style={{ flex: 1, padding: "9px", fontSize: 13, background: "transparent", color: C.barkLight, border: `0.5px solid ${C.borderMid}`, borderRadius: 8, cursor: "pointer" }}>
                Cancel
              </button>
              <button onClick={handleSubmit} style={{ flex: 2, padding: "9px", fontSize: 13, fontWeight: 500, background: C.bark, color: C.cream, border: "none", borderRadius: 8, cursor: "pointer" }}>
                Send Inquiry
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  )
}

// ─── Main page ────────────────────────────────────────────────────────────────
const ITEMS_PER_PAGE = 20

export default function ProductsPage() {
  const [activeCategory, setActiveCategory] = useState("All")
  const [currentPage, setCurrentPage] = useState(1)
  const [inquiryProduct, setInquiryProduct] = useState(null)
  const [detailProduct, setDetailProduct] = useState(null)
  const [searchQuery, setSearchQuery] = useState('')
  const { items, count, panelOpen, setPanelOpen, addItem, removeItem, updateItem, clearCart, isInCart } = useQuoteCart()

  // Chinese to English keyword mapping for search
  const cnMap = {
    '围巾': 'scarf', '披肩': 'shawl', '披巾': 'stole',
    '毛衣': 'sweater', '针织衫': 'knitwear', '羊绒衫': 'cashmere',
    '帽子': 'hat', '帽': 'cap', '手套': 'glove',
    '纱线': 'yarn', '线': 'thread',
    '配件': 'accessory', '配饰': 'accessory',
    '男': 'men', '女': 'women',
    '羊绒': 'cashmere', '羊毛': 'wool',
    '保暖': 'warm', '冬季': 'winter',
  }

  const normalizeSearch = (q) => {
    let expanded = q.toLowerCase()
    for (const [cn, en] of Object.entries(cnMap)) {
      if (expanded.includes(cn)) expanded = expanded.replace(cn, en)
    }
    return expanded
  }

  const filtered = (() => {
    let list = activeCategory === "All" ? PRODUCTS : PRODUCTS.filter(p => p.category === activeCategory)
    if (searchQuery.trim()) {
      const q = normalizeSearch(searchQuery)
      list = list.filter(p =>
        p.name?.toLowerCase().includes(q) ||
        p.category?.toLowerCase().includes(q) ||
        p.colors?.toLowerCase().includes(q) ||
        p.material?.toLowerCase().includes(q) ||
        p.desc?.toLowerCase().includes(q) ||
        p.target_users?.toLowerCase().includes(q)
      )
    }
    return list
  })()

  // Reset to page 1 when category changes
  const handleCategoryChange = (cat) => {
    setActiveCategory(cat)
    setCurrentPage(1)
  }

  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE)
  const startIdx = (currentPage - 1) * ITEMS_PER_PAGE
  const pageItems = filtered.slice(startIdx, startIdx + ITEMS_PER_PAGE)

  // Build page numbers (show max 7)
  const pageNumbers = []
  if (totalPages <= 7) {
    for (let i = 1; i <= totalPages; i++) pageNumbers.push(i)
  } else {
    pageNumbers.push(1)
    if (currentPage > 3) pageNumbers.push('...')
    for (let i = Math.max(2, currentPage - 1); i <= Math.min(totalPages - 1, currentPage + 1); i++) {
      pageNumbers.push(i)
    }
    if (currentPage < totalPages - 2) pageNumbers.push('...')
    pageNumbers.push(totalPages)
  }

  return (
    <div style={{ minHeight: "100vh", background: C.cream, fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" }}>

      {/* Nav */}
      <SharedNav activeLabel="Products" cartCount={count} onCartClick={() => setPanelOpen(true)} />

      {/* Hero banner */}
      <div style={{
        background: `linear-gradient(135deg, ${C.soilMid} 0%, ${C.bark} 60%, ${C.barkFaint} 100%)`,
        padding: "52px 64px 44px",
      }}>
        <div style={{ fontSize: 10, color: C.sandLight, letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 12, display: "flex", alignItems: "center", gap: 8 }}>
          <span style={{ display: "inline-block", width: 24, height: 1, background: C.sandLight, opacity: 0.5 }} />
          Inner Mongolia · Grade A Cashmere
        </div>
        <h1 style={{ fontFamily: "Georgia, 'Times New Roman', serif", fontSize: 34, fontWeight: 400, color: C.cream, marginBottom: 10, lineHeight: 1.2 }}>
          Product Catalog
        </h1>
        <p style={{ fontSize: 13, color: C.sandLight, maxWidth: 480, lineHeight: 1.7, opacity: 0.85 }}>
          All styles are available for OEM/ODM customization. MOQ from 50 pieces per style/color. Sampling in 7–10 business days.
        </p>
        {/* Stats */}
        <div style={{ display: "flex", gap: 36, marginTop: 28, paddingTop: 24, borderTop: `0.5px solid rgba(255,255,255,0.15)` }}>
          {[["190+", "Styles"], ["300+", "Colors"], ["50pcs", "Min. order"], ["7 days", "Sample lead"]].map(([n, l]) => (
            <div key={n}>
              <div style={{ fontSize: 18, fontWeight: 500, color: C.cream }}>{n}</div>
              <div style={{ fontSize: 10, color: C.sandLight, opacity: 0.7, marginTop: 2, letterSpacing: "0.04em" }}>{l}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Category filter + Search */}
      <div style={{ padding: "20px 64px", background: C.white, borderBottom: `0.5px solid ${C.border}`, display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}>
        <span style={{ fontSize: 11, color: C.barkFaint, marginRight: 4, letterSpacing: "0.06em", textTransform: "uppercase" }}>Filter:</span>
        {CATEGORIES.map(cat => (
          <button key={cat} onClick={() => { handleCategoryChange(cat); setSearchQuery('') }} style={{
            fontSize: 12, padding: "6px 16px", borderRadius: 99,
            background: activeCategory === cat ? C.bark : "transparent",
            color: activeCategory === cat ? C.cream : C.barkLight,
            border: `0.5px solid ${activeCategory === cat ? C.bark : C.borderMid}`,
            cursor: "pointer", transition: "all 0.15s",
          }}>
            {cat}
            {cat !== "All" && <span style={{ marginLeft: 5, fontSize: 10, opacity: 0.7 }}>
              ({PRODUCTS.filter(p => p.category === cat).length})
            </span>}
          </button>
        ))}
        <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 8 }}>
          <input
            type="text"
            placeholder="Search keywords..."
            value={searchQuery}
            onChange={e => { setSearchQuery(e.target.value); setCurrentPage(1) }}
            style={{
              fontSize: 12, padding: "6px 14px", borderRadius: 99,
              border: `0.5px solid ${C.borderMid}`, background: C.cream,
              color: C.soil, outline: "none", width: 180,
            }}
          />
          {searchQuery && (
            <button onClick={() => setSearchQuery('')} style={{ fontSize: 12, color: C.barkFaint, cursor: "pointer", background: "none", border: "none", padding: "4px 8px" }}>
              ✕ Clear
            </button>
          )}
        </div>
        <span style={{ fontSize: 11, color: C.barkFaint }}>
          {filtered.length} styles
        </span>
      </div>

      {/* Product grid */}
      <div style={{ padding: "40px 64px", display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 24 }}>
        {pageItems.map(product => (
          <ProductCard
            key={product.id}
            product={product}
            onInquire={setInquiryProduct}
            onDetail={setDetailProduct}
            onAddToCart={addItem}
            isInCart={isInCart(product.id)}
          />
        ))}
      </div>

      {/* Footer note + Pagination */}
      <div style={{ textAlign: "center", padding: "20px 64px 40px", color: C.barkFaint, fontSize: 12 }}>
        {filtered.length === 0 ? "No products in this category yet." : `Showing ${startIdx + 1}–${Math.min(startIdx + ITEMS_PER_PAGE, filtered.length)} of ${filtered.length} styles`}
        {totalPages > 1 && (
          <div style={{ display: "flex", justifyContent: "center", gap: 6, marginTop: 16 }}>
            <button
              onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              style={{
                padding: "6px 14px", fontSize: 13, borderRadius: 8,
                background: currentPage === 1 ? C.creamMid : C.white,
                color: currentPage === 1 ? C.barkFaint : C.bark,
                border: `0.5px solid ${C.borderMid}`,
                cursor: currentPage === 1 ? "not-allowed" : "pointer",
              }}
            >
              ← Prev
            </button>
            {pageNumbers.map((num, i) =>
              num === '...' ? (
                <span key={`ellipsis-${i}`} style={{ padding: "6px 8px", color: C.barkFaint }}>…</span>
              ) : (
                <button
                  key={num}
                  onClick={() => setCurrentPage(num)}
                  style={{
                    padding: "6px 14px", fontSize: 13, borderRadius: 8,
                    background: currentPage === num ? C.bark : C.white,
                    color: currentPage === num ? C.cream : C.bark,
                    border: `0.5px solid ${currentPage === num ? C.bark : C.borderMid}`,
                    cursor: "pointer",
                    fontWeight: currentPage === num ? 600 : 400,
                  }}
                >
                  {num}
                </button>
              )
            )}
            <button
              onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
              style={{
                padding: "6px 14px", fontSize: 13, borderRadius: 8,
                background: currentPage === totalPages ? C.creamMid : C.white,
                color: currentPage === totalPages ? C.barkFaint : C.bark,
                border: `0.5px solid ${C.borderMid}`,
                cursor: currentPage === totalPages ? "not-allowed" : "pointer",
              }}
            >
              Next →
            </button>
            <div style={{ display: "flex", alignItems: "center", gap: 6, marginLeft: 8 }}>
              <input
                type="number"
                min={1}
                max={totalPages}
                placeholder="页码"
                onKeyDown={e => {
                  if (e.key === 'Enter') {
                    const val = parseInt(e.target.value)
                    if (!isNaN(val) && val >= 1 && val <= totalPages) {
                      setCurrentPage(val)
                      e.target.value = ''
                    }
                  }
                }}
                style={{
                  width: 48, padding: "5px 8px", fontSize: 12,
                  borderRadius: 8, border: `0.5px solid ${C.borderMid}`,
                  textAlign: "center", outline: "none", color: C.bark,
                  background: C.white,
                }}
              />
            </div>
          </div>
        )}
      </div>

      {/* Modals */}
      {detailProduct && (
        <ProductDetailModal
          product={detailProduct}
          onClose={() => setDetailProduct(null)}
          onInquire={p => { setDetailProduct(null); setInquiryProduct(p) }}
          onAddToCart={addItem}
          isInCart={isInCart(detailProduct.id)}
        />
      )}
      {inquiryProduct && (
        <InquiryModal
          product={inquiryProduct}
          onClose={() => setInquiryProduct(null)}
        />
      )}
      {panelOpen && (
        <CartPanel
          items={items}
          onClose={() => setPanelOpen(false)}
          onRemove={removeItem}
          onUpdate={updateItem}
          onClear={clearCart}
        />
      )}
    </div>
  )
}