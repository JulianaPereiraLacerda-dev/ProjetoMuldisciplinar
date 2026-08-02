import { useState } from "react"
import { Users, GraduationCap, BookOpen, TrendingUp, AlertTriangle, Search, Download, Eye, BarChart2 } from "lucide-react"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts"
import { coordinatorStats, students, wellbeingData, performanceData } from "../data/mockData"
import { C, Card, StatCard, Badge, Button, PageLayout, SectionHeader, Tabs, Avatar, ProgressBar, Alert } from "../components/ui"

interface CoordinatorDashboardProps { onNavigate: (page: string) => void }

const TEACHERS = [
  { name: "Carlos Mendes", discipline: "Matemática", turmas: 3, color: C.primary },
  { name: "Ana Lima", discipline: "Português", turmas: 2, color: C.secondary },
  { name: "Roberto Silva", discipline: "Física", turmas: 3, color: "#7C3AED" },
  { name: "Mariana Costa", discipline: "Química", turmas: 2, color: C.warning },
  { name: "João Oliveira", discipline: "História", turmas: 4, color: C.success },
  { name: "Fernanda Rocha", discipline: "Biologia", turmas: 3, color: C.danger },
]

const REPORTS = [
  { title: "Desempenho Geral — 3º Bimestre", desc: "Médias por turma e disciplina", status: "available" },
  { title: "Relatório de Frequência", desc: "Análise de presença de todos os alunos", status: "available" },
  { title: "Bem-estar Emocional — Agosto", desc: "Histórico de check-ins por turma", status: "available" },
  { title: "Boletim Escolar — 3º Bimestre", desc: "Notas individuais de todos os alunos", status: "processing" },
  { title: "Atividades Pendentes", desc: "Trabalhos e provas não entregues", status: "available" },
  { title: "Relatório Anual 2026", desc: "Consolidação dos dados do ano letivo", status: "soon" },
]

