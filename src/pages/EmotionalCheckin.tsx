import { useState } from "react"
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts"
import { moodHistory } from "../data/mockData"
import { C, Card, Button, PageLayout, SectionHeader, Alert, Badge } from "../components/ui"
import { CheckCircle, TrendingUp, Calendar } from "lucide-react"

const MOODS = [
  { value: 5, label: "Muito bem",  color: "#16A34A", bg: "#F0FDF4", border: "#BBF7D0" },
  { value: 4, label: "Bem",        color: "#0369A1", bg: "#EFF6FF", border: "#BFDBFE" },
  { value: 3, label: "Neutro",     color: "#64748B", bg: "#F8FAFC", border: "#E2E8F0" },
  { value: 2, label: "Mal",        color: "#D97706", bg: "#FFFBEB", border: "#FDE68A" },
  { value: 1, label: "Muito mal",  color: "#DC2626", bg: "#FEF2F2", border: "#FECACA" },
]

const getMood = (v: number) => MOODS.find(m => m.value === v)

export default function EmotionalCheckin() {
  const [selected, setSelected] = useState<number | null>(null)
  const [comment, setComment] = useState("")
  const [submitted, setSubmitted] = useState(false)
  const [history, setHistory] = useState(moodHistory)

  const handleSubmit = () => {
    if (!selected) return
    setHistory(prev => {
      const updated = [...prev]
      updated[updated.length - 1] = { day: "Hoje", mood: selected, label: getMood(selected)?.label || "" }
      return updated
    })
    setSubmitted(true)
  }

  const weekAvg = (history.reduce((s, h) => s + h.mood, 0) / history.length).toFixed(1)
  const chartData = history.map(h => ({ day: h.day, humor: h.mood, label: h.label }))

  return (
    <PageLayout>
      <SectionHeader
        title="Check-in Emocional"
        subtitle="Registre como você está. Suas respostas são confidenciais."
      />

      <div style={{ display: "grid", gridTemplateColumns: "1fr 380px", gap: 18 }}>
        {/* Check-in form */}
        <Card>
          {submitted ? (
            <div style={{ textAlign: "center", padding: "40px 20px" }}>
              <div style={{ width: 60, height: 60, borderRadius: "50%", background: C.successBg, border: `2px solid ${C.successBorder}`, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 16px", color: C.success }}>
                <CheckCircle size={30} />
              </div>
              <h3 style={{ margin: "0 0 6px", fontSize: 18, fontWeight: 700, color: C.text }}>Check-in registrado!</h3>
              <p style={{ color: C.textSec, fontSize: 13, margin: "0 0 20px", lineHeight: 1.6 }}>
                Obrigado por compartilhar. Seu bem-estar importa.
              </p>
              {(selected ?? 0) <= 2 && (
                <Alert type="warning">
                  Percebemos que você não está se sentindo bem. A equipe de apoio escolar está disponível para ajudar. Entre em contato com a coordenação.
                </Alert>
              )}
              <Button onClick={() => { setSubmitted(false); setSelected(null); setComment("") }}>
                Fazer novo check-in
              </Button>
            </div>
          ) : (
            <>
              <div style={{ marginBottom: 22 }}>
                <h3 style={{ margin: "0 0 4px", fontSize: 16, fontWeight: 700, color: C.text }}>Como você está se sentindo hoje?</h3>
                <p style={{ margin: 0, fontSize: 13, color: C.textSec }}>
                  {new Date().toLocaleDateString("pt-BR", { weekday: "long", day: "numeric", month: "long" })}
                </p>
              </div>

              {/* Mood options */}
              <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 10, marginBottom: 24 }}>
                {MOODS.map(m => (
                  <button
                    key={m.value}
                    onClick={() => setSelected(m.value)}
                    style={{
                      display: "flex", flexDirection: "column", alignItems: "center", gap: 10,
                      padding: "18px 10px", borderRadius: 12,
                      border: `2px solid ${selected === m.value ? m.color : C.border}`,
                      background: selected === m.value ? m.bg : "white",
                      cursor: "pointer", fontFamily: "Poppins", transition: "all 0.15s",
                    }}
                  >
                    {/* Mood indicator dot */}
                    <div style={{ width: 36, height: 36, borderRadius: "50%", background: selected === m.value ? m.color : C.border, display: "flex", alignItems: "center", justifyContent: "center", transition: "all 0.15s" }}>
                      <span style={{ fontSize: 18 }}>
                        {m.value === 5 ? "😊" : m.value === 4 ? "🙂" : m.value === 3 ? "😐" : m.value === 2 ? "😟" : "😣"}
                      </span>
                    </div>
                    <span style={{ fontSize: 11, fontWeight: selected === m.value ? 700 : 400, color: selected === m.value ? m.color : C.textSec, textAlign: "center", lineHeight: 1.3 }}>
                      {m.label}
                    </span>
                    {selected === m.value && (
                      <CheckCircle size={14} color={m.color} />
                    )}
                  </button>
                ))}
              </div>

              {/* Selected feedback */}
              {selected && (
                <div style={{ marginBottom: 20, padding: "12px 14px", borderRadius: 9, background: getMood(selected)!.bg, border: `1px solid ${getMood(selected)!.border}` }} className="fade-in">
                  <div style={{ fontSize: 13, fontWeight: 600, color: getMood(selected)!.color, marginBottom: 2 }}>
                    {selected >= 4 ? "Que ótimo!" : selected === 3 ? "Entendido." : "Lamentamos saber disso."}
                  </div>
                  <div style={{ fontSize: 12, color: C.textSec }}>
                    {selected >= 4 ? "Fico feliz que você esteja bem!" : "Adicione um comentário se quiser compartilhar mais."}
                  </div>
                </div>
              )}

              {/* Comment */}
              <div style={{ marginBottom: 20 }}>
                <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: C.textSec, marginBottom: 6 }}>
                  Comentário <span style={{ fontWeight: 400 }}>(opcional)</span>
                </label>
                <textarea
                  value={comment} onChange={e => setComment(e.target.value)}
                  placeholder="Como foi seu dia? Algo que queira compartilhar?"
                  rows={3}
                  style={{ width: "100%", padding: "9px 12px", borderRadius: 9, border: `1.5px solid ${C.border}`, fontSize: 13, fontFamily: "Poppins", resize: "vertical", outline: "none" }}
                  onFocus={e => e.target.style.borderColor = "#C77DFF"}
                  onBlur={e => e.target.style.borderColor = C.border}
                />
              </div>

              <Button
                fullWidth
                disabled={!selected}
                onClick={handleSubmit}
                style={{ background: selected ? "linear-gradient(135deg, #C77DFF, #9F53FF)" : undefined }}
              >
                Registrar check-in
              </Button>
            </>
          )}
        </Card>

        {/* Sidebar */}
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {/* Stats */}
          <Card>
            <h3 style={{ margin: "0 0 16px", fontSize: 14, fontWeight: 700, color: C.text }}>Resumo Semanal</h3>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
              <div style={{ background: C.surfaceAlt, borderRadius: 10, padding: "14px", textAlign: "center" }}>
                <TrendingUp size={18} color={C.primary} style={{ marginBottom: 6 }} />
                <div style={{ fontSize: 22, fontWeight: 800, color: C.text }}>{weekAvg}</div>
                <div style={{ fontSize: 11, color: C.textMuted, marginTop: 2 }}>Média semanal</div>
              </div>
              <div style={{ background: C.surfaceAlt, borderRadius: 10, padding: "14px", textAlign: "center" }}>
                <Calendar size={18} color="#7C3AED" style={{ marginBottom: 6 }} />
                <div style={{ fontSize: 22, fontWeight: 800, color: C.text }}>{history.length}</div>
                <div style={{ fontSize: 11, color: C.textMuted, marginTop: 2 }}>Check-ins feitos</div>
              </div>
            </div>
          </Card>

          {/* Mood legend */}
          <Card>
            <h3 style={{ margin: "0 0 14px", fontSize: 14, fontWeight: 700, color: C.text }}>Escala de Humor</h3>
            {MOODS.map(m => (
              <div key={m.value} style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 0", borderBottom: `1px solid ${C.borderLight}` }}>
                <div style={{ width: 10, height: 10, borderRadius: "50%", background: m.color, flexShrink: 0 }} />
                <span style={{ fontSize: 12, color: C.text, flex: 1 }}>{m.label}</span>
                <span style={{ fontSize: 11, color: C.textMuted }}>Nível {m.value}</span>
              </div>
            ))}
          </Card>
        </div>
      </div>

      {/* Chart */}
      <Card style={{ marginTop: 18 }}>
        <SectionHeader title="Histórico de Humor — Últimos 7 dias" subtitle="Acompanhe sua evolução emocional ao longo da semana" />
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={chartData} barSize={32} margin={{ left: -10, right: 10 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" vertical={false} />
            <XAxis dataKey="day" tick={{ fontSize: 12, fill: "#94A3B8" }} axisLine={false} tickLine={false} />
            <YAxis domain={[0, 5]} ticks={[1, 2, 3, 4, 5]} tick={{ fontSize: 11, fill: "#94A3B8" }} axisLine={false} tickLine={false} tickFormatter={v => ["", "1", "2", "3", "4", "5"][v]} />
            <Tooltip contentStyle={{ borderRadius: 9, border: `1px solid ${C.border}`, fontSize: 12, fontFamily: "Poppins" }} formatter={(_: unknown, __: unknown, props: any) => [props.payload.label, "Humor"]} />
            <Bar dataKey="humor" radius={[6, 6, 0, 0]} fill="#C77DFF" />
          </BarChart>
        </ResponsiveContainer>
      </Card>
    </PageLayout>
  )
}
