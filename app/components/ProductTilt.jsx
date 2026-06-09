'use client'
import { useState, useRef } from 'react'

const C = {
  cream: "#FAF7F2",
  bark: "#6B4F3A",
  barkLight: "#8B6B52",
  barkFaint: "#C4A98A",
  soil: "#3D2B1F",
  sand: "#E8D5BC",
  white: "#FFFDF9",
  border: "rgba(107,79,58,0.10)",
}

export default function ProductTilt({ image, name, price, category, code, onInquire }) {
  const containerRef = useRef(null)
  const [tilt, setTilt] = useState({ x: 0, y: 0 })

  const handleMouseMove = (e) => {
    if (!containerRef.current) return
    const rect = containerRef.current.getBoundingClientRect()
    const cx = rect.left + rect.width / 2
    const cy = rect.top + rect.height / 2
    const dx = (e.clientX - cx) / (rect.width / 2)
    const dy = (e.clientY - cy) / (rect.height / 2)
    setTilt({ x: -dy * 12, y: dx * 12 })
  }

  const handleMouseLeave = () => setTilt({ x: 0, y: 0 })

  return (
    <div style={{
      background: C.white,
      borderRadius: 16,
      overflow: 'hidden',
      border: `0.5px solid ${C.border}`,
      boxShadow: '0 4px 24px rgba(61,43,31,0.07)',
      display: 'flex',
      flexDirection: 'column',
    }}>
      {/* Image with tilt */}
      <div
        ref={containerRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          aspectRatio: '4/3',
          perspective: '900px',
          cursor: 'crosshair',
          overflow: 'hidden',
          background: C.cream,
        }}
      >
        <div
          style={{
            width: '100%',
            height: '100%',
            transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) scale(1.03)`,
            transformStyle: 'preserve-3d',
            transition: 'transform 0.06s ease-out',
          }}
        >
          {image && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={image}
              alt={name}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          )}
        </div>

        {/* 3D hint */}
        <div style={{
          position: 'absolute',
          bottom: 8,
          right: 8,
          background: 'rgba(255,253,249,0.85)',
          backdropFilter: 'blur(4px)',
          fontSize: 8,
          color: C.barkLight,
          padding: '2px 8px',
          borderRadius: 99,
          letterSpacing: '0.06em',
          pointerEvents: 'none',
        }}>
          3D
        </div>
      </div>

      {/* Info */}
      <div style={{ padding: '12px 14px 14px', display: 'flex', flexDirection: 'column', gap: 3 }}>
        <div style={{
          fontSize: 8,
          color: C.barkFaint,
          letterSpacing: '0.12em',
          textTransform: 'uppercase',
        }}>
          {category || 'Cashmere'}
        </div>
        <div style={{
          fontFamily: 'Georgia, serif',
          fontSize: 11,
          fontWeight: 500,
          color: C.soil,
          lineHeight: 1.3,
          overflow: 'hidden',
          textOverflow: 'ellipsis',
          whiteSpace: 'nowrap',
        }}>
          {name}
        </div>
        <div style={{ fontSize: 9, color: C.barkFaint }}>
          {code}
        </div>
        <div style={{
          fontSize: 11,
          fontFamily: 'Georgia, serif',
          color: C.bark,
          fontWeight: 600,
          marginTop: 2,
        }}>
          {price}
        </div>
        <button
          onClick={onInquire}
          style={{
            marginTop: 8,
            padding: '6px 14px',
            background: C.soil,
            color: C.cream,
            border: 'none',
            borderRadius: 6,
            fontSize: 10,
            cursor: 'pointer',
            letterSpacing: '0.04em',
          }}
        >
          Inquire Now
        </button>
      </div>
    </div>
  )
}
