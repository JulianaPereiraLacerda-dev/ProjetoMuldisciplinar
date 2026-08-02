import { useState } from "react"
import { Bell, Palette, Shield, Accessibility, Info, ChevronRight } from "lucide-react"
import { C, Card, Button, Toggle, PageLayout, SectionHeader, Alert, Tabs } from "../components/ui"

const SECTIONS = [
  { id: "notifications", label: "Notificações", Icon: Bell },
  { id: "appearance",    label: "Aparência",    Icon: Palette },
  { id: "privacy",       label: "Privacidade",  Icon: Shield },
  { id: "about",         label: "Sobre o SIGE", Icon: Info },
]

export default function Settings() {
  const [section, setSection] = useState("notifications")
  const [notifs, setNotifs] = useState({ provas: true, trabalhos: true, avisos: true, checkin: true, email: false, sms: false })
  const [theme, setTheme] = useState("light")
  const [lang, setLang] = useState("pt-BR")
  const [privacy, setPrivacy] = useState({ shareCheckin: true, showProfile: true, teacherHistory: true, suggestions: false })
  const [saveAlert, setSaveAlert] = useState(false)

  const handleSave = () => { setSaveAlert(true); setTimeout(() => setSaveAlert(false), 2500) }

  const tn = (k: keyof typeof notifs) => setNotifs(p => ({ ...p, [k]: !p[k] }))
  const tp = (k: keyof typeof privacy) => setPrivacy(p => ({ ...p, [k]: !p[k] }))

  return (
    <PageLayout>
      <SectionHeader title="Configurações" subtitle="Personalize o SIGE conforme suas preferências" />

      <div style={{ display: "grid", gridTemplateColumns: "200px 1fr", gap: 18 }}>
        {/* Sections nav */}
        <div>
          <Card padding={10}>
            {SECTIONS.map(s => {
              const isActive = section === s.id
              return (
                <button
                  key={s.id}
                  onClick={() => setSection(s.id)}
                  style={{
                    width: "100%", display: "flex", alignItems: "center", gap: 10,
                    padding: "10px 12px", borderRadius: 9, border: "none", cursor: "pointer",
                    background: isActive ? C.infoBg : "transparent",
                    color: isActive ? C.primary : C.textSec,
                    fontWeight: isActive ? 600 : 400, fontSize: 13, fontFamily: "Poppins",
                    textAlign: "left", marginBottom: 2, transition: "all 0.15s",
                  }}
                  onMouseEnter={e => { if (!isActive) (e.currentTarget as HTMLButtonElement).style.background = C.surfaceAlt }}
                  onMouseLeave={e => { if (!isActive) (e.currentTarget as HTMLButtonElement).style.background = "transparent" }}
                >
                  <s.Icon size={15} />
                  <span style={{ flex: 1 }}>{s.label}</span>
                  {isActive && <ChevronRight size={13} />}
                </button>
              )
            })}
          </Card>
        </div>

        {/* Content */}
        <Card>
          {saveAlert && <Alert type="success" onClose={() => setSaveAlert(false)}>Configurações salvas com sucesso!</Alert>}

          {section === "notifications" && (
            <div>
              <h2 style={{ margin: "0 0 18px", fontSize: 16, fontWeight: 700, color: C.text }}>Notificações</h2>
              <div style={{ marginBottom: 20 }}>
                <p style={{ margin: "0 0 12px", fontSize: 12, fontWeight: 600, color: C.textMuted, textTransform: "uppercase", letterSpacing: 0.5 }}>Tipos de notificação</p>
                <Toggle value={notifs.provas}    onChange={() => tn("provas")}    label="Provas e avaliações"    description="Lembretes de provas próximas" />
                <Toggle value={notifs.trabalhos} onChange={() => tn("trabalhos")} label="Trabalhos e atividades" description="Alertas de prazo de entrega" />
                <Toggle value={notifs.avisos}    onChange={() => tn("avisos")}    label="Avisos da escola"        description="Comunicados da coordenação" />
                <Toggle value={notifs.checkin}   onChange={() => tn("checkin")}   label="Check-in emocional"     description="Lembrete diário de bem-estar" />
              </div>
              <div>
                <p style={{ margin: "0 0 12px", fontSize: 12, fontWeight: 600, color: C.textMuted, textTransform: "uppercase", letterSpacing: 0.5 }}>Canais de entrega</p>
                <Toggle value={notifs.email} onChange={() => tn("email")} label="Notificações por email" description="Receba alertas no seu email" />
                <Toggle value={notifs.sms}   onChange={() => tn("sms")}   label="Notificações por SMS"   description="Mensagens de texto no celular" />
              </div>
            </div>
          )}

          {section === "appearance" && (
            <div>
              <h2 style={{ margin: "0 0 18px", fontSize: 16, fontWeight: 700, color: C.text }}>Aparência</h2>
              <div style={{ marginBottom: 24 }}>
                <p style={{ margin: "0 0 12px", fontSize: 12, fontWeight: 600, color: C.textMuted, textTransform: "uppercase", letterSpacing: 0.5 }}>Tema</p>
                <div style={{ display: "flex", gap: 12 }}>
                  {[
                    { id: "light", label: "Claro", desc: "Interface clara e limpa" },
                    { id: "dark",  label: "Escuro", desc: "Reduz o brilho da tela" },
                    { id: "auto",  label: "Automático", desc: "Segue o sistema operacional" },
                  ].map(t => (
                    <button
                      key={t.id}
                      onClick={() => setTheme(t.id)}
                      style={{
                        flex: 1, padding: "16px 12px", borderRadius: 12, cursor: "pointer", fontFamily: "Poppins",
                        border: `2px solid ${theme === t.id ? C.primary : C.border}`,
                        background: theme === t.id ? C.infoBg : "white", textAlign: "left",
                        transition: "all 0.15s",
                      }}
                    >
                      <div style={{ width: 36, height: 28, borderRadius: 7, background: t.id === "dark" ? "#1E293B" : t.id === "auto" ? "linear-gradient(135deg, white 50%, #1E293B 50%)" : "white", border: `1px solid ${C.border}`, marginBottom: 10 }} />
                      <div style={{ fontSize: 13, fontWeight: theme === t.id ? 700 : 500, color: theme === t.id ? C.primary : C.text }}>{t.label}</div>
                      <div style={{ fontSize: 11, color: C.textMuted, marginTop: 2 }}>{t.desc}</div>
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <p style={{ margin: "0 0 8px", fontSize: 12, fontWeight: 600, color: C.textMuted, textTransform: "uppercase", letterSpacing: 0.5 }}>Idioma</p>
                <select value={lang} onChange={e => setLang(e.target.value)} style={{ padding: "9px 12px", borderRadius: 9, border: `1.5px solid ${C.border}`, fontSize: 13, fontFamily: "Poppins", color: C.text, background: "white", outline: "none" }}>
                  <option value="pt-BR">Português (Brasil)</option>
                  <option value="en">English</option>
                  <option value="es">Español</option>
                </select>
              </div>
            </div>
          )}

          {section === "privacy" && (
            <div>
              <h2 style={{ margin: "0 0 18px", fontSize: 16, fontWeight: 700, color: C.text }}>Privacidade</h2>
              <Toggle value={privacy.shareCheckin}  onChange={() => tp("shareCheckin")}  label="Compartilhar check-in emocional" description="Permite que a coordenação acesse seu histórico de bem-estar" />
              <Toggle value={privacy.showProfile}   onChange={() => tp("showProfile")}   label="Perfil visível para outros alunos" description="Outros alunos podem visualizar seu perfil" />
              <Toggle value={privacy.teacherHistory} onChange={() => tp("teacherHistory")} label="Histórico de atividades" description="Professores podem ver seu histórico de entregas" />
              <Toggle value={privacy.suggestions}   onChange={() => tp("suggestions")}   label="Sugestões personalizadas" description="Receba sugestões baseadas no seu desempenho acadêmico" />
            </div>
          )}

          {section === "about" && (
            <div style={{ textAlign: "center", padding: "20px 0" }}>
              <div style={{ width: 64, height: 64, borderRadius: 16, background: "linear-gradient(135deg, #023E8A, #0077B6)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 20px" }}>
                <svg width="36" height="36" viewBox="0 0 44 44" fill="none">
                  <rect x="8" y="8" width="12" height="12" rx="3" fill="white" fillOpacity="0.9"/>
                  <rect x="24" y="8" width="12" height="12" rx="3" fill="white" fillOpacity="0.6"/>
                  <rect x="8" y="24" width="12" height="12" rx="3" fill="white" fillOpacity="0.6"/>
                  <rect x="24" y="24" width="12" height="12" rx="3" fill="white" fillOpacity="0.3"/>
                </svg>
              </div>
              <h2 style={{ margin: "0 0 4px", fontSize: 20, fontWeight: 800, color: C.primary }}>SIGE</h2>
              <p style={{ color: C.textSec, fontSize: 13, margin: "0 0 28px" }}>Sistema Inteligente de Gestão Escolar</p>
              <div style={{ display: "inline-flex", flexDirection: "column", gap: 10, textAlign: "left", background: C.surfaceAlt, borderRadius: 12, padding: "18px 28px", border: `1px solid ${C.border}` }}>
                {[["Versão", "2.4.1"], ["Build", "2026.08.01"], ["Licença", "SaaS Educacional"], ["Suporte", "suporte@sige.com.br"]].map(([k, v]) => (
                  <div key={k} style={{ display: "flex", gap: 16, fontSize: 13 }}>
                    <span style={{ color: C.textMuted, width: 90 }}>{k}</span>
                    <span style={{ color: C.text, fontWeight: 600 }}>{v}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {section !== "about" && (
            <div style={{ marginTop: 24, display: "flex", justifyContent: "flex-end" }}>
              <Button onClick={handleSave}>Salvar configurações</Button>
            </div>
          )}
        </Card>
      </div>
    </PageLayout>
  )
}
