'use client'
import { useState, useEffect, useRef } from "react"
import SharedNav from './SharedNav'
import REAL_PRODUCTS from './PRODUCTS'

const T = {
  cream: "#FAF7F2", creamDark: "#F0EBE1", creamMid: "#E8E0D3",
  bark: "#6B4F3A", barkLight: "#8B6B52", barkFaint: "#C4A98A",
  soil: "#3D2B1F", sand: "#E8D5BC", white: "#FFFFFF",
  border: "#E2D9CC",
}

const PRODUCTS = REAL_PRODUCTS
  .filter(p => p.images && p.images.length > 0)
  .slice(0, 12)
  .map((p, i) => ({
    name: p.name || 'Product',
    code: p.code || `DX-${i}`,
    image: p.images[0],
    price: p.price || '',
    angle: (i / 11) * Math.PI - Math.PI,
  }))

const SECTION_TABS = ['hero', 'products', 'factory', 'materials', 'certs']

export default function ShowroomPage() {
  const [section, setSection] = useState('hero')
  const [selected, setSelected] = useState(null)
  const [dragOffset, setDragOffset] = useState(0)
  const dragVel = useRef(0)
  const dragging = useRef(false)
  const lastX = useRef(0)

  const handleMouseDown = e => { dragging.current = true; lastX.current = e.clientX }
  const handleMouseMove = e => {
    if (!dragging.current) return
    const dx = e.clientX - lastX.current
    setDragOffset(o => o + dx * 0.003)
    dragVel.current = dx * 0.003
    lastX.current = e.clientX
  }
  const handleMouseUp = () => {
    dragging.current = false
    const decay = () => {
      if (Math.abs(dragVel.current) < 0.0001) { dragVel.current = 0; return }
      setDragOffset(o => o + dragVel.current)
      dragVel.current *= 0.92
      setTimeout(decay, 16)
    }
    decay()
  }

  return (
    <div style={{ fontFamily: 'Inter, system-ui, sans-serif', background: T.cream, minHeight: '100vh' }}>
      <SharedNav />

      {/* ── Top tabs ─────────────────────────── */}
      <div style={{
        position: 'fixed', top: 68, left: '50%', transform: 'translateX(-50%)',
        display: 'flex', gap: 4, zIndex: 50,
        background: 'rgba(61,43,31,0.85)', backdropFilter: 'blur(12px)',
        borderRadius: 99, padding: '5px 8px',
      }}>
        {SECTION_TABS.map(s => (
          <button key={s} onClick={() => setSection(s)} style={{
            padding: '5px 16px', borderRadius: 99, border: 'none', cursor: 'pointer',
            fontSize: 12, fontWeight: 500, letterSpacing: '0.04em',
            background: section === s ? T.cream : 'transparent',
            color: section === s ? T.soil : T.barkFaint,
            transition: 'all 0.2s',
          }}>{s.charAt(0).toUpperCase() + s.slice(1)}</button>
        ))}
      </div>

      {/* ── Hero ─────────────────────────────── */}
      {section === 'hero' && (
        <div style={{ paddingTop: 120, textAlign: 'center', maxWidth: 680, margin: '0 auto' }}>
          <h1 style={{ fontSize: 52, fontFamily: 'Georgia, serif', color: T.soil, marginBottom: 16 }}>
            Explore our world of cashmere.
          </h1>
          <p style={{ fontSize: 18, color: T.barkLight, marginBottom: 40, lineHeight: 1.7 }}>
            Rotate, zoom, and interact with our products, factory, and materials — all in one immersive space.
          </p>
          <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
            <button onClick={() => setSection('products')} className="btn-primary">
              Explore Products →
            </button>
            <a href="/contact" className="btn-secondary">Request Samples</a>
          </div>
        </div>
      )}

      {/* ── Products Gallery ─────────────────── */}
      {section === 'products' && (
        <div style={{ position: 'relative', width: '100%', height: '100vh', overflow: 'hidden', cursor: 'grab', userSelect: 'none' }}
          onMouseDown={e => { e.preventDefault(); dragging.current = true; lastX.current = e.clientX }}
          onMouseMove={e => {
            if (!dragging.current) return
            const dx = e.clientX - lastX.current
            setDragOffset(o => o + dx * 0.003)
            dragVel.current = dx * 0.003
            lastX.current = e.clientX
          }}
          onMouseUp={() => {
            dragging.current = false
            const decay = () => {
              if (Math.abs(dragVel.current) < 0.0001) { dragVel.current = 0; return }
              setDragOffset(o => o + dragVel.current)
              dragVel.current *= 0.92
              setTimeout(decay, 16)
            }
            decay()
          }}
          onMouseLeave={() => { dragging.current = false }}
        >
          {/* Dark wall */}
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, #1a0f0a 0%, #2d1a10 100%)' }} />

          {/* Arch frame */}
          <div style={{
            position: 'absolute', inset: '5% 8%',
            border: '1px solid rgba(212,184,150,0.2)',
            borderRadius: '0 0 50% 50% / 0 0 25% 25%',
            boxShadow: 'inset 0 0 80px rgba(0,0,0,0.4)',
          }} />

          {/* Floor shadow */}
          <div style={{
            position: 'absolute', bottom: '8%', left: '50%', transform: 'translateX(-50%)',
            width: '70%', height: 8,
            background: 'radial-gradient(ellipse, rgba(0,0,0,0.4) 0%, transparent 70%)',
          }} />

          {/* Drag hint */}
          <div style={{
            position: 'absolute', bottom: '3%', left: '50%', transform: 'translateX(-50%)',
            color: 'rgba(212,184,150,0.5)', fontSize: 12, letterSpacing: '0.1em',
            textTransform: 'uppercase', pointerEvents: 'none',
          }}>
            Drag to rotate
          </div>

          {/* Product cards */}
          {PRODUCTS.map((p, i) => {
            const angle = p.angle + dragOffset
            const cx = 50, cy = 57, rx = 38, ry = 26
            const x = cx + Math.cos(angle) * rx
            const y = cy + Math.sin(angle) * ry
            const scale = 0.65 + (Math.sin(angle) + 1) * 0.22
            const opacity = 0.4 + (Math.sin(angle) + 1) * 0.55
            const zIdx = Math.round((Math.sin(angle) + 1) * 50)
            return (
              <div key={p.code} onClick={() => setSelected(p)}
                style={{
                  position: 'absolute',
                  left: `${x}vw`, top: `${y}vh`,
                  transform: `translate(-50%,-50%) scale(${scale})`,
                  opacity, zIndex: zIdx,
                  cursor: 'pointer',
                  transition: dragging.current ? 'none' : 'opacity 0.2s',
                }}
              >
                <div style={{
                  background: '#FFFDF9', borderRadius: 4,
                  border: '3px solid #D4B896', padding: 5,
                  boxShadow: '0 8px 32px rgba(0,0,0,0.6)',
                }}>
                  <div style={{ width: 110, aspectRatio: '3/4', overflow: 'hidden', background: '#FAF7F2' }}>
                    <img src={p.image} alt={p.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  </div>
                  <div style={{ padding: '4px 3px', background: 'rgba(255,253,249,0.95)', textAlign: 'center' }}>
                    <div style={{ fontSize: 8, color: T.soil, lineHeight: 1.2 }}>
                      {p.name.length > 18 ? p.name.slice(0, 18) + '…' : p.name}
                    </div>
                    <div style={{ fontSize: 7, color: T.barkLight }}>{p.price}</div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      )}

      {/* ── Factory ──────────────────────────── */}
      {section === 'factory' && (
        <div style={{ paddingTop: 120, textAlign: 'center', maxWidth: 720, margin: '0 auto' }}>
          <h2 style={{ fontSize: 42, fontFamily: 'Georgia, serif', color: T.soil, marginBottom: 12 }}>
            28,000 sqm · Ordos, Inner Mongolia
          </h2>
          <p style={{ fontSize: 16, color: T.barkLight, lineHeight: 1.8 }}>
            From raw fiber to finished garment — every step monitored in our own facility.
          </p>
        </div>
      )}

      {/* ── Materials ─────────────────────────── */}
      {section === 'materials' && (
        <div style={{ paddingTop: 120, textAlign: 'center', maxWidth: 680, margin: '0 auto' }}>
          <h2 style={{ fontSize: 42, fontFamily: 'Georgia, serif', color: T.soil, marginBottom: 16 }}>
            Grade A fiber. No compromises.
          </h2>
          <p style={{ fontSize: 16, color: T.barkLight, lineHeight: 1.8 }}>
            14–15.5µm diameter. 38mm+ length. Sourced from Alashan White goats.
          </p>
        </div>
      )}

      {/* ── Certifications ────────────────────── */}
      {section === 'certs' && (
        <div style={{ paddingTop: 120, textAlign: 'center', maxWidth: 680, margin: '0 auto' }}>
          <h2 style={{ fontSize: 42, fontFamily: 'Georgia, serif', color: T.soil, marginBottom: 16 }}>
            Verified by the world's most trusted bodies.
          </h2>
          <p style={{ fontSize: 16, color: T.barkLight }}>
            OCS · GOTS · GRS · ISO 9001
          </p>
        </div>
      )}

      {/* ── Product Detail Modal ──────────────── */}
      {selected && (
        <div style={{
          position: 'fixed', inset: 0, zIndex: 100,
          background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(6px)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }} onClick={() => setSelected(null)}>
          <div style={{
            background: T.cream, borderRadius: 20, padding: 32,
            maxWidth: 480, width: '90%', maxHeight: '85vh', overflow: 'auto',
            boxShadow: '0 24px 64px rgba(0,0,0,0.4)',
          }} onClick={e => e.stopPropagation()}>
            <button onClick={() => setSelected(null)} style={{
              position: 'absolute', top: 12, right: 16, background: 'none', border: 'none',
              fontSize: 22, cursor: 'pointer', color: T.barkFaint,
            }}>×</button>
            <img src={selected.image} alt={selected.name}
              style={{ width: '100%', maxHeight: 320, objectFit: 'cover', borderRadius: 12, marginBottom: 16 }} />
            <div style={{ fontSize: 11, color: T.barkFaint, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 6 }}>
              {selected.code}
            </div>
            <h3 style={{ fontSize: 22, fontFamily: 'Georgia, serif', color: T.soil, marginBottom: 12 }}>
              {selected.name}
            </h3>
            <p style={{ fontSize: 18, color: T.bark, marginBottom: 20, fontWeight: 600 }}>
              {selected.price}
            </p>
            <a href="/contact" className="btn-primary" style={{ display: 'inline-block', textDecoration: 'none' }}>
              Inquire Now
            </a>
          </div>
        </div>
      )}

      <style>{`
        .btn-primary { background: #3D2B1F; color: #FAF7F2; padding: 11px 24px; border-radius: 99px; border: none; cursor: pointer; font-size: 14px; font-weight: 500; letter-spacing: 0.04em; transition: opacity 0.2s; }
        .btn-primary:hover { opacity: 0.85; }
        .btn-secondary { background: transparent; color: #3D2B1F; padding: 11px 24px; border-radius: 99px; border: 1px solid #3D2B1F; cursor: pointer; font-size: 14px; font-weight: 500; letter-spacing: 0.04em; transition: all 0.2s; }
        .btn-secondary:hover { background: #3D2B1F; color: #FAF7F2; }
      `}</style>
    </div>
  )
}
