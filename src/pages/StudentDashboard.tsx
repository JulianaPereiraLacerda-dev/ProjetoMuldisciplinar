import { useState } from "react"
import { TrendingUp, BookOpen, CheckSquare, Bell, Plus, ChevronRight, AlertTriangle, ArrowUpRight, Clock, Target } from "lucide-react"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from "recharts"
import { activities, grades, performanceData, weeklyLoad, notifications } from "../data/mockData"
import { C, Card, StatCard, Badge, Button, PageLayout, ProgressBar, Avatar, SectionHeader } from "../components/ui"

interface StudentDashboardProps {
  onNavigate: (page: string) => void
  userName: string
}

const MOOD_OPTIONS = [
  { value: 5, label: "Muito bem",  color: "#16A34A" },
  { value: 4, label: "Bem",        color: "#0369A1" },
  { value: 3, label: "Neutro",     color: "#64748B" },
  { value: 2, label: "Mal",        color: "#D97706" },
  { value: 1, label: "Muito mal",  color: "#DC2626" },
]

export default function StudentDashboard({ onNavigate, userName }: StudentDashboardProps) {
  const [selectedMood, setSelectedMood] = useState<number | null>(null)
  const [moodSaved, setMoodSaved] = useState(false)
  const firstName = userName.split(" ")[0]
  const pending = activities.filter(a => a.status === "pendente")
  const unread = notifications.filter(n => !n.read).length
  const avgGrade = (grades.reduce((s, g) => s + (g.b3 || g.b2 || g.b1), 0) / grades.length).toFixed(1)
  const now = new Date()

  const handleMoodSave = () => {
    if (!selectedMood) return
    setMoodSaved(true)
    setTimeout(() => { setMoodSaved(false); setSelectedMood(null); onNavigate("checkin") }, 1200)
  }

  return (
    <PageLayout>
      {/* Page header */}
      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 24 }}>
        <div>
          <h1 style={{ fontSize: 22, fontWeight: 700, color: C.text, margin: 0 }}>
            Olá, {firstName}
          </h1>
          <p style={{ color: C.textSec, margin: "3px 0 0", fontSize: 13 }}>
            {now.toLocaleDateString("pt-BR", { weekday: "long", day: "numeric", month: "long", year: "numeric" })}
          </p>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          <button
            onClick={() => onNavigate("notifications")}
            style={{ position: "relative", background: "white", border: `1px solid ${C.border}`, borderRadius: 9, padding: "9px 13px", cursor: "pointer", color: C.textSec, display: "flex", alignItems: "center", transition: "all 0.15s" }}
            onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.borderColor = "#CBD5E1"; (e.currentTarget as HTMLButtonElement).style.color = C.text }}
            onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.borderColor = C.border; (e.currentTarget as HTMLButtonElement).style.color = C.textSec }}
          >
            <Bell size={16} />
            {unread > 0 && <span style={{ position: "absolute", top: -4, right: -4, width: 17, height: 17, background: "#EF4444", borderRadius: "50%", color: "white", fontSize: 9, fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center" }}>{unread}</span>}
          </button>
          <Button onClick={() => onNavigate("calendar")} icon={<Plus size={14} />}>Nova Atividade</Button>
        </div>
      </div>

      {/* KPI row */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 14, marginBottom: 20 }}>
        <StatCard
          label="Média Geral" value={avgGrade} sub="3º Bimestre"
          icon={<TrendingUp size={18} />} iconBg="#EFF6FF" iconColor={C.primary}
          trend={{ value: "+ 0.3 vs. bimestre anterior", up: true }}
          onClick={() => onNavigate("dashboard")}
        />
        <StatCard
          label="Pendentes" value={pending.length} sub="atividades a entregar"
          icon={<BookOpen size={18} />} iconBg="#FFFBEB" iconColor={C.warning}
          onClick={() => onNavigate("calendar")}
        />
        <StatCard
          label="Frequência" value="92%" sub="Acima da meta (75%)"
          icon={<CheckSquare size={18} />} iconBg="#F0FDF4" iconColor={C.success}
          trend={{ value: "Meta atingida", up: true }}
          onClick={() => onNavigate("dashboard")}
        />
        <StatCard
          label="Notificações" value={unread} sub="não lidas"
          icon={<Bell size={18} />} iconBg="#FAF5FF" iconColor="#7C3AED"
          onClick={() => onNavigate("notifications")}
        />
      </div>

      {/* Main grid */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 300px", gap: 16, marginBottom: 16 }}>
        {/* Performance chart */}
        <Card>
          <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 18 }}>
            <div>
              <h3 style={{ margin: 0, fontSize: 14, fontWeight: 700, color: C.text }}>Desempenho Acadêmico</h3>
              <p style={{ margin: "2px 0 0", fontSize: 12, color: C.textSec }}>Evolução da média — 2026</p>
            </div>
            <Badge variant="success"><ArrowUpRight size={10} /> +0.3</Badge>
          </div>
          <ResponsiveContainer width="100%" height={170}>
            <LineChart data={performanceData} margin={{ left: -20, right: 4 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#94A3B8" }} axisLine={false} tickLine={false} />
              <YAxis domain={[6, 10]} tick={{ fontSize: 11, fill: "#94A3B8" }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ borderRadius: 8, border: `1px solid ${C.border}`, fontSize: 12, fontFamily: "Poppins", boxShadow: "0 4px 12px rgba(0,0,0,0.08)" }} formatter={(v: unknown) => [(v as number).toFixed(1), "Média"]} />
              <Line type="monotone" dataKey="avg" stroke={C.primary} strokeWidth={2.5} dot={{ r: 4, fill: C.primary, strokeWidth: 0 }} activeDot={{ r: 6 }} />
            </LineChart>
          </ResponsiveContainer>
        </Card>

        {/* Weekly load */}
        <Card>
          <div style={{ marginBottom: 18 }}>
            <h3 style={{ margin: 0, fontSize: 14, fontWeight: 700, color: C.text }}>Carga Horária Semanal</h3>
            <p style={{ margin: "2px 0 0", fontSize: 12, color: C.textSec }}>Horas de estudo por dia</p>
          </div>
          <ResponsiveContainer width="100%" height={170}>
            <BarChart data={weeklyLoad} barSize={22} margin={{ left: -20, right: 4 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" vertical={false} />
              <XAxis dataKey="day" tick={{ fontSize: 11, fill: "#94A3B8" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: "#94A3B8" }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ borderRadius: 8, border: `1px solid ${C.border}`, fontSize: 12, fontFamily: "Poppins" }} formatter={(v: unknown) => [(v as number) + "h", "Horas"]} />
              <Bar dataKey="hours" fill={C.secondary} radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        {/* Check-in */}
        <Card>
          <h3 style={{ margin: "0 0 4px", fontSize: 14, fontWeight: 700, color: C.text }}>Check-in Emocional</h3>
          <p style={{ margin: "0 0 14px", fontSize: 12, color: C.textSec }}>Como você está hoje?</p>
          {moodSaved ? (
            <div style={{ textAlign: "center", padding: "20px 0" }}>
              <CheckSquare size={32} color={C.success} style={{ marginBottom: 8 }} />
              <p style={{ margin: 0, fontSize: 13, fontWeight: 600, color: C.success }}>Registrado!</p>
            </div>
          ) : (
            <>
              <div style={{ display: "flex", flexDirection: "column", gap: 6, marginBottom: 14 }}>
                {MOOD_OPTIONS.map(m => (
                  <button
                    key={m.value}
                    onClick={() => setSelectedMood(m.value)}
                    style={{
                      display: "flex", alignItems: "center", justifyContent: "space-between",
                      padding: "9px 12px", borderRadius: 8,
                      border: `1.5px solid ${selectedMood === m.value ? m.color : C.border}`,
                      background: selectedMood === m.value ? m.color + "0f" : "white",
                      cursor: "pointer", fontFamily: "Poppins", transition: "all 0.15s",
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <div style={{ width: 10, height: 10, borderRadius: "50%", background: m.color, flexShrink: 0 }} />
                      <span style={{ fontSize: 12, fontWeight: selectedMood === m.value ? 600 : 400, color: selectedMood === m.value ? m.color : C.text }}>
                        {m.label}
                      </span>
                    </div>
                    {selectedMood === m.value && (
                      <CheckSquare size={13} color={m.color} />
                    )}
                  </button>
                ))}
              </div>
              <div style={{ display: "flex", gap: 8 }}>
                <Button variant="outline" size="sm" fullWidth onClick={() => onNavigate("checkin")}>
                  Ver histórico
                </Button>
                <Button size="sm" fullWidth onClick={handleMoodSave} disabled={!selectedMood}
                  style={{ background: selectedMood ? "linear-gradient(135deg, #C77DFF, #9F53FF)" : undefined }}>
                  Salvar
                </Button>
              </div>
            </>
          )}
        </Card>
      </div>

      {/* Bottom row */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 16 }}>
        {/* Upcoming */}
        <Card>
          <SectionHeader
            title="Próximas Entregas"
            action={<button onClick={() => onNavigate("calendar")} style={{ display: "flex", alignItems: "center", gap: 4, background: "none", border: "none", cursor: "pointer", color: C.primary, fontSize: 12, fontWeight: 600, fontFamily: "Poppins" }}>Ver todas <ChevronRight size={13} /></button>}
          />
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {pending.slice(0, 4).map(act => {
              const daysLeft = Math.ceil((new Date(act.date).getTime() - Date.now()) / 86400000)
              const isUrgent = daysLeft <= 3
              return (
                <div
                  key={act.id}
                  onClick={() => onNavigate("calendar")}
                  style={{ display: "flex", alignItems: "center", gap: 12, padding: "10px 0", borderBottom: `1px solid ${C.borderLight}`, cursor: "pointer" }}
                >
                  <div style={{ width: 3, height: 36, borderRadius: 2, background: act.disciplineColor, flexShrink: 0 }} />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: 13, fontWeight: 500, color: C.text, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{act.title}</div>
                    <div style={{ fontSize: 11, color: C.textMuted, marginTop: 1 }}>{act.discipline}</div>
                  </div>
                  <Badge variant={isUrgent ? "danger" : "default"}>
                    {daysLeft === 0 ? "Hoje" : daysLeft === 1 ? "Amanhã" : `${daysLeft}d`}
                  </Badge>
                </div>
              )
            })}
          </div>
        </Card>

        {/* Grades */}
        <Card>
          <SectionHeader title="Notas — 3º Bimestre" action={<Badge variant="info">Bim. 3</Badge>} />
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {grades.map(g => {
              const val = g.b3 || g.b2 || g.b1
              const color = val >= 7 ? C.success : val >= 5 ? C.warning : C.danger
              return (
                <div key={g.discipline} style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <div style={{ width: 8, height: 8, borderRadius: "50%", background: g.color, flexShrink: 0 }} />
                  <span style={{ fontSize: 12, color: C.textSec, width: 88, flexShrink: 0 }}>{g.discipline}</span>
                  <div style={{ flex: 1 }}>
                    <ProgressBar value={val} max={10} color={color} />
                  </div>
                  <span style={{ fontSize: 13, fontWeight: 700, color, width: 30, textAlign: "right" }}>{val.toFixed(1)}</span>
                </div>
              )
            })}
          </div>
        </Card>

        {/* Alerts */}
        <Card>
          <SectionHeader title="Alertas" action={<button onClick={() => onNavigate("notifications")} style={{ display: "flex", alignItems: "center", gap: 4, background: "none", border: "none", cursor: "pointer", color: C.primary, fontSize: 12, fontWeight: 600, fontFamily: "Poppins" }}>Ver todos <ChevronRight size={13} /></button>} />
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {[
              { type: "danger" as const, icon: <AlertTriangle size={14} />, title: "Trabalho em atraso", msg: "Relatório de Laboratório — Química" },
              { type: "warning" as const, icon: <Clock size={14} />, title: "Prova em 4 dias", msg: "Cálculo Diferencial — Matemática" },
              { type: "info" as const, icon: <Target size={14} />, title: "Nova nota lançada", msg: "Análise Literária — Português: 9.0" },
            ].map(a => (
              <div
                key={a.title}
                onClick={() => onNavigate("notifications")}
                style={{ display: "flex", gap: 12, padding: "10px 12px", borderRadius: 9, border: `1px solid ${C.border}`, cursor: "pointer", transition: "all 0.15s" }}
                onMouseEnter={e => (e.currentTarget as HTMLDivElement).style.background = C.surfaceAlt}
                onMouseLeave={e => (e.currentTarget as HTMLDivElement).style.background = "transparent"}
              >
                <div style={{ width: 30, height: 30, borderRadius: 8, background: a.type === "danger" ? C.dangerBg : a.type === "warning" ? C.warningBg : C.infoBg, display: "flex", alignItems: "center", justifyContent: "center", color: a.type === "danger" ? C.danger : a.type === "warning" ? C.warning : C.info, flexShrink: 0 }}>
                  {a.icon}
                </div>
                <div>
                  <div style={{ fontSize: 12, fontWeight: 600, color: C.text }}>{a.title}</div>
                  <div style={{ fontSize: 11, color: C.textMuted, marginTop: 2 }}>{a.msg}</div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </PageLayout>
  )
}
