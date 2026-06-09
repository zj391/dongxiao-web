export default function DongxiaoLogo({ size = 36, showText = true, light = false }) {
  const soil = "#3D2B1F"
  const cream = "#FAF7F2"
  const barkFaint = "#C4A98A"
  const sandLight = "#F0E6D3"

  return (
    <div style={{ display: "flex", alignItems: "center", gap: showText ? 10 : 0 }}>
      <img
        src="/logo.png"
        alt="Dongxiao Cashmere"
        style={{
          height: size,
          width: "auto",
          filter: light
            ? "drop-shadow(0 0 10px rgba(255,255,255,0.55)) drop-shadow(0 0 24px rgba(255,255,255,0.2))"
            : "none",
        }}
      />
      {showText && (
        <div>
          <div style={{ fontSize: 15, fontWeight: 600, letterSpacing: "0.10em", color: light ? cream : soil, lineHeight: 1 }}>
            DONGXIAO
          </div>
          <div style={{ fontSize: 9, letterSpacing: "0.18em", color: light ? sandLight : barkFaint, marginTop: 2 }}>
            CASHMERE
          </div>
        </div>
      )}
    </div>
  )
}