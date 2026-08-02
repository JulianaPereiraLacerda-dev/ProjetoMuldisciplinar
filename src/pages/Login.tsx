import { useState } from "react"
import { Eye, EyeOff, Mail, Lock, AlertCircle, ArrowRight, BarChart3, MessageSquare, Calendar } from "lucide-react"
import { C, Button, Alert } from "../components/ui"

interface LoginProps {
  onLogin: () => void
  onForgot: () => void
}

const FEATURES = [
  { Icon: BarChart3, title: "Dashboards Inteligentes", desc: "Acompanhe desempenho, frequência e bem-estar em tempo real." },
  { Icon: Calendar,  title: "Calendário Integrado",    desc: "Provas, trabalhos e eventos organizados em um único lugar." },
  { Icon: MessageSquare, title: "Comunicação Unificada", desc: "Fale com professores, coordenação e turma sem sair do sistema." },
]

export default function Login({ onLogin, onForgot }: LoginProps) {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)
  const [showPass, setShowPass] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      if (email === "teste@sige.com" && password === "1234") {
        onLogin()
      } else {
        setError("Email ou senha inválidos. Verifique suas credenciais e tente novamente.")
      }
    }, 900)
  }

  const inputStyle = (focused: boolean = false): React.CSSProperties => ({
    width: "100%", padding: "10px 12px 10px 38px",
    borderRadius: 9, border: `1.5px solid ${error ? C.danger : focused ? C.primary : C.border}`,
    fontSize: 13, fontFamily: "Poppins", color: C.text, background: "white", outline: "none",
    transition: "border 0.15s",
  })

  return (
    <div style={{ display: "flex", minHeight: "100vh", background: C.bg }}>
      {/* Form panel */}
      <div style={{ flex: "0 0 460px", background: "white", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "40px 56px", borderRight: `1px solid ${C.border}` }}>
        <div style={{ width: "100%" }}>
          {/* Logo */}
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 48 }}>
            <div style={{ width: 40, height: 40, borderRadius: 11, background: "linear-gradient(135deg, #023E8A, #0077B6)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <svg width="22" height="22" viewBox="0 0 44 44" fill="none">
                <rect x="8" y="8" width="12" height="12" rx="3" fill="white" fillOpacity="0.9"/>
                <rect x="24" y="8" width="12" height="12" rx="3" fill="white" fillOpacity="0.6"/>
                <rect x="8" y="24" width="12" height="12" rx="3" fill="white" fillOpacity="0.6"/>
                <rect x="24" y="24" width="12" height="12" rx="3" fill="white" fillOpacity="0.3"/>
              </svg>
            </div>
            <div>
              <div style={{ fontWeight: 800, fontSize: 17, color: C.primary, lineHeight: 1 }}>SIGE</div>
              <div style={{ fontSize: 10, color: C.textMuted, marginTop: 2, letterSpacing: 0.3 }}>Sistema Inteligente de Gestão Escolar</div>
            </div>
          </div>

          <h2 style={{ fontSize: 24, fontWeight: 700, color: C.text, margin: "0 0 4px" }}>Acessar conta</h2>
          <p style={{ color: C.textSec, margin: "0 0 32px", fontSize: 13 }}>
            Informe suas credenciais para continuar.
          </p>

          <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {/* Email */}
            <div>
              <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: C.textSec, marginBottom: 5 }}>
                Endereço de email
              </label>
              <div style={{ position: "relative" }}>
                <Mail size={15} style={{ position: "absolute", left: 11, top: "50%", transform: "translateY(-50%)", color: C.textMuted }} />
                <input
                  type="email" value={email} onChange={e => { setEmail(e.target.value); setError("") }}
                  placeholder="seu@email.com" required
                  style={inputStyle()}
                  onFocus={e => e.target.style.borderColor = C.primary}
                  onBlur={e => e.target.style.borderColor = error ? C.danger : C.border}
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: C.textSec, marginBottom: 5 }}>
                Senha
              </label>
              <div style={{ position: "relative" }}>
                <Lock size={15} style={{ position: "absolute", left: 11, top: "50%", transform: "translateY(-50%)", color: C.textMuted }} />
                <input
                  type={showPass ? "text" : "password"} value={password}
                  onChange={e => { setPassword(e.target.value); setError("") }}
                  placeholder="••••••••" required
                  style={{ ...inputStyle(), paddingRight: 40 }}
                  onFocus={e => e.target.style.borderColor = C.primary}
                  onBlur={e => e.target.style.borderColor = error ? C.danger : C.border}
                />
                <button type="button" onClick={() => setShowPass(!showPass)} style={{ position: "absolute", right: 11, top: "50%", transform: "translateY(-50%)", background: "none", border: "none", cursor: "pointer", color: C.textMuted, display: "flex", padding: 0 }}>
                  {showPass ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
            </div>

            {error && (
              <Alert type="danger" onClose={() => setError("")}>
                <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
                  <AlertCircle size={14} style={{ flexShrink: 0 }} />
                  {error}
                </div>
              </Alert>
            )}

            <button
              type="submit" disabled={loading}
              style={{
                padding: "11px", borderRadius: 9, border: "none", cursor: loading ? "not-allowed" : "pointer",
                background: loading ? C.textMuted : C.primary,
                color: "white", fontSize: 14, fontWeight: 600, fontFamily: "Poppins",
                transition: "all 0.2s", display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
                marginTop: 4,
              }}
              onMouseEnter={e => { if (!loading) (e.currentTarget as HTMLButtonElement).style.background = C.primaryHover }}
              onMouseLeave={e => { if (!loading) (e.currentTarget as HTMLButtonElement).style.background = C.primary }}
            >
              {loading ? (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" style={{ animation: "spin 0.8s linear infinite" }}>
                  <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/>
                </svg>
              ) : (
                <>Entrar no SIGE <ArrowRight size={16} /></>
              )}
            </button>

            <button type="button" onClick={onForgot} style={{ background: "none", border: "none", cursor: "pointer", color: C.primary, fontSize: 13, fontWeight: 500, fontFamily: "Poppins", textAlign: "center", padding: "4px 0" }}>
              Esqueci minha senha
            </button>
          </form>

          {/* Demo credentials */}
          <div style={{ marginTop: 32, padding: "13px 16px", background: C.infoBg, borderRadius: 9, border: `1px solid ${C.infoBorder}` }}>
            <p style={{ margin: "0 0 4px", fontSize: 12, fontWeight: 600, color: C.info }}>Credenciais de demonstração</p>
            <p style={{ margin: 0, fontSize: 12, color: C.textSec }}>
              <span style={{ fontWeight: 500 }}>Email:</span> teste@sige.com &nbsp;·&nbsp; <span style={{ fontWeight: 500 }}>Senha:</span> 1234
            </p>
          </div>
        </div>
      </div>

      {/* Feature panel */}
      <div style={{
        flex: 1, background: "linear-gradient(145deg, #011F4B 0%, #023E8A 55%, #0077B6 100%)",
        display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
        padding: "60px 70px", position: "relative", overflow: "hidden",
      }}>
        <div style={{ position: "absolute", top: -100, right: -100, width: 440, height: 440, borderRadius: "50%", background: "radial-gradient(circle, rgba(199,125,255,0.14) 0%, transparent 70%)" }} />
        <div style={{ position: "absolute", bottom: -60, left: -40, width: 320, height: 320, borderRadius: "50%", background: "radial-gradient(circle, rgba(0,119,182,0.18) 0%, transparent 70%)" }} />

        <div style={{ position: "relative", zIndex: 1, maxWidth: 440, width: "100%" }}>
          <div style={{ marginBottom: 48 }}>
            <h2 style={{ color: "white", fontSize: 30, fontWeight: 700, margin: "0 0 14px", lineHeight: 1.25, letterSpacing: -0.8 }}>
              Educação gerenciada com inteligência.
            </h2>
            <p style={{ color: "rgba(255,255,255,0.65)", fontSize: 14, lineHeight: 1.75, margin: 0 }}>
              O SIGE conecta alunos, professores e coordenadores em uma plataforma unificada para uma experiência escolar mais eficiente.
            </p>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {FEATURES.map(({ Icon, title, desc }) => (
              <div key={title} style={{ display: "flex", gap: 16, alignItems: "flex-start" }}>
                <div style={{ width: 38, height: 38, borderRadius: 10, background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.12)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <Icon size={18} color="rgba(255,255,255,0.8)" />
                </div>
                <div>
                  <div style={{ color: "white", fontSize: 13, fontWeight: 600, marginBottom: 3 }}>{title}</div>
                  <div style={{ color: "rgba(255,255,255,0.55)", fontSize: 12, lineHeight: 1.6 }}>{desc}</div>
                </div>
              </div>
            ))}
          </div>

          <div style={{ marginTop: 52, display: "flex", gap: 24 }}>
            {[["342", "Alunos"], ["24", "Professores"], ["12", "Turmas"]].map(([v, l]) => (
              <div key={l}>
                <div style={{ color: "white", fontSize: 22, fontWeight: 800 }}>{v}</div>
                <div style={{ color: "rgba(255,255,255,0.45)", fontSize: 11, marginTop: 2 }}>{l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
