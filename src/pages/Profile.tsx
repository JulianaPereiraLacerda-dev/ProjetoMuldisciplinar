import { useState } from "react"
import { User, Lock, BarChart2, CheckSquare, Camera, Eye, EyeOff } from "lucide-react"
import { C, Card, Button, Badge, PageLayout, SectionHeader, Alert, Avatar, ProgressBar, Tabs } from "../components/ui"

interface ProfileProps {
  userName: string
  onUpdateName: (name: string) => void
}

export default function Profile({ userName, onUpdateName }: ProfileProps) {
  const [tab, setTab] = useState("info")
  const [editing, setEditing] = useState(false)
  const [saveAlert, setSaveAlert] = useState<"success"|null>(null)
  const [form, setForm] = useState({ name: userName, email: "teste@sige.com", turma: "3º Ano A", curso: "Ensino Médio", telefone: "(11) 99999-1234", bio: "Estudante dedicado, apaixonada por desenvolvimento e tecnologia." })
  const [passwords, setPasswords] = useState({ current: "", new: "", confirm: "" })
  const [showPass, setShowPass] = useState({ current: false, new: false, confirm: false })
  const [passAlert, setPassAlert] = useState<"success"|"danger"|null>(null)
  const [passMsg, setPassMsg] = useState("")

  const f = (key: keyof typeof form, v: string) => setForm(p => ({ ...p, [key]: v }))

  const handleSave = () => {
    onUpdateName(form.name)
    setEditing(false)
    setSaveAlert("success")
    setTimeout(() => setSaveAlert(null), 3000)
  }

  const handlePassword = () => {
    if (!passwords.current) { setPassAlert("danger"); setPassMsg("Informe a senha atual."); return }
    if (passwords.new.length < 4) { setPassAlert("danger"); setPassMsg("A nova senha deve ter ao menos 4 caracteres."); return }
    if (passwords.new !== passwords.confirm) { setPassAlert("danger"); setPassMsg("As senhas não coincidem."); return }
    setPassAlert("success"); setPassMsg("Senha alterada com sucesso!")
    setPasswords({ current: "", new: "", confirm: "" })
    setTimeout(() => { setPassAlert(null); setPassMsg("") }, 3000)
  }

  const inputStyle: React.CSSProperties = { width: "100%", padding: "9px 12px", borderRadius: 9, border: `1.5px solid ${C.border}`, fontSize: 13, fontFamily: "Poppins", color: C.text, outline: "none" }

  const STATS = [
    { label: "Atividades entregues", value: "24", icon: <CheckSquare size={18} />, color: C.primary },
    { label: "Média geral", value: "8.4", icon: <BarChart2 size={18} />, color: C.success },
    { label: "Frequência", value: "92%", icon: <User size={18} />, color: C.secondary },
    { label: "Check-ins", value: "18", icon: <BarChart2 size={18} />, color: "#7C3AED" },
  ]

  return (
    <PageLayout>
      <SectionHeader title="Perfil" subtitle="Gerencie suas informações pessoais e preferências de conta" />

      {/* Profile hero */}
      <Card style={{ marginBottom: 18 }}>
        <div style={{ display: "flex", alignItems: "flex-start", gap: 20 }}>
          <div style={{ position: "relative" }}>
            <Avatar name={form.name} size={72} color={C.primary} />
            {editing && (
              <button style={{ position: "absolute", bottom: -4, right: -4, width: 24, height: 24, background: "#C77DFF", border: "2px solid white", borderRadius: "50%", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", color: "white" }}>
                <Camera size={12} />
              </button>
            )}
          </div>
          <div style={{ flex: 1 }}>
            <h2 style={{ margin: "0 0 4px", fontSize: 18, fontWeight: 700, color: C.text }}>{form.name}</h2>
            <p style={{ margin: "0 0 10px", fontSize: 13, color: C.textSec }}>{form.email}</p>
            <div style={{ display: "flex", gap: 8 }}>
              <Badge variant="info">{form.turma}</Badge>
              <Badge variant="success">{form.curso}</Badge>
              <Badge variant="accent">Aluno</Badge>
            </div>
          </div>
          <Button
            variant={editing ? "primary" : "outline"}
            onClick={() => editing ? handleSave() : setEditing(true)}
            icon={editing ? undefined : undefined}
          >
            {editing ? "Salvar alterações" : "Editar perfil"}
          </Button>
        </div>

        {/* Stats */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 14, marginTop: 22, paddingTop: 22, borderTop: `1px solid ${C.borderLight}` }}>
          {STATS.map(s => (
            <div key={s.label} style={{ textAlign: "center", padding: "14px 10px", background: C.surfaceAlt, borderRadius: 10 }}>
              <div style={{ color: s.color, marginBottom: 6, display: "flex", justifyContent: "center" }}>{s.icon}</div>
              <div style={{ fontSize: 22, fontWeight: 800, color: C.text }}>{s.value}</div>
              <div style={{ fontSize: 11, color: C.textMuted, marginTop: 3 }}>{s.label}</div>
            </div>
          ))}
        </div>
      </Card>

      {/* Alerts */}
      {saveAlert === "success" && <Alert type="success" onClose={() => setSaveAlert(null)}>Perfil atualizado com sucesso!</Alert>}

      {/* Tabs */}
      <Card padding={0}>
        <div style={{ padding: "0 20px", borderBottom: `1px solid ${C.border}` }}>
          <Tabs
            active={tab}
            onChange={setTab}
            tabs={[
              { id: "info", label: "Informações Pessoais", icon: <User size={14} /> },
              { id: "security", label: "Segurança", icon: <Lock size={14} /> },
            ]}
          />
        </div>

        <div style={{ padding: 24 }}>
          {tab === "info" && (
            <div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 16 }}>
                {[
                  { label: "Nome completo", key: "name" },
                  { label: "Email", key: "email" },
                  { label: "Turma", key: "turma" },
                  { label: "Curso", key: "curso" },
                  { label: "Telefone", key: "telefone" },
                ].map(field => (
                  <div key={field.key}>
                    <label style={{ display: "block", fontSize: 11, fontWeight: 600, color: C.textMuted, marginBottom: 5, textTransform: "uppercase", letterSpacing: 0.4 }}>{field.label}</label>
                    {editing ? (
                      <input
                        value={(form as any)[field.key]}
                        onChange={e => f(field.key as keyof typeof form, e.target.value)}
                        style={inputStyle}
                        onFocus={e => e.target.style.borderColor = C.primary}
                        onBlur={e => e.target.style.borderColor = C.border}
                      />
                    ) : (
                      <p style={{ margin: 0, fontSize: 14, color: C.text, padding: "9px 0" }}>{(form as any)[field.key]}</p>
                    )}
                  </div>
                ))}
              </div>
              <div>
                <label style={{ display: "block", fontSize: 11, fontWeight: 600, color: C.textMuted, marginBottom: 5, textTransform: "uppercase", letterSpacing: 0.4 }}>Biografia</label>
                {editing ? (
                  <textarea value={form.bio} onChange={e => f("bio", e.target.value)} rows={3} style={{ ...inputStyle, resize: "vertical" }} onFocus={e => e.target.style.borderColor = C.primary} onBlur={e => e.target.style.borderColor = C.border} />
                ) : (
                  <p style={{ margin: 0, fontSize: 14, color: C.text, lineHeight: 1.7 }}>{form.bio}</p>
                )}
              </div>
              {editing && (
                <div style={{ display: "flex", gap: 8, marginTop: 20, justifyContent: "flex-end" }}>
                  <Button variant="outline" onClick={() => setEditing(false)}>Cancelar</Button>
                  <Button onClick={handleSave}>Salvar alterações</Button>
                </div>
              )}
            </div>
          )}

          {tab === "security" && (
            <div style={{ maxWidth: 440 }}>
              <h3 style={{ margin: "0 0 18px", fontSize: 15, fontWeight: 700, color: C.text }}>Alterar senha</h3>
              {passAlert && <Alert type={passAlert} onClose={() => setPassAlert(null)}>{passMsg}</Alert>}
              <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                {([
                  { label: "Senha atual", key: "current" },
                  { label: "Nova senha", key: "new" },
                  { label: "Confirmar nova senha", key: "confirm" },
                ] as const).map(f => (
                  <div key={f.key}>
                    <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: C.textSec, marginBottom: 5 }}>{f.label}</label>
                    <div style={{ position: "relative" }}>
                      <input
                        type={showPass[f.key] ? "text" : "password"}
                        value={passwords[f.key]}
                        onChange={e => setPasswords(p => ({ ...p, [f.key]: e.target.value }))}
                        style={{ ...inputStyle, paddingRight: 38 }}
                        onFocus={e => e.target.style.borderColor = C.primary}
                        onBlur={e => e.target.style.borderColor = C.border}
                      />
                      <button type="button" onClick={() => setShowPass(p => ({ ...p, [f.key]: !p[f.key] }))} style={{ position: "absolute", right: 11, top: "50%", transform: "translateY(-50%)", background: "none", border: "none", cursor: "pointer", color: C.textMuted, display: "flex" }}>
                        {showPass[f.key] ? <EyeOff size={14} /> : <Eye size={14} />}
                      </button>
                    </div>
                  </div>
                ))}
                <Button onClick={handlePassword} style={{ marginTop: 4 }}>Atualizar senha</Button>
              </div>
            </div>
          )}
        </div>
      </Card>
    </PageLayout>
  )
}
