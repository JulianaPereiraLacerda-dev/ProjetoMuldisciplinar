import { useState } from "react"
import {
  LayoutDashboard, Calendar, MessageSquare, Heart, Bell,
  User, Settings, GraduationCap, Building2, ChevronLeft,
  ChevronRight, LogOut,
} from "lucide-react"
import { C, Avatar } from "./ui"

interface SidebarProps {
  currentPage: string
  onNavigate: (page: string) => void
  userRole: "student" | "teacher" | "coordinator"
  userName: string
  unreadNotifs: number
  onLogout: () => void
}

const studentNav = [
  { id: "dashboard",       label: "Dashboard",          Icon: LayoutDashboard },
  { id: "calendar",        label: "Calendário",          Icon: Calendar },
  { id: "communication",   label: "Comunicação",         Icon: MessageSquare },
  { id: "checkin",         label: "Check-in Emocional",  Icon: Heart },
  { id: "notifications",   label: "Notificações",        Icon: Bell },
  { id: "profile",         label: "Perfil",              Icon: User },
  { id: "settings",        label: "Configurações",       Icon: Settings },
]

const teacherNav = [
  { id: "teacher-dashboard", label: "Dashboard",        Icon: LayoutDashboard },
  { id: "calendar",          label: "Calendário",        Icon: Calendar },
  { id: "communication",     label: "Comunicação",       Icon: MessageSquare },
  { id: "notifications",     label: "Notificações",      Icon: Bell },
  { id: "profile",           label: "Perfil",            Icon: User },
  { id: "settings",          label: "Configurações",     Icon: Settings },
]

const coordinatorNav = [
  { id: "coordinator-dashboard", label: "Dashboard",    Icon: LayoutDashboard },
  { id: "calendar",              label: "Calendário",    Icon: Calendar },
  { id: "communication",         label: "Comunicação",   Icon: MessageSquare },
  { id: "notifications",         label: "Notificações",  Icon: Bell },
  { id: "profile",               label: "Perfil",        Icon: User },
  { id: "settings",              label: "Configurações", Icon: Settings },
]

const ROLES = [
  { id: "student",      label: "Aluno",        dashPage: "dashboard",             Icon: GraduationCap },
  { id: "teacher",      label: "Professor",    dashPage: "teacher-dashboard",     Icon: User },
  { id: "coordinator",  label: "Coordenação",  dashPage: "coordinator-dashboard", Icon: Building2 },
]

