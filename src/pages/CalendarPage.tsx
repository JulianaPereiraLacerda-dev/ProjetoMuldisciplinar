import { useState } from "react"
import { ChevronLeft, ChevronRight, Plus, Filter, LayoutGrid, AlignLeft, Pencil, Trash2, Eye, X, BookOpen, FileText, ClipboardList, CalendarDays } from "lucide-react"
import { disciplines, Activity } from "../data/mockData"
import { C, Card, Badge, Button, Modal, PageLayout, SectionHeader, Select } from "../components/ui"

interface CalendarPageProps {
  onNavigate: (page: string, data?: Activity) => void
  activityList: Activity[]
  onAddActivity: (act: Omit<Activity, "id">) => void
  onDeleteActivity: (id: number) => void
}

const MONTHS = ["Janeiro","Fevereiro","Março","Abril","Maio","Junho","Julho","Agosto","Setembro","Outubro","Novembro","Dezembro"]
const DAYS_ABBR = ["Dom","Seg","Ter","Qua","Qui","Sex","Sáb"]
const TYPE_ICONS: Record<string, React.ReactNode> = {
  prova: <BookOpen size={13} />,
  trabalho: <FileText size={13} />,
  atividade: <ClipboardList size={13} />,
  evento: <CalendarDays size={13} />,
}
const TYPE_COLORS: Record<string, string> = { prova: "#DC2626", trabalho: "#D97706", atividade: "#0369A1", evento: "#16A34A" }
const STATUS_BADGE: Record<string, "success"|"warning"|"danger"> = { entregue: "success", pendente: "warning", atrasado: "danger" }

const EMPTY_FORM = { title: "", discipline: "Matemática", type: "atividade" as Activity["type"], date: "", time: "08:00", description: "", weight: "5" }

