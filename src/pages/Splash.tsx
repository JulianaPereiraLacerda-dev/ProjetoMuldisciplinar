import { useEffect } from "react"
import { C } from "../components/ui"

interface SplashProps { onDone: () => void }

export default function Splash({ onDone }: SplashProps) {
  useEffect(() => {
    const t = setTimeout(onDone, 2600)
    return () => clearTimeout(t)
  }, [onDone])

  return (
    <div style={{
      width: "100vw", height: "100vh", display: "flex", flexDirection: "column",
      alignItems: "center", justifyContent: "center",
      background: "linear-gradient(160deg, #011F4B 0%, #023E8A 55%, #0077B6 100%)",
      position: "relative", overflow: "hidden",
    }}>
      {/* Geometric background accents */}
      <div style={{ position: "absolute", inset: 0, overflow: "hidden" }}>
        <div style={{ position: "absolute", top: -120, right: -100, width: 500, height: 500, borderRadius: "50%", background: "radial-gradient(circle, rgba(199,125,255,0.12) 0%, transparent 70%)" }} />
        <div style={{ position: "absolute", bottom: -80, left: -60, width: 400, height: 400, borderRadius: "50%", background: "radial-gradient(circle, rgba(0,119,182,0.2) 0%, transparent 70%)" }} />
        {[...Array(5)].map((_, i) => (
          <div key={i} style={{
            position: "absolute", top: "50%", left: "50%",
            width: 180 + i * 110, height: 180 + i * 110,
            borderRadius: "50%", border: "1px solid rgba(255,255,255,0.04)",
            transform: "translate(-50%, -50%)",
          }} />
        ))}
      </div>

      {/* Content */}
      <div style={{ position: "relative", zIndex: 1, textAlign: "center" }} className="fade-in">
        {/* Logo mark */}
        <div style={{
          width: 88, height: 88, borderRadius: 24,
          background: "linear-gradient(135deg, #C77DFF 0%, #9F53FF 100%)",
          display: "flex", alignItems: "center", justifyContent: "center",
          margin: "0 auto 28px",
          boxShadow: "0 20px 60px rgba(199,125,255,0.35), 0 0 0 1px rgba(255,255,255,0.1)",
        }}>
          <svg width="44" height="44" viewBox="0 0 44 44" fill="none">
            <rect x="8" y="8" width="12" height="12" rx="3" fill="white" fillOpacity="0.9"/>
            <rect x="24" y="8" width="12" height="12" rx="3" fill="white" fillOpacity="0.6"/>
            <rect x="8" y="24" width="12" height="12" rx="3" fill="white" fillOpacity="0.6"/>
            <rect x="24" y="24" width="12" height="12" rx="3" fill="white" fillOpacity="0.3"/>
          </svg>
        </div>

        <h1 style={{ color: "white", fontSize: 38, fontWeight: 800, margin: "0 0 8px", letterSpacing: -1.5, lineHeight: 1 }}>SIGE</h1>
        <p style={{ color: "rgba(255,255,255,0.6)", fontSize: 14, margin: "0 0 52px", fontWeight: 400, letterSpacing: 0.3 }}>
          Sistema Inteligente de Gestão Escolar
        </p>

        {/* Loading indicator */}
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 12 }}>
          <div style={{ width: 200, height: 2, background: "rgba(255,255,255,0.1)", borderRadius: 2, overflow: "hidden" }}>
            <div style={{ height: "100%", background: "linear-gradient(90deg, #C77DFF, #FFD6FF)", borderRadius: 2, animation: "loadBar 2.4s ease forwards" }} />
          </div>
          <p style={{ color: "rgba(255,255,255,0.35)", fontSize: 11, margin: 0, letterSpacing: 0.5 }}>Carregando...</p>
        </div>
      </div>

      {/* Bottom branding */}
      <div style={{ position: "absolute", bottom: 28, color: "rgba(255,255,255,0.2)", fontSize: 11 }}>
        Versão 2.4.1 · 2026
      </div>
    </div>
  )
}