export default function Sidebar({ currentPage, onNavigate, userRole, userName, unreadNotifs, onLogout }: SidebarProps) {
  const [collapsed, setCollapsed] = useState(false)
  const nav = userRole === "student" ? studentNav : userRole === "teacher" ? teacherNav : coordinatorNav
  const roleLabel = ROLES.find(r => r.id === userRole)?.label || "Aluno"

  return (
    <aside style={{
      width: collapsed ? 64 : 232,
      minHeight: "100vh", height: "100vh",
      background: "linear-gradient(180deg, #011F4B 0%, #023E8A 100%)",
      display: "flex", flexDirection: "column",
      padding: collapsed ? "16px 10px" : "16px 12px",
      transition: "width 0.2s ease", flexShrink: 0,
      position: "sticky", top: 0, overflow: "hidden",
      borderRight: "1px solid rgba(255,255,255,0.06)",
    }}>

      {/* Logo row */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 24, minHeight: 40 }}>
        {!collapsed && (
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{
              width: 34, height: 34, borderRadius: 9,
              background: "linear-gradient(135deg, #C77DFF 0%, #9F53FF 100%)",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 15, fontWeight: 800, color: "white", flexShrink: 0,
            }}>S</div>
            <div>
              <div style={{ color: "white", fontWeight: 700, fontSize: 14, lineHeight: 1 }}>SIGE</div>
              <div style={{ color: "rgba(255,255,255,0.45)", fontSize: 10, marginTop: 2, whiteSpace: "nowrap" }}>Gestão Escolar</div>
            </div>
          </div>
        )}
        {collapsed && (
          <div style={{ width: 34, height: 34, borderRadius: 9, background: "linear-gradient(135deg, #C77DFF, #9F53FF)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 15, fontWeight: 800, color: "white" }}>S</div>
        )}
        <button
          onClick={() => setCollapsed(!collapsed)}
          style={{ background: "rgba(255,255,255,0.07)", border: "none", borderRadius: 7, padding: 6, cursor: "pointer", color: "rgba(255,255,255,0.55)", display: "flex", flexShrink: 0, transition: "all 0.15s" }}
          onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.background = "rgba(255,255,255,0.14)"; (e.currentTarget as HTMLButtonElement).style.color = "white" }}
          onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.background = "rgba(255,255,255,0.07)"; (e.currentTarget as HTMLButtonElement).style.color = "rgba(255,255,255,0.55)" }}
        >
          {collapsed ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
        </button>
      </div>

      {/* Role switcher */}
      {!collapsed && (
        <div style={{ marginBottom: 20 }}>
          <div style={{ fontSize: 9, color: "rgba(255,255,255,0.35)", marginBottom: 6, textTransform: "uppercase", letterSpacing: 1, paddingLeft: 2 }}>Perfil</div>
          <div style={{ display: "flex", background: "rgba(0,0,0,0.2)", borderRadius: 8, padding: 3, gap: 2 }}>
            {ROLES.map(r => (
              <button
                key={r.id}
                onClick={() => onNavigate(r.dashPage)}
                style={{
                  flex: 1, fontSize: 10, padding: "5px 4px", borderRadius: 6, border: "none",
                  background: userRole === r.id ? "rgba(255,255,255,0.18)" : "transparent",
                  color: userRole === r.id ? "white" : "rgba(255,255,255,0.45)",
                  cursor: "pointer", fontFamily: "Poppins", fontWeight: userRole === r.id ? 600 : 400,
                  transition: "all 0.15s",
                }}
              >
                {r.label}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Divider */}
      <div style={{ height: 1, background: "rgba(255,255,255,0.07)", marginBottom: 12 }} />

      {/* Nav label */}
      {!collapsed && <div style={{ fontSize: 9, color: "rgba(255,255,255,0.35)", marginBottom: 6, textTransform: "uppercase", letterSpacing: 1, paddingLeft: 4 }}>Navegação</div>}

      {/* Navigation */}
      <nav style={{ flex: 1, display: "flex", flexDirection: "column", gap: 2 }}>
        {nav.map(({ id, label, Icon }) => {
          const isActive = currentPage === id
          const hasBadge = id === "notifications" && unreadNotifs > 0
          return (
            <button
              key={id}
              onClick={() => onNavigate(id)}
              title={collapsed ? label : undefined}
              style={{
                display: "flex", alignItems: "center",
                gap: collapsed ? 0 : 10,
                justifyContent: collapsed ? "center" : "flex-start",
                padding: collapsed ? "10px" : "9px 12px",
                borderRadius: 9, border: "none", cursor: "pointer",
                background: isActive ? "rgba(255,255,255,0.14)" : "transparent",
                color: isActive ? "white" : "rgba(255,255,255,0.55)",
                fontFamily: "Poppins", fontSize: 13, fontWeight: isActive ? 600 : 400,
                textAlign: "left", width: "100%", position: "relative",
                transition: "all 0.15s",
                borderLeft: isActive ? "3px solid #C77DFF" : "3px solid transparent",
              }}
              onMouseEnter={e => { if (!isActive) { (e.currentTarget as HTMLButtonElement).style.background = "rgba(255,255,255,0.07)"; (e.currentTarget as HTMLButtonElement).style.color = "rgba(255,255,255,0.85)" } }}
              onMouseLeave={e => { if (!isActive) { (e.currentTarget as HTMLButtonElement).style.background = "transparent"; (e.currentTarget as HTMLButtonElement).style.color = "rgba(255,255,255,0.55)" } }}
            >
              <Icon size={16} style={{ flexShrink: 0 }} />
              {!collapsed && <span style={{ flex: 1 }}>{label}</span>}
              {!collapsed && hasBadge && (
                <span style={{ background: "#EF4444", color: "white", fontSize: 10, fontWeight: 700, borderRadius: 20, padding: "1px 6px", minWidth: 18, textAlign: "center" }}>
                  {unreadNotifs}
                </span>
              )}
              {collapsed && hasBadge && (
                <span style={{ position: "absolute", top: 5, right: 5, width: 7, height: 7, background: "#EF4444", borderRadius: "50%" }} />
              )}
            </button>
          )
        })}
      </nav>

      {/* Divider */}
      <div style={{ height: 1, background: "rgba(255,255,255,0.07)", margin: "12px 0" }} />

      {/* User profile */}
      <div
        onClick={() => onNavigate("profile")}
        style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 8px", borderRadius: 9, cursor: "pointer", transition: "all 0.15s" }}
        onMouseEnter={e => (e.currentTarget as HTMLDivElement).style.background = "rgba(255,255,255,0.08)"}
        onMouseLeave={e => (e.currentTarget as HTMLDivElement).style.background = "transparent"}
      >
        <Avatar name={userName} size={30} color="#C77DFF" />
        {!collapsed && (
          <>
            <div style={{ flex: 1, overflow: "hidden" }}>
              <div style={{ color: "white", fontSize: 12, fontWeight: 600, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                {userName.split(" ").slice(0, 2).join(" ")}
              </div>
              <div style={{ color: "rgba(255,255,255,0.4)", fontSize: 10, marginTop: 1 }}>{roleLabel}</div>
            </div>
            <button
              onClick={e => { e.stopPropagation(); onLogout() }}
              title="Sair"
              style={{ background: "none", border: "none", cursor: "pointer", color: "rgba(255,255,255,0.35)", padding: 4, borderRadius: 6, display: "flex", transition: "all 0.15s" }}
              onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.color = "#EF4444"; (e.currentTarget as HTMLButtonElement).style.background = "rgba(239,68,68,0.12)" }}
              onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.color = "rgba(255,255,255,0.35)"; (e.currentTarget as HTMLButtonElement).style.background = "none" }}
            >
              <LogOut size={14} />
            </button>
          </>
        )}
      </div>
    </aside>
  )
}
