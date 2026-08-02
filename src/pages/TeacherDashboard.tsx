import { useState } from "react"
import { Plus, Users, BookOpen, ClipboardList, FileText, Search, Pencil, Eye } from "lucide-react"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"
import { disciplines, students, activities } from "../data/mockData"
import { C, Card, StatCard, Badge, Button, Modal, PageLayout, SectionHeader, Tabs, Avatar, ProgressBar, Alert } from "../components/ui"

interface TeacherDashboardProps { onNavigate: (page: string) => void }

const TURMAS = ["1º A","1º B","2º A","2º B","3º A","3º B"]
const GRADE_DATA = [
  { turma: "1º A", avg: 7.2 }, { turma: "1º B", avg: 6.8 },
  { turma: "2º A", avg: 7.8 }, { turma: "2º B", avg: 8.1 },
  { turma: "3º A", avg: 8.4 }, { turma: "3º B", avg: 7.9 },
]

const EMPTY_FORM = { title: "", discipline: "Matemática", date: "", time: "08:00", description: "", turma: "3º A" }

export default function TeacherDashboard({ onNavigate }: TeacherDashboardProps) {
  const [tab, setTab] = useState("overview")
  const [showCreate, setShowCreate] = useState(false)
  const [createType, setCreateType] = useState<"prova"|"trabalho"|"atividade">("prova")
  const [form, setForm] = useState(EMPTY_FORM)
  const [saveOk, setSaveOk] = useState(false)
  const [searchStudent, setSearchStudent] = useState("")

  const openCreate = (type: "prova"|"trabalho"|"atividade") => {
    setCreateType(type); setForm(EMPTY_FORM); setSaveOk(false); setShowCreate(true)
  }

  const handleCreate = () => {
    setSaveOk(true)
    setTimeout(() => { setSaveOk(false); setShowCreate(false) }, 1400)
  }

  const f = (k: keyof typeof form, v: string) => setForm(p => ({ ...p, [k]: v }))
  const inputStyle: React.CSSProperties = { width: "100%", padding: "9px 12px", borderRadius: 9, border: `1.5px solid ${C.border}`, fontSize: 13, fontFamily: "Poppins", color: C.text, outline: "none" }

  const atRisk = students.filter(s => s.status !== "ok")
  const filteredStudents = students.filter(s => s.name.toLowerCase().includes(searchStudent.toLowerCase()) || s.turma.toLowerCase().includes(searchStudent.toLowerCase()))

  return (
    <PageLayout>
      <SectionHeader
        title="Dashboard — Professor"
        subtitle="Gerencie turmas, atividades e avaliações"
        action={
          <div style={{ display: "flex", gap: 8 }}>
            <Button variant="outline" size="sm" onClick={() => openCreate("atividade")} icon={<Plus size={13} />}>Atividade</Button>
            <Button variant="outline" size="sm" onClick={() => openCreate("trabalho")} icon={<Plus size={13} />}>Trabalho</Button>
            <Button size="sm" onClick={() => openCreate("prova")} icon={<Plus size={13} />}>Nova Prova</Button>
          </div>
        }
      />

      {/* Stats */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 14, marginBottom: 20 }}>
        <StatCard label="Turmas" value="6" sub="em andamento" icon={<Users size={18} />} iconBg="#EFF6FF" iconColor={C.primary} />
        <StatCard label="Alunos" value="186" sub="matriculados" icon={<BookOpen size={18} />} iconBg="#E0F2FE" iconColor={C.secondary} />
        <StatCard label="Atividades" value="42" sub="criadas no bimestre" icon={<ClipboardList size={18} />} iconBg="#F0FDF4" iconColor={C.success} />
        <StatCard label="Provas este mês" value="8" sub="avaliações aplicadas" icon={<FileText size={18} />} iconBg="#FAF5FF" iconColor="#7C3AED" />
      </div>

      {/* Tabs */}
      <div style={{ borderBottom: `1px solid ${C.border}`, marginBottom: 18 }}>
        <Tabs
          active={tab}
          onChange={setTab}
          tabs={[
            { id: "overview",   label: "Visão Geral" },
            { id: "turmas",     label: "Turmas" },
            { id: "alunos",     label: "Alunos" },
            { id: "atividades", label: "Atividades" },
          ]}
        />
      </div>

      {tab === "overview" && (
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18 }}>
          {/* Chart */}
          <Card>
            <SectionHeader title="Média por Turma" subtitle="3º Bimestre 2026" />
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={GRADE_DATA} barSize={28} margin={{ left: -15, right: 4 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" vertical={false} />
                <XAxis dataKey="turma" tick={{ fontSize: 11, fill: "#94A3B8" }} axisLine={false} tickLine={false} />
                <YAxis domain={[0, 10]} tick={{ fontSize: 11, fill: "#94A3B8" }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ borderRadius: 9, border: `1px solid ${C.border}`, fontSize: 12, fontFamily: "Poppins" }} formatter={(v: unknown) => [(v as number).toFixed(1), "Média"]} />
                <Bar dataKey="avg" fill={C.primary} radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </Card>

          {/* Upcoming exams */}
          <Card>
            <SectionHeader title="Próximas Avaliações" action={<Button variant="ghost" size="sm" onClick={() => setTab("atividades")}>Ver todas</Button>} />
            <div>
              {activities.filter(a => a.type === "prova" && a.status === "pendente").slice(0, 5).map(act => (
                <div key={act.id} style={{ display: "flex", alignItems: "center", gap: 12, padding: "11px 0", borderBottom: `1px solid ${C.borderLight}` }}>
                  <div style={{ width: 4, height: 36, borderRadius: 2, background: act.disciplineColor, flexShrink: 0 }} />
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 13, fontWeight: 600, color: C.text }}>{act.title}</div>
                    <div style={{ fontSize: 11, color: C.textMuted, marginTop: 2 }}>{act.discipline} · {new Date(act.date).toLocaleDateString("pt-BR")}</div>
                  </div>
                  <Badge variant="info">3º A</Badge>
                </div>
              ))}
            </div>
          </Card>

          {/* At-risk students */}
          <Card style={{ gridColumn: "1/-1" }}>
            <SectionHeader title="Alunos que Requerem Atenção" subtitle="Baixa frequência ou desempenho abaixo do esperado" />
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12 }}>
              {atRisk.map(s => (
                <div key={s.id} style={{ padding: "14px", borderRadius: 10, border: `1px solid ${s.status === "alert" ? C.dangerBorder : C.warningBorder}`, background: s.status === "alert" ? C.dangerBg : C.warningBg }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
                    <Avatar name={s.name} size={34} color={s.status === "alert" ? C.danger : C.warning} />
                    <div>
                      <div style={{ fontSize: 13, fontWeight: 700, color: C.text }}>{s.name.split(" ")[0]} {s.name.split(" ")[1]}</div>
                      <div style={{ fontSize: 11, color: C.textSec }}>{s.turma}</div>
                    </div>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                    <span style={{ fontSize: 12, color: C.textSec }}>Média</span>
                    <span style={{ fontSize: 13, fontWeight: 700, color: s.avg < 6 ? C.danger : C.warning }}>{s.avg}</span>
                  </div>
                  <ProgressBar value={s.avg} max={10} color={s.avg < 6 ? C.danger : C.warning} />
                  <div style={{ display: "flex", justifyContent: "space-between", marginTop: 8 }}>
                    <span style={{ fontSize: 12, color: C.textSec }}>Frequência</span>
                    <span style={{ fontSize: 12, fontWeight: 600, color: s.attendance < 75 ? C.danger : C.warning }}>{s.attendance}%</span>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      )}

      {tab === "turmas" && (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 16 }}>
          {TURMAS.map((t, i) => {
            const avg = [7.2, 6.8, 7.8, 8.1, 8.4, 7.9][i]
            const freq = [88, 82, 91, 95, 92, 89][i]
            const count = [30, 29, 31, 28, 32, 30][i]
            return (
              <Card key={t} hover onClick={() => setTab("alunos")}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 16 }}>
                  <h3 style={{ margin: 0, fontSize: 17, fontWeight: 700, color: C.text }}>Turma {t}</h3>
                  <Badge variant="info">{count} alunos</Badge>
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 14 }}>
                  <div>
                    <div style={{ fontSize: 11, color: C.textMuted, marginBottom: 3 }}>Média geral</div>
                    <div style={{ fontSize: 22, fontWeight: 800, color: avg >= 7 ? C.success : C.warning }}>{avg.toFixed(1)}</div>
                  </div>
                  <div>
                    <div style={{ fontSize: 11, color: C.textMuted, marginBottom: 3 }}>Frequência</div>
                    <div style={{ fontSize: 22, fontWeight: 800, color: freq >= 85 ? C.success : C.warning }}>{freq}%</div>
                  </div>
                </div>
                <ProgressBar value={avg} max={10} color={avg >= 7 ? C.success : C.warning} />
              </Card>
            )
          })}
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
                <tr key={s.id} style={{ cursor: "pointer" }}>
                  <td>
                    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                      <Avatar name={s.name} size={32} color={s.status === "ok" ? C.primary : s.status === "warning" ? C.warning : C.danger} />
                      <span style={{ fontWeight: 600, color: C.text }}>{s.name}</span>
                    </div>
                  </td>
                  <td><Badge variant="default">{s.turma}</Badge></td>
                  <td><span style={{ fontWeight: 700, color: s.avg >= 7 ? C.success : s.avg >= 5 ? C.warning : C.danger }}>{s.avg}</span></td>
                  <td>
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <div style={{ flex: 1, maxWidth: 80 }}><ProgressBar value={s.attendance} max={100} color={s.attendance >= 85 ? C.success : C.danger} /></div>
                      <span style={{ fontSize: 12, color: C.textSec }}>{s.attendance}%</span>
                    </div>
                  </td>
                  <td><Badge variant={s.status === "ok" ? "success" : s.status === "warning" ? "warning" : "danger"}>{s.status === "ok" ? "Regular" : s.status === "warning" ? "Atenção" : "Crítico"}</Badge></td>
                  <td>
                    <button style={{ background: "none", border: `1px solid ${C.border}`, borderRadius: 7, padding: "5px 10px", cursor: "pointer", color: C.textSec, display: "flex", alignItems: "center", gap: 5, fontSize: 12, fontFamily: "Poppins" }}>
                      <Eye size={13} /> Ver
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      )}

      {tab === "atividades" && (
        <Card padding={0}>
          <div style={{ padding: "14px 16px", borderBottom: `1px solid ${C.border}`, display: "flex", justifyContent: "flex-end" }}>
            <Button size="sm" icon={<Plus size={13} />} onClick={() => openCreate("prova")}>Nova atividade</Button>
          </div>
          <table className="data-table" style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr>
                <th>Título</th>
                <th>Disciplina</th>
                <th>Data</th>
                <th>Tipo</th>
                <th>Status</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {activities.map(act => (
                <tr key={act.id}>
                  <td style={{ fontWeight: 600, color: C.text }}>{act.title}</td>
                  <td>
                    <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
                      <div style={{ width: 8, height: 8, borderRadius: "50%", background: act.disciplineColor }} />
                      {act.discipline}
                    </div>
                  </td>
                  <td style={{ color: C.textSec }}>{new Date(act.date).toLocaleDateString("pt-BR")}</td>
                  <td><Badge variant={act.type === "prova" ? "danger" : act.type === "trabalho" ? "warning" : "info"}>{act.type.charAt(0).toUpperCase() + act.type.slice(1)}</Badge></td>
                  <td><Badge variant={act.status === "entregue" ? "success" : act.status === "atrasado" ? "danger" : "warning"}>{act.status === "pendente" ? "Pendente" : act.status === "entregue" ? "Entregue" : "Atrasado"}</Badge></td>
                  <td>
                    <button onClick={() => openCreate("prova")} style={{ background: "none", border: `1px solid ${C.border}`, borderRadius: 7, padding: "5px 10px", cursor: "pointer", color: C.textSec, display: "flex", alignItems: "center", gap: 5, fontSize: 12, fontFamily: "Poppins" }}>
                      <Pencil size={13} /> Editar
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      )}

      {/* Create modal */}
      <Modal open={showCreate} onClose={() => setShowCreate(false)} title={createType === "prova" ? "Nova Prova" : createType === "trabalho" ? "Novo Trabalho" : "Nova Atividade"} icon={<Plus size={18} />}>
        {saveOk ? (
          <div style={{ textAlign: "center", padding: "24px 0" }}>
            <div style={{ width: 52, height: 52, borderRadius: "50%", background: C.successBg, border: `2px solid ${C.successBorder}`, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 14px", color: C.success }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12"/></svg>
            </div>
            <p style={{ fontWeight: 700, color: C.success, fontSize: 15, margin: 0 }}>Criado com sucesso!</p>
          </div>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <div>
              <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: C.textSec, marginBottom: 5 }}>Título</label>
              <input value={form.title} onChange={e => f("title", e.target.value)} placeholder="Ex: Prova de Geometria Analítica" style={inputStyle} onFocus={e => e.target.style.borderColor = C.primary} onBlur={e => e.target.style.borderColor = C.border} />
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
              <div>
                <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: C.textSec, marginBottom: 5 }}>Data</label>
                <input type="date" value={form.date} onChange={e => f("date", e.target.value)} style={inputStyle} onFocus={e => e.target.style.borderColor = C.primary} onBlur={e => e.target.style.borderColor = C.border} />
              </div>
              <div>
                <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: C.textSec, marginBottom: 5 }}>Turma</label>
                <select value={form.turma} onChange={e => f("turma", e.target.value)} style={inputStyle}>
                  {TURMAS.map(t => <option key={t}>{t}</option>)}
                </select>
              </div>
              <div>
                <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: C.textSec, marginBottom: 5 }}>Disciplina</label>
                <select value={form.discipline} onChange={e => f("discipline", e.target.value)} style={inputStyle}>
                  {disciplines.map(d => <option key={d.id}>{d.name}</option>)}
                </select>
              </div>
              <div>
                <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: C.textSec, marginBottom: 5 }}>Horário</label>
                <input type="time" value={form.time} onChange={e => f("time", e.target.value)} style={inputStyle} onFocus={e => e.target.style.borderColor = C.primary} onBlur={e => e.target.style.borderColor = C.border} />
              </div>
            </div>
            <div>
              <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: C.textSec, marginBottom: 5 }}>Descrição / Conteúdo</label>
              <textarea value={form.description} onChange={e => f("description", e.target.value)} placeholder="Conteúdo abordado, instruções para os alunos..." rows={3} style={{ ...inputStyle, resize: "vertical" }} onFocus={e => e.target.style.borderColor = C.primary} onBlur={e => e.target.style.borderColor = C.border} />
            </div>
            <div style={{ display: "flex", gap: 8, marginTop: 4 }}>
              <Button variant="outline" fullWidth onClick={() => setShowCreate(false)}>Cancelar</Button>
              <Button fullWidth onClick={handleCreate}>Criar</Button>
            </div>
          </div>
        )}
      </Modal>
    </PageLayout>
  )
}
