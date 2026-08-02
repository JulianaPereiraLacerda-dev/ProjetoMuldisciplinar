import { useState } from "react"
import { ArrowLeft, Mail, CheckCircle } from "lucide-react"
import { C, Button, Alert } from "../components/ui"

interface ForgotPasswordProps { onBack: () => void }

export default function ForgotPassword({ onBack }: ForgotPasswordProps) {
  const [email, setEmail] = useState("")
  const [sent, setSent] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setTimeout(() => { setLoading(false); setSent(true) }, 1000)
  }

  return (
    <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", background: C.bg }}>
      <div style={{ background: "white", borderRadius: 16, padding: "40px 44px", width: "100%", maxWidth: 440, boxShadow: "0 4px 40px rgba(2,62,138,0.07)", border: `1px solid ${C.border}` }}>
        <button onClick={onBack} style={{ display: "flex", alignItems: "center", gap: 7, background: "none", border: "none", cursor: "pointer", color: C.textSec, fontSize: 13, fontWeight: 500, fontFamily: "Poppins", padding: 0, marginBottom: 32, transition: "color 0.15s" }}
          onMouseEnter={e => (e.currentTarget as HTMLButtonElement).style.color = C.text}
          onMouseLeave={e => (e.currentTarget as HTMLButtonElement).style.color = C.textSec}
        >
          <ArrowLeft size={16} /> Voltar ao login
        </button>

        <div style={{ width: 48, height: 48, borderRadius: 12, background: C.infoBg, border: `1px solid ${C.infoBorder}`, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 20, color: C.primary }}>
          <Mail size={22} />
        </div>

        <h2 style={{ fontSize: 22, fontWeight: 700, color: C.text, margin: "0 0 6px" }}>Recuperar senha</h2>
        <p style={{ color: C.textSec, margin: "0 0 30px", fontSize: 13, lineHeight: 1.6 }}>
          Informe seu email cadastrado. Enviaremos um link para redefinição de senha.
        </p>

        {!sent ? (
          <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <div>
              <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: C.textSec, marginBottom: 5 }}>Email cadastrado</label>
              <div style={{ position: "relative" }}>
                <Mail size={15} style={{ position: "absolute", left: 11, top: "50%", transform: "translateY(-50%)", color: C.textMuted }} />
                <input
                  type="email" value={email} onChange={e => setEmail(e.target.value)}
                  placeholder="seu@email.com" required
                  style={{ width: "100%", padding: "10px 12px 10px 36px", borderRadius: 9, border: `1.5px solid ${C.border}`, fontSize: 13, fontFamily: "Poppins", outline: "none" }}
                  onFocus={e => e.target.style.borderColor = C.primary}
                  onBlur={e => e.target.style.borderColor = C.border}
                />
              </div>
            </div>
            <button type="submit" disabled={loading} style={{ padding: "11px", borderRadius: 9, border: "none", cursor: loading ? "not-allowed" : "pointer", background: loading ? C.textMuted : C.primary, color: "white", fontSize: 13, fontWeight: 600, fontFamily: "Poppins" }}>
              {loading ? "Enviando..." : "Enviar link de recuperação"}
            </button>
          </form>
        ) : (
          <div style={{ background: C.successBg, border: `1px solid ${C.successBorder}`, borderRadius: 12, padding: "24px 20px", textAlign: "center" }}>
            <CheckCircle size={40} color={C.success} style={{ marginBottom: 12 }} />
            <p style={{ fontWeight: 700, color: C.success, margin: "0 0 6px", fontSize: 15 }}>Email enviado com sucesso!</p>
            <p style={{ color: "#15803D", fontSize: 13, margin: "0 0 20px", lineHeight: 1.6 }}>
              Verifique sua caixa de entrada em <strong>{email}</strong> e siga as instruções.
            </p>
            <button onClick={onBack} style={{ padding: "9px 24px", borderRadius: 8, border: "none", cursor: "pointer", background: C.primary, color: "white", fontSize: 13, fontWeight: 600, fontFamily: "Poppins" }}>
              Voltar ao login
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
