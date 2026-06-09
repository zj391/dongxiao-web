'use client'
import { useState } from 'react'

const T = {
  cream: "#FAF7F2", creamDark: "#F0EBE1", creamMid: "#E8E0D3",
  bark: "#6B4F3A", barkLight: "#8B6B52", barkFaint: "#C4A98A",
  soil: "#3D2B1F", soilMid: "#5C3D2A",
  sand: "#D4B896", sandLight: "#E8D5BC",
  white: "#FFFDF9",
  border: "rgba(107,79,58,0.12)", borderMid: "rgba(107,79,58,0.22)",
}

export default function CartPanel({ items, onClose, onRemove, onUpdate, onClear, onSubmit }) {
  const [form, setForm] = useState({ firstName: '', lastName: '', email: '', company: '', country: '', phone: '', timeline: '', budget: '', requirements: '' })
  const [sending, setSending] = useState(false)
  const [sent, setSent] = useState(false)
  const [error, setError] = useState('')

  if (items.length === 0) {
    return (
      <div style={{
        position: 'fixed', inset: 0, background: 'rgba(61,43,31,0.5)',
        zIndex: 300, display: 'flex', alignItems: 'flex-end', justifyContent: 'flex-end',
      }} onClick={onClose}>
        <div onClick={e => e.stopPropagation()} style={{
          background: T.white, width: 420, maxWidth: '100vw', height: '100vh',
          display: 'flex', flexDirection: 'column',
          boxShadow: '-8px 0 40px rgba(61,43,31,0.15)',
        }}>
          <PanelHeader onClose={onClose} count={0} />
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 12, padding: 40 }}>
            <div style={{ fontSize: 40 }}>📋</div>
            <div style={{ fontSize: 15, color: T.barkLight, textAlign: 'center' }}>Your quote cart is empty</div>
            <div style={{ fontSize: 12, color: T.barkFaint, textAlign: 'center', maxWidth: 240, lineHeight: 1.6 }}>
              Browse our catalog and add products you'd like to inquire about.
            </div>
          </div>
        </div>
      </div>
    )
  }

  const subtotal = items.reduce((sum, i) => sum + (parseInt(i.quantity) || 0), 0)

  const handleSubmit = async () => {
    if (!form.firstName || !form.lastName || !form.email || !form.company) {
      setError('Please fill in your name, email, and company.')
      return
    }
    setError('')
    setSending(true)
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, cart: items }),
      })
      if (res.ok) {
        setSent(true)
        onClear()
      } else {
        setError('Failed to send. Please try again.')
      }
    } catch {
      setError('Network error. Please check your connection.')
    } finally {
      setSending(false)
    }
  }

  return (
    <div style={{
      position: 'fixed', inset: 0, background: 'rgba(61,43,31,0.5)',
      zIndex: 300, display: 'flex', alignItems: 'flex-end', justifyContent: 'flex-end',
    }} onClick={onClose}>
      <div onClick={e => e.stopPropagation()} style={{
        background: T.white, width: 480, maxWidth: '100vw', height: '100vh',
        display: 'flex', flexDirection: 'column',
        boxShadow: '-8px 0 40px rgba(61,43,31,0.15)',
        transition: 'transform 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
      }}>
        <PanelHeader onClose={onClose} count={items.length} onClear={onClear} />

        {sent ? (
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 14, padding: 40 }}>
            <div style={{ fontSize: 52 }}>✓</div>
            <div style={{ fontFamily: 'Georgia, serif', fontSize: 20, color: T.soil }}>Inquiry received</div>
            <p style={{ fontSize: 13, color: T.barkLight, textAlign: 'center', lineHeight: 1.7, maxWidth: 300 }}>
              Our team will review your request and respond within <strong>24 business hours</strong>.
            </p>
            <button onClick={onClose} style={{ marginTop: 8, padding: '10px 28px', background: T.bark, color: T.cream, border: 'none', borderRadius: 10, cursor: 'pointer', fontSize: 13, fontWeight: 500 }}>
              Continue Browsing
            </button>
          </div>
        ) : (
          <>
            {/* Product list */}
            <div style={{ flex: 1, overflow: 'auto', padding: '0 24px' }}>
              <div style={{ fontSize: 10, color: T.barkFaint, letterSpacing: '0.08em', textTransform: 'uppercase', padding: '20px 0 12px', borderBottom: `0.5px solid ${T.border}` }}>
                {items.length} product{items.length !== 1 ? 's' : ''} in quote cart
              </div>
              {items.map(item => (
                <div key={item.id} style={{ padding: '16px 0', borderBottom: `0.5px solid ${T.border}`, display: 'flex', gap: 14 }}>
                  {/* Thumbnail */}
                  <div style={{
                    width: 64, height: 64, borderRadius: 10, flexShrink: 0,
                    background: `linear-gradient(135deg, ${T.creamDark} 0%, ${T.sandLight} 100%)`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: 24,
                  }}>
                    🧶
                  </div>
                  {/* Info */}
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                      <div>
                        <div style={{ fontSize: 10, color: T.barkFaint, letterSpacing: '0.06em', textTransform: 'uppercase' }}>{item.category}</div>
                        <div style={{ fontSize: 13, fontWeight: 500, color: T.soil, fontFamily: 'Georgia, serif', marginTop: 1 }}>{item.name}</div>
                        <div style={{ fontSize: 10, color: T.barkFaint, marginTop: 1 }}>{item.code}</div>
                      </div>
                      <button onClick={() => onRemove(item.id)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: T.barkFaint, fontSize: 18, padding: '2px 4px', lineHeight: 1 }}>×</button>
                    </div>
                    {/* Quantity + notes row */}
                    <div style={{ display: 'flex', gap: 8, marginTop: 10, alignItems: 'center' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                        <span style={{ fontSize: 11, color: T.barkLight }}>Qty:</span>
                        <input
                          type="number" min="1"
                          value={item.quantity}
                          onChange={e => onUpdate(item.id, { quantity: parseInt(e.target.value) || 1 })}
                          style={{ width: 54, padding: '4px 8px', fontSize: 12, border: `0.5px solid ${T.borderMid}`, borderRadius: 6, background: T.cream, color: T.soil, textAlign: 'center', outline: 'none' }}
                        />
                        <span style={{ fontSize: 10, color: T.barkFaint }}>pcs</span>
                      </div>
                      <input
                        type="text" placeholder="Colors / notes…"
                        value={item.notes}
                        onChange={e => onUpdate(item.id, { notes: e.target.value })}
                        style={{ flex: 1, padding: '4px 8px', fontSize: 11, border: `0.5px solid ${T.borderMid}`, borderRadius: 6, background: T.cream, color: T.soil, outline: 'none' }}
                      />
                    </div>
                    <div style={{ fontSize: 10, color: T.barkFaint, marginTop: 5 }}>MOQ {item.moq} · {item.lead}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Contact form */}
            <div style={{ borderTop: `0.5px solid ${T.borderMid}`, padding: '20px 24px', background: T.cream }}>
              <div style={{ fontSize: 10, color: T.barkFaint, letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 12 }}>Your Information</div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginBottom: 8 }}>
                <Input field label="First name" key_="firstName" form={form} setForm={setForm} />
                <Input field label="Last name" key_="lastName" form={form} setForm={setForm} />
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginBottom: 8 }}>
                <Input field label="Work email" key_="email" type="email" form={form} setForm={setForm} />
                <Input field label="Company" key_="company" form={form} setForm={setForm} />
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginBottom: 8 }}>
                <Input field label="Country" key_="country" form={form} setForm={setForm} />
                <Input field label="Phone" key_="phone" type="tel" form={form} setForm={setForm} />
              </div>
              <Input field label="Timeline / Budget (optional)" key_="timeline" form={form} setForm={setForm} />
              <Input field label="Additional requirements (optional)" key_="requirements" form={form} setForm={setForm} />

              {error && <div style={{ fontSize: 12, color: '#c0392b', marginBottom: 8 }}>{error}</div>}

              <button
                onClick={handleSubmit}
                disabled={sending}
                style={{
                  width: '100%', marginTop: 12, padding: '12px',
                  background: sending ? T.barkFaint : T.bark,
                  color: T.cream, border: 'none', borderRadius: 10,
                  fontSize: 13, fontWeight: 500, cursor: sending ? 'not-allowed' : 'pointer',
                  transition: 'background 0.2s',
                }}
              >
                {sending ? 'Sending…' : `Send Quote Request · ${items.length} product${items.length !== 1 ? 's' : ''}`}
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  )
}