export default function CalendarPage({ activityList, onAddActivity, onDeleteActivity }: CalendarPageProps) {
  const today = new Date()
  const [view, setView] = useState<"month"|"list">("month")
  const [currentDate, setCurrentDate] = useState(new Date(2026, 7, 1))
  const [filterDisc, setFilterDisc] = useState("all")
  const [filterType, setFilterType] = useState("all")
  const [showAdd, setShowAdd] = useState(false)
  const [viewAct, setViewAct] = useState<Activity | null>(null)
  const [editAct, setEditAct] = useState<Activity | null>(null)
  const [delAct, setDelAct] = useState<Activity | null>(null)
  const [form, setForm] = useState(EMPTY_FORM)
  const [saveOk, setSaveOk] = useState(false)

  const year = currentDate.getFullYear()
  const month = currentDate.getMonth()
  const firstDay = new Date(year, month, 1).getDay()
  const daysInMonth = new Date(year, month + 1, 0).getDate()
  const cells: (number | null)[] = [...Array(firstDay).fill(null), ...Array.from({ length: daysInMonth }, (_, i) => i + 1)]

  const filtered = activityList.filter(a => {
    return (filterDisc === "all" || a.discipline === filterDisc) && (filterType === "all" || a.type === filterType)
  })

  const activitiesOn = (day: number | null) => {
    if (!day) return []
    const ds = `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`
    return filtered.filter(a => a.date === ds)
  }

  const resetAndClose = () => { setShowAdd(false); setEditAct(null); setForm(EMPTY_FORM); setSaveOk(false) }

  const openAdd = (date?: string) => {
    setEditAct(null)
    setForm(date ? { ...EMPTY_FORM, date } : EMPTY_FORM)
    setSaveOk(false)
    setShowAdd(true)
  }

  const openEdit = (act: Activity) => {
    setEditAct(act)
    setForm({ title: act.title, discipline: act.discipline, type: act.type, date: act.date, time: act.time || "08:00", description: act.description, weight: String(act.weight || 5) })
    setSaveOk(false)
    setViewAct(null)
    setShowAdd(true)
  }

  const handleSave = () => {
    if (!form.title || !form.date) return
    const disc = disciplines.find(d => d.name === form.discipline)
    onAddActivity({ title: form.title, discipline: form.discipline, disciplineColor: disc?.color || C.primary, type: form.type, date: form.date, time: form.time, description: form.description, status: "pendente", weight: Number(form.weight) })
    setSaveOk(true)
    setTimeout(resetAndClose, 1200)
  }

  const handleDelete = () => {
    if (delAct) { onDeleteActivity(delAct.id); setDelAct(null); setViewAct(null) }
  }

  const f = (key: keyof typeof form, val: string) => setForm(p => ({ ...p, [key]: val }))

  const inputStyle: React.CSSProperties = { width: "100%", padding: "9px 12px", borderRadius: 9, border: `1.5px solid ${C.border}`, fontSize: 13, fontFamily: "Poppins", color: C.text, outline: "none" }

  return (
    <PageLayout>
      {/* Header */}
      <SectionHeader
        title="Calendário Escolar"
        subtitle="Gerencie provas, trabalhos e atividades"
        action={<Button icon={<Plus size={14} />} onClick={() => openAdd()}>Adicionar</Button>}
      />

      {/* Toolbar */}
      <div style={{ display: "flex", gap: 10, marginBottom: 18, alignItems: "center", flexWrap: "wrap" }}>
        <select value={filterDisc} onChange={e => setFilterDisc(e.target.value)} style={{ padding: "7px 12px", borderRadius: 8, border: `1px solid ${C.border}`, fontSize: 12, fontFamily: "Poppins", color: C.textSec }}>
          <option value="all">Todas as disciplinas</option>
          {disciplines.map(d => <option key={d.id} value={d.name}>{d.name}</option>)}
        </select>
        <select value={filterType} onChange={e => setFilterType(e.target.value)} style={{ padding: "7px 12px", borderRadius: 8, border: `1px solid ${C.border}`, fontSize: 12, fontFamily: "Poppins", color: C.textSec }}>
          <option value="all">Todos os tipos</option>
          <option value="prova">Provas</option>
          <option value="trabalho">Trabalhos</option>
          <option value="atividade">Atividades</option>
          <option value="evento">Eventos</option>
        </select>

        <div style={{ marginLeft: "auto", display: "flex", background: C.surfaceAlt, borderRadius: 8, padding: 3, gap: 2, border: `1px solid ${C.border}` }}>
          {([["month", <LayoutGrid size={14}/>], ["list", <AlignLeft size={14}/>]] as const).map(([v, icon]) => (
            <button key={v} onClick={() => setView(v)} style={{ display: "flex", alignItems: "center", gap: 5, padding: "6px 12px", borderRadius: 6, border: "none", cursor: "pointer", background: view === v ? "white" : "transparent", color: view === v ? C.primary : C.textSec, fontSize: 12, fontWeight: view === v ? 600 : 400, fontFamily: "Poppins", boxShadow: view === v ? "0 1px 4px rgba(0,0,0,0.06)" : "none" }}>
              {icon}{v === "month" ? "Mês" : "Lista"}
            </button>
          ))}
        </div>
      </div>

      {/* Calendar card */}
      <Card padding={0} style={{ overflow: "hidden" }}>
        {/* Month nav */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "14px 20px", borderBottom: `1px solid ${C.border}` }}>
          <button onClick={() => setCurrentDate(new Date(year, month - 1, 1))} style={{ background: C.surfaceAlt, border: `1px solid ${C.border}`, borderRadius: 7, padding: "5px 10px", cursor: "pointer", color: C.textSec, display: "flex" }}>
            <ChevronLeft size={16} />
          </button>
          <h3 style={{ margin: 0, fontSize: 15, fontWeight: 700, color: C.text }}>{MONTHS[month]} {year}</h3>
          <button onClick={() => setCurrentDate(new Date(year, month + 1, 1))} style={{ background: C.surfaceAlt, border: `1px solid ${C.border}`, borderRadius: 7, padding: "5px 10px", cursor: "pointer", color: C.textSec, display: "flex" }}>
            <ChevronRight size={16} />
          </button>
        </div>

        {view === "month" && (
          <>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(7,1fr)", background: C.surfaceAlt, borderBottom: `1px solid ${C.border}` }}>
              {DAYS_ABBR.map(d => <div key={d} style={{ padding: "9px 0", textAlign: "center", fontSize: 11, fontWeight: 600, color: C.textMuted }}>{d}</div>)}
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(7,1fr)" }}>
              {cells.map((day, i) => {
                const isToday = day === today.getDate() && month === today.getMonth() && year === today.getFullYear()
                const dayActs = activitiesOn(day)
                const dateStr = day ? `${year}-${String(month+1).padStart(2,"0")}-${String(day).padStart(2,"0")}` : ""
                return (
                  <div
                    key={i}
                    onClick={() => { if (day) dayActs.length === 0 ? openAdd(dateStr) : setViewAct(dayActs[0]) }}
                    style={{ minHeight: 88, padding: "7px 6px", borderRight: `1px solid ${C.borderLight}`, borderBottom: `1px solid ${C.borderLight}`, cursor: day ? "pointer" : "default", background: isToday ? "#EFF6FF" : "white", transition: "background 0.1s" }}
                    onMouseEnter={e => { if (day) (e.currentTarget as HTMLDivElement).style.background = isToday ? "#E0EFFE" : C.surfaceAlt }}
                    onMouseLeave={e => { if (day) (e.currentTarget as HTMLDivElement).style.background = isToday ? "#EFF6FF" : "white" }}
                  >
                    {day && (
                      <>
                        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 5 }}>
                          <span style={{ width: 24, height: 24, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", background: isToday ? C.primary : "transparent", color: isToday ? "white" : C.textSec, fontSize: 12, fontWeight: isToday ? 700 : 400 }}>{day}</span>
                          {dayActs.length === 0 && <Plus size={11} color={C.textMuted} />}
                        </div>
                        {dayActs.slice(0, 2).map(act => (
                          <div
                            key={act.id}
                            onClick={e => { e.stopPropagation(); setViewAct(act) }}
                            style={{ display: "flex", alignItems: "center", gap: 4, background: act.disciplineColor + "14", borderLeft: `2px solid ${act.disciplineColor}`, borderRadius: "0 4px 4px 0", padding: "2px 5px", marginBottom: 3, cursor: "pointer" }}
                          >
                            <span style={{ color: act.disciplineColor }}>{TYPE_ICONS[act.type]}</span>
                            <span style={{ fontSize: 10, fontWeight: 500, color: C.text, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{act.title}</span>
                          </div>
                        ))}
                        {dayActs.length > 2 && <div style={{ fontSize: 10, color: C.textMuted, paddingLeft: 4 }}>+{dayActs.length - 2} mais</div>}
                      </>
                    )}
                  </div>
                )
              })}
            </div>
          </>
        )}

        {view === "list" && (
          <div>
            {filtered.length === 0 ? (
              <div style={{ padding: "48px 0", textAlign: "center", color: C.textMuted, fontSize: 13 }}>Nenhuma atividade encontrada para os filtros selecionados.</div>
            ) : filtered.map(act => (
              <div key={act.id} style={{ display: "flex", alignItems: "center", gap: 14, padding: "13px 20px", borderBottom: `1px solid ${C.borderLight}`, cursor: "pointer", transition: "background 0.1s" }}
                onMouseEnter={e => (e.currentTarget as HTMLDivElement).style.background = C.surfaceAlt}
                onMouseLeave={e => (e.currentTarget as HTMLDivElement).style.background = "white"}
                onClick={() => setViewAct(act)}
              >
                <div style={{ width: 4, height: 40, borderRadius: 2, background: act.disciplineColor, flexShrink: 0 }} />
                <div style={{ width: 36, height: 36, borderRadius: 8, background: act.disciplineColor + "14", display: "flex", alignItems: "center", justifyContent: "center", color: act.disciplineColor, flexShrink: 0 }}>
                  {TYPE_ICONS[act.type]}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 13, fontWeight: 600, color: C.text }}>{act.title}</div>
                  <div style={{ fontSize: 11, color: C.textMuted, marginTop: 2 }}>{act.discipline} · {new Date(act.date).toLocaleDateString("pt-BR")} {act.time && `às ${act.time}`}</div>
                </div>
                <Badge variant={STATUS_BADGE[act.status] || "default"}>{act.status === "pendente" ? "Pendente" : act.status === "entregue" ? "Entregue" : "Atrasado"}</Badge>
                <div style={{ display: "flex", gap: 6 }}>
                  <button onClick={e => { e.stopPropagation(); openEdit(act) }} style={{ background: C.infoBg, border: "none", borderRadius: 7, padding: "6px 8px", cursor: "pointer", color: C.info, display: "flex" }}>
                    <Pencil size={13} />
                  </button>
                  <button onClick={e => { e.stopPropagation(); setDelAct(act) }} style={{ background: C.dangerBg, border: "none", borderRadius: 7, padding: "6px 8px", cursor: "pointer", color: C.danger, display: "flex" }}>
                    <Trash2 size={13} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </Card>

      {/* Add/Edit modal */}
      <Modal open={showAdd} onClose={resetAndClose} title={editAct ? "Editar Atividade" : "Nova Atividade"} icon={<Plus size={18} />}>
        {saveOk ? (
          <div style={{ textAlign: "center", padding: "24px 0" }}>
            <div style={{ width: 52, height: 52, borderRadius: "50%", background: C.successBg, border: `2px solid ${C.successBorder}`, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 14px" }}>
              <CheckSquareIcon />
            </div>
            <p style={{ fontWeight: 700, color: C.success, fontSize: 15, margin: "0 0 4px" }}>Atividade salva!</p>
            <p style={{ color: C.textSec, fontSize: 13, margin: 0 }}>Ela já aparece no calendário e no dashboard.</p>
          </div>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <div>
              <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: C.textSec, marginBottom: 5 }}>Título <span style={{ color: C.danger }}>*</span></label>
              <input value={form.title} onChange={e => f("title", e.target.value)} placeholder="Ex: Prova de Cálculo Diferencial" style={inputStyle} onFocus={e => e.target.style.borderColor = C.primary} onBlur={e => e.target.style.borderColor = C.border} />
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
              <div>
                <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: C.textSec, marginBottom: 5 }}>Data <span style={{ color: C.danger }}>*</span></label>
                <input type="date" value={form.date} onChange={e => f("date", e.target.value)} style={inputStyle} onFocus={e => e.target.style.borderColor = C.primary} onBlur={e => e.target.style.borderColor = C.border} />
              </div>
              <div>
                <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: C.textSec, marginBottom: 5 }}>Horário</label>
                <input type="time" value={form.time} onChange={e => f("time", e.target.value)} style={inputStyle} onFocus={e => e.target.style.borderColor = C.primary} onBlur={e => e.target.style.borderColor = C.border} />
              </div>
              <div>
                <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: C.textSec, marginBottom: 5 }}>Disciplina</label>
                <select value={form.discipline} onChange={e => f("discipline", e.target.value)} style={inputStyle}>
                  {disciplines.map(d => <option key={d.id}>{d.name}</option>)}
                </select>
              </div>
              <div>
                <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: C.textSec, marginBottom: 5 }}>Tipo</label>
                <select value={form.type} onChange={e => f("type", e.target.value as Activity["type"])} style={inputStyle}>
                  <option value="prova">Prova</option>
                  <option value="trabalho">Trabalho</option>
                  <option value="atividade">Atividade</option>
                  <option value="evento">Evento</option>
                </select>
              </div>
            </div>
            <div>
              <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: C.textSec, marginBottom: 5 }}>Descrição</label>
              <textarea value={form.description} onChange={e => f("description", e.target.value)} placeholder="Conteúdo, instruções e observações..." rows={3} style={{ ...inputStyle, resize: "vertical" }} onFocus={e => e.target.style.borderColor = C.primary} onBlur={e => e.target.style.borderColor = C.border} />
            </div>
            <div style={{ display: "flex", gap: 8, marginTop: 4 }}>
              <Button variant="outline" fullWidth onClick={resetAndClose}>Cancelar</Button>
              <Button fullWidth onClick={handleSave} disabled={!form.title || !form.date}>
                {editAct ? "Salvar alterações" : "Adicionar atividade"}
              </Button>
            </div>
          </div>
        )}
      </Modal>

      {/* View modal */}
      <Modal open={!!viewAct} onClose={() => setViewAct(null)} title="Detalhes da Atividade" icon={<Eye size={18} />} width={460}>
        {viewAct && (
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 20, padding: "12px 14px", background: C.surfaceAlt, borderRadius: 10 }}>
              <div style={{ width: 40, height: 40, borderRadius: 10, background: viewAct.disciplineColor + "18", display: "flex", alignItems: "center", justifyContent: "center", color: viewAct.disciplineColor }}>{TYPE_ICONS[viewAct.type]}</div>
              <div>
                <div style={{ fontSize: 15, fontWeight: 700, color: C.text }}>{viewAct.title}</div>
                <div style={{ fontSize: 12, color: C.textSec, marginTop: 2 }}>{viewAct.discipline}</div>
              </div>
              <Badge variant={STATUS_BADGE[viewAct.status] || "default"} size="md" >{viewAct.status}</Badge>
            </div>
            {[
              { label: "Data", value: new Date(viewAct.date).toLocaleDateString("pt-BR", { weekday: "long", day: "numeric", month: "long" }) },
              { label: "Horário", value: viewAct.time || "—" },
              { label: "Tipo", value: viewAct.type.charAt(0).toUpperCase() + viewAct.type.slice(1) },
              { label: "Descrição", value: viewAct.description || "Sem descrição." },
            ].map(item => (
              <div key={item.label} style={{ marginBottom: 14 }}>
                <div style={{ fontSize: 11, fontWeight: 600, color: C.textMuted, textTransform: "uppercase", letterSpacing: 0.5, marginBottom: 2 }}>{item.label}</div>
                <div style={{ fontSize: 13, color: C.text, lineHeight: 1.6 }}>{item.value}</div>
              </div>
            ))}
            <div style={{ display: "flex", gap: 8, marginTop: 20 }}>
              <Button variant="outline" size="sm" icon={<Trash2 size={13} />} onClick={() => { setDelAct(viewAct); setViewAct(null) }} style={{ borderColor: C.dangerBorder, color: C.danger }}>Excluir</Button>
              <Button size="sm" icon={<Pencil size={13} />} fullWidth onClick={() => openEdit(viewAct)}>Editar</Button>
            </div>
          </div>
        )}
      </Modal>

      {/* Delete confirm */}
      <Modal open={!!delAct} onClose={() => setDelAct(null)} title="Confirmar exclusão" width={380}>
        {delAct && (
          <div style={{ textAlign: "center" }}>
            <div style={{ width: 48, height: 48, borderRadius: "50%", background: C.dangerBg, border: `1px solid ${C.dangerBorder}`, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 14px", color: C.danger }}>
              <Trash2 size={22} />
            </div>
            <p style={{ fontWeight: 600, color: C.text, fontSize: 15, margin: "0 0 8px" }}>Excluir atividade?</p>
            <p style={{ color: C.textSec, fontSize: 13, margin: "0 0 24px", lineHeight: 1.6 }}>
              Tem certeza que deseja excluir <strong>"{delAct.title}"</strong>? Esta ação não pode ser desfeita.
            </p>
            <div style={{ display: "flex", gap: 8 }}>
              <Button variant="outline" fullWidth onClick={() => setDelAct(null)}>Cancelar</Button>
              <Button variant="danger" fullWidth onClick={handleDelete}>Excluir</Button>
            </div>
          </div>
        )}
      </Modal>
    </PageLayout>
  )
}

function CheckSquareIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#16A34A" strokeWidth="2.5">
      <polyline points="20 6 9 17 4 12"/>
    </svg>
  )
}
