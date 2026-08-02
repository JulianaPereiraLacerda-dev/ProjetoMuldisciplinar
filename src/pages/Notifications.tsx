import { useState } from "react"
import { Bell, BellOff, CheckCircle, AlertTriangle, Info, X, Check } from "lucide-react"
import { notifications as initialNotifs } from "../data/mockData"
import { C, Card, Badge, Button, PageLayout, SectionHeader, EmptyState } from "../components/ui"

const TYPE_ICON: Record<string, React.ReactNode> = {
  alert:   <AlertTriangle size={16} />,
  success: <CheckCircle size={16} />,
  error:   <AlertTriangle size={16} />,
  info:    <Info size={16} />,
}
const TYPE_COLORS: Record<string, { bg: string; color: string }> = {
  alert:   { bg: "#FFFBEB", color: "#D97706" },
  success: { bg: "#F0FDF4", color: "#16A34A" },
  error:   { bg: "#FEF2F2", color: "#DC2626" },
  info:    { bg: "#EFF6FF", color: "#0369A1" },
}

export default function Notifications() {
  const [notifs, setNotifs] = useState(initialNotifs)
  const [filter, setFilter] = useState<"all"|"unread">("all")

  const markRead = (id: number) => setNotifs(p => p.map(n => n.id === id ? { ...n, read: true } : n))
  const markAllRead = () => setNotifs(p => p.map(n => ({ ...n, read: true })))
  const dismiss = (id: number) => setNotifs(p => p.filter(n => n.id !== id))

  const filtered = filter === "unread" ? notifs.filter(n => !n.read) : notifs
  const unread = notifs.filter(n => !n.read).length

  return (
    <PageLayout>
      <SectionHeader
        title="Notificações"
        subtitle={unread > 0 ? `${unread} não lida${unread > 1 ? "s" : ""}` : "Tudo em dia"}
        action={
          unread > 0 ? (
            <Button variant="outline" size="sm" icon={<Check size={13} />} onClick={markAllRead}>
              Marcar todas como lidas
            </Button>
          ) : undefined
        }
      />

      {/* Filter tabs */}
      <div style={{ display: "flex", gap: 0, borderBottom: `1px solid ${C.border}`, marginBottom: 18 }}>
        {(["all", "unread"] as const).map(f => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            style={{ padding: "9px 18px", background: "none", border: "none", cursor: "pointer", color: filter === f ? C.primary : C.textSec, fontWeight: filter === f ? 700 : 400, borderBottom: `2px solid ${filter === f ? C.primary : "transparent"}`, fontSize: 13, fontFamily: "Poppins", marginBottom: -1 }}
          >
            {f === "all" ? `Todas (${notifs.length})` : `Não lidas (${unread})`}
          </button>
        ))}
      </div>

      {/* List */}
      {filtered.length === 0 ? (
        <Card>
          <EmptyState
            icon={<BellOff size={24} />}
            title="Nenhuma notificação"
            description="Você está em dia com tudo!"
          />
        </Card>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {filtered.map(n => {
            const tc = TYPE_COLORS[n.type] || TYPE_COLORS.info
            return (
              <div
                key={n.id}
                onClick={() => markRead(n.id)}
                style={{
                  display: "flex", gap: 14, padding: "14px 16px",
                  borderRadius: 12, cursor: "pointer",
                  background: n.read ? "white" : tc.bg,
                  border: `1px solid ${n.read ? C.border : tc.color + "30"}`,
                  transition: "all 0.15s", position: "relative",
                  boxShadow: n.read ? "none" : "0 1px 3px rgba(0,0,0,0.04)",
                }}
                onMouseEnter={e => (e.currentTarget as HTMLDivElement).style.transform = "translateX(2px)"}
                onMouseLeave={e => (e.currentTarget as HTMLDivElement).style.transform = "none"}
              >
                {/* Unread dot */}
                {!n.read && <div style={{ position: "absolute", top: 14, right: 14, width: 7, height: 7, borderRadius: "50%", background: C.primary }} />}

                {/* Icon */}
                <div style={{ width: 40, height: 40, borderRadius: 10, background: tc.bg, border: `1px solid ${tc.color}20`, display: "flex", alignItems: "center", justifyContent: "center", color: tc.color, flexShrink: 0 }}>
                  {TYPE_ICON[n.type]}
                </div>

                {/* Content */}
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 8 }}>
                    <span style={{ fontSize: 13, fontWeight: n.read ? 500 : 700, color: C.text, lineHeight: 1.3 }}>{n.title}</span>
                    <span style={{ fontSize: 11, color: C.textMuted, flexShrink: 0 }}>{n.time}</span>
                  </div>
                  <p style={{ margin: "4px 0 0", fontSize: 12, color: C.textSec, lineHeight: 1.5 }}>{n.message}</p>
                </div>

                {/* Dismiss */}
                <button
                  onClick={e => { e.stopPropagation(); dismiss(n.id) }}
                  style={{ background: "none", border: "none", cursor: "pointer", color: C.textMuted, padding: 4, borderRadius: 6, display: "flex", alignItems: "flex-start", flexShrink: 0, transition: "all 0.15s" }}
                  onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.background = C.dangerBg; (e.currentTarget as HTMLButtonElement).style.color = C.danger }}
                  onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.background = "none"; (e.currentTarget as HTMLButtonElement).style.color = C.textMuted }}
                >
                  <X size={14} />
                </button>
              </div>
            )
          })}
        </div>
      )}
    </PageLayout>
  )
}