function PanelHeader({ onClose, count, onClear }) {
  return (
    <div style={{
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      padding: '16px 20px', borderBottom: `0.5px solid rgba(107,79,58,0.12)`,
      background: '#FAF7F2',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <span style={{ fontSize: 16 }}>📋</span>
        <span style={{ fontSize: 14, fontWeight: 500, color: '#3D2B1F', fontFamily: 'Georgia, serif' }}>Quote Cart</span>
        {count > 0 && (
          <span style={{ background: '#6B4F3A', color: '#FAF7F2', fontSize: 10, fontWeight: 600, padding: '2px 7px', borderRadius: 99 }}>
            {count}
          </span>
        )}
      </div>
      <div style={{ display: 'flex', gap: 8 }}>
        {count > 0 && (
          <button onClick={onClear} style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: 11, color: '#8B6B52', textDecoration: 'underline' }}>
            Clear all
          </button>
        )}
        <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#8B6B52', fontSize: 22, padding: 2, lineHeight: 1 }}>×</button>
      </div>
    </div>
  )
}

function Input({ field, label, key_, type = 'text', form, setForm }) {
  return (
    <div>
      <div style={{ fontSize: 10, color: '#8B6B52', marginBottom: 3 }}>{label}</div>
      <input
        type={type}
        value={form[key_]}
        onChange={e => setForm(f => ({ ...f, [key_]: e.target.value }))}
        style={{
          width: '100%', padding: '6px 10px', fontSize: 12,
          border: '0.5px solid rgba(107,79,58,0.22)', borderRadius: 7,
          background: '#FFFDF9', color: '#3D2B1F', outline: 'none',
          boxSizing: 'border-box',
        }}
      />
    </div>
  )
}