export default function CoordinatorDashboard({ onNavigate }: CoordinatorDashboardProps) {
  const [tab, setTab] = useState("overview")
  const [searchStudent, setSearchStudent] = useState("")

  const filteredStudents = students.filter(s =>
    s.name.toLowerCase().includes(searchStudent.toLowerCase()) ||
    s.turma.toLowerCase().includes(searchStudent.toLowerCase())
  )

  return (
    <PageLayout>
      <SectionHeader
        title="Dashboard — Coordenação"
        subtitle="Visão consolidada do desempenho e bem-estar escolar"
        action={
          <div style={{ display: "flex", gap: 8 }}>
            <Button variant="outline" size="sm" onClick={() => onNavigate("communication")}>Enviar aviso</Button>
            <Button size="sm" icon={<Download size={13} />} style={{ background: "linear-gradient(135deg, #C77DFF, #9F53FF)" }}>Exportar relatório</Button>
          </div>
        }
      />

      {/* KPI row 1 */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 14, marginBottom: 14 }}>
        <StatCard label="Total de Alunos" value={coordinatorStats.totalStudents} sub="matriculados" icon={<GraduationCap size={18} />} iconBg="#EFF6FF" iconColor={C.primary} />
        <StatCard label="Professores" value={coordinatorStats.totalTeachers} sub="ativos" icon={<Users size={18} />} iconBg="#E0F2FE" iconColor={C.secondary} />
        <StatCard label="Turmas" value={coordinatorStats.totalClasses} sub="em andamento" icon={<BookOpen size={18} />} iconBg="#F0FDF4" iconColor={C.success} />
        <StatCard label="Alertas de Bem-estar" value={coordinatorStats.emotionalAlerts} sub="requerem atenção" icon={<AlertTriangle size={18} />} iconBg="#FEF2F2" iconColor={C.danger} onClick={() => setTab("alunos")} />
      </div>

      {/* KPI row 2 */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 14, marginBottom: 20 }}>
        {[
          { label: "Frequência Geral", value: `${coordinatorStats.avgAttendance}%`, icon: <TrendingUp size={16} />, color: C.success },
          { label: "Média Geral", value: String(coordinatorStats.avgGrade), icon: <BarChart2 size={16} />, color: C.primary },
          { label: "Notas Pendentes", value: String(coordinatorStats.pendingGrades), icon: <AlertTriangle size={16} />, color: C.warning },
          { label: "Eventos Próximos", value: String(coordinatorStats.upcomingEvents), icon: <BookOpen size={16} />, color: "#7C3AED" },
        ].map(s => (
          <div key={s.label} style={{ background: "white", borderRadius: 10, padding: "12px 16px", border: `1px solid ${C.border}`, display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{ color: s.color, display: "flex" }}>{s.icon}</div>
            <div>
              <div style={{ fontSize: 18, fontWeight: 800, color: s.color }}>{s.value}</div>
              <div style={{ fontSize: 11, color: C.textMuted }}>{s.label}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div style={{ borderBottom: `1px solid ${C.border}`, marginBottom: 18 }}>
        <Tabs
          active={tab}
          onChange={setTab}
          tabs={[
            { id: "overview",    label: "Visão Geral" },
            { id: "alunos",      label: "Alunos" },
            { id: "professores", label: "Professores" },
            { id: "relatorios",  label: "Relatórios" },
          ]}
        />
      </div>

      {tab === "overview" && (
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 280px", gap: 18 }}>
          {/* Performance chart */}
          <Card>
            <SectionHeader title="Evolução da Média Geral" subtitle="Todos os alunos — 2026" />
            <ResponsiveContainer width="100%" height={200}>
              <LineChart data={performanceData} margin={{ left: -15, right: 4 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#94A3B8" }} axisLine={false} tickLine={false} />
                <YAxis domain={[6, 10]} tick={{ fontSize: 11, fill: "#94A3B8" }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ borderRadius: 9, border: `1px solid ${C.border}`, fontSize: 12, fontFamily: "Poppins" }} />
                <Line type="monotone" dataKey="avg" stroke={C.primary} strokeWidth={2.5} dot={{ r: 4, fill: C.primary, strokeWidth: 0 }} />
              </LineChart>
            </ResponsiveContainer>
          </Card>

          {/* Action items */}
          <Card>
            <SectionHeader title="Ações Necessárias" />
            {[
              { color: C.danger,   icon: <AlertTriangle size={15} />, title: "8 alunos com frequência < 75%",    action: "Ver alunos",   tab: "alunos" },
              { color: C.warning,  icon: <AlertTriangle size={15} />, title: "15 notas ainda não lançadas",      action: "Verificar",    tab: "relatorios" },
              { color: C.info,     icon: <BookOpen size={15} />,      title: "Reunião pedagógica em 5 dias",      action: "Ver agenda",   tab: "overview" },
              { color: "#7C3AED",  icon: <AlertTriangle size={15} />, title: "3 alunos com bem-estar em alerta", action: "Acompanhar",   tab: "alunos" },
            ].map((item, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 12, padding: "11px 0", borderBottom: `1px solid ${C.borderLight}` }}>
                <div style={{ width: 30, height: 30, borderRadius: 8, background: item.color + "14", display: "flex", alignItems: "center", justifyContent: "center", color: item.color, flexShrink: 0 }}>{item.icon}</div>
                <span style={{ flex: 1, fontSize: 12, color: C.text }}>{item.title}</span>
                <button
                  onClick={() => setTab(item.tab as any)}
                  style={{ fontSize: 11, fontWeight: 600, color: item.color, background: item.color + "12", border: "none", borderRadius: 7, padding: "5px 10px", cursor: "pointer", fontFamily: "Poppins", whiteSpace: "nowrap" }}
                >
                  {item.action}
                </button>
              </div>
            ))}
          </Card>

          {/* Wellbeing pie */}
          <Card>
            <SectionHeader title="Bem-estar" subtitle="Hoje" />
            <div style={{ display: "flex", justifyContent: "center" }}>
              <PieChart width={140} height={140}>
                <Pie data={wellbeingData} dataKey="count" cx="50%" cy="50%" innerRadius={38} outerRadius={62} paddingAngle={2}>
                  {wellbeingData.map((e, i) => <Cell key={i} fill={e.color} />)}
                </Pie>
              </PieChart>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 6, marginTop: 12 }}>
              {wellbeingData.map(w => (
                <div key={w.label} style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <div style={{ width: 8, height: 8, borderRadius: "50%", background: w.color, flexShrink: 0 }} />
                  <span style={{ fontSize: 11, color: C.text, flex: 1 }}>{w.label}</span>
                  <span style={{ fontSize: 11, color: C.textMuted }}>{w.pct}%</span>
                </div>
              ))}
            </div>
          </Card>
        </div>
      )}

      {tab === "alunos" && (
        <Card padding={0}>
          <div style={{ padding: "14px 16px", borderBottom: `1px solid ${C.border}` }}>
            <div style={{ position: "relative", maxWidth: 320 }}>
              <Search size={14} style={{ position: "absolute", left: 10, top: "50%", transform: "translateY(-50%)", color: C.textMuted }} />
              <input value={searchStudent} onChange={e => setSearchStudent(e.target.value)} placeholder="Buscar aluno ou turma..." style={{ width: "100%", padding: "8px 12px 8px 32px", borderRadius: 8, border: `1px solid ${C.border}`, fontSize: 13, fontFamily: "Poppins", outline: "none" }} />
            </div>
          </div>
          <table className="data-table" style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr>
                <th>Aluno</th>
                <th>Turma</th>
                <th>Média</th>
                <th>Frequência</th>
                <th>Status</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {filteredStudents.map(s => (
                <tr key={s.id}>
                  <td>
                    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                      <Avatar name={s.name} size={30} color={s.status === "ok" ? C.primary : s.status === "warning" ? C.warning : C.danger} />
                      <span style={{ fontWeight: 600 }}>{s.name}</span>
                    </div>
                  </td>
                  <td><Badge variant="default">{s.turma}</Badge></td>
                  <td><span style={{ fontWeight: 700, color: s.avg >= 7 ? C.success : s.avg >= 5 ? C.warning : C.danger }}>{s.avg}</span></td>
                  <td>
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <div style={{ width: 72 }}><ProgressBar value={s.attendance} max={100} color={s.attendance >= 85 ? C.success : C.danger} /></div>
                      <span style={{ fontSize: 12, color: C.textSec }}>{s.attendance}%</span>
                    </div>
                  </td>
                  <td><Badge variant={s.status === "ok" ? "success" : s.status === "warning" ? "warning" : "danger"}>{s.status === "ok" ? "Regular" : s.status === "warning" ? "Atenção" : "Crítico"}</Badge></td>
                  <td>
                    <button style={{ background: "none", border: `1px solid ${C.border}`, borderRadius: 7, padding: "5px 10px", cursor: "pointer", color: C.textSec, display: "flex", alignItems: "center", gap: 5, fontSize: 12, fontFamily: "Poppins" }}>
                      <Eye size={13} /> Ver perfil
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      )}

      {tab === "professores" && (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 16 }}>
          {TEACHERS.map(p => (
            <Card key={p.name} hover>
              <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 16 }}>
                <Avatar name={p.name} size={44} color={p.color} />
                <div>
                  <div style={{ fontSize: 14, fontWeight: 700, color: C.text }}>Prof. {p.name.split(" ")[0]} {p.name.split(" ")[1]}</div>
                  <div style={{ fontSize: 12, color: C.textSec }}>{p.discipline}</div>
                </div>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                <div style={{ background: C.surfaceAlt, borderRadius: 8, padding: "10px 12px" }}>
                  <div style={{ fontSize: 18, fontWeight: 800, color: p.color }}>{p.turmas}</div>
                  <div style={{ fontSize: 11, color: C.textMuted }}>Turmas</div>
                </div>
                <div style={{ background: C.surfaceAlt, borderRadius: 8, padding: "10px 12px" }}>
                  <div style={{ fontSize: 18, fontWeight: 800, color: C.success }}>100%</div>
                  <div style={{ fontSize: 11, color: C.textMuted }}>Presença</div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}

      {tab === "relatorios" && (
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
          {REPORTS.map(r => (
            <Card key={r.title} hover style={{ display: "flex", gap: 16, alignItems: "flex-start" }}>
              <div style={{ width: 44, height: 44, borderRadius: 10, background: C.infoBg, display: "flex", alignItems: "center", justifyContent: "center", color: C.primary, flexShrink: 0 }}>
                <BarChart2 size={20} />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 14, fontWeight: 700, color: C.text, marginBottom: 3 }}>{r.title}</div>
                <div style={{ fontSize: 12, color: C.textSec, marginBottom: 12 }}>{r.desc}</div>
                <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                  <Badge variant={r.status === "available" ? "success" : r.status === "processing" ? "warning" : "default"}>
                    {r.status === "available" ? "Disponível" : r.status === "processing" ? "Em processamento" : "Em breve"}
                  </Badge>
                  {r.status === "available" && (
                    <button style={{ display: "flex", alignItems: "center", gap: 5, fontSize: 11, fontWeight: 600, color: C.primary, background: C.infoBg, border: "none", borderRadius: 7, padding: "4px 10px", cursor: "pointer", fontFamily: "Poppins" }}>
                      <Download size={12} /> Baixar PDF
                    </button>
                  )}
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </PageLayout>
  )
}
