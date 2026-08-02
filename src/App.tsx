import { useState } from "react"
import { Bell, LogOut, ChevronRight } from "lucide-react"
import Splash from "./pages/Splash"
import Login from "./pages/Login"
import ForgotPassword from "./pages/ForgotPassword"
import Sidebar from "./components/Sidebar"
import StudentDashboard from "./pages/StudentDashboard"
import CalendarPage from "./pages/CalendarPage"
import Communication from "./pages/Communication"
import EmotionalCheckin from "./pages/EmotionalCheckin"
import Profile from "./pages/Profile"
import Settings from "./pages/Settings"
import Notifications from "./pages/Notifications"
import TeacherDashboard from "./pages/TeacherDashboard"
import CoordinatorDashboard from "./pages/CoordinatorDashboard"
import { activities as initialActivities, Activity, notifications as initialNotifs, currentUser } from "./data/mockData"
import { C } from "./components/ui"

type Screen =
  | "splash" | "login" | "forgot"
  | "dashboard" | "calendar" | "communication" | "checkin" | "profile" | "settings" | "notifications"
  | "teacher-dashboard" | "coordinator-dashboard"

type UserRole = "student" | "teacher" | "coordinator"

const PAGE_LABELS: Partial<Record<Screen, string[]>> = {
  dashboard:              ["Dashboard", "Aluno"],
  calendar:               ["Calendário"],
  communication:          ["Comunicação"],
  checkin:                ["Check-in Emocional"],
  profile:                ["Perfil"],
  settings:               ["Configurações"],
  notifications:          ["Notificações"],
  "teacher-dashboard":    ["Dashboard", "Professor"],
  "coordinator-dashboard":["Dashboard", "Coordenação"],
}

export default function App() {
  const [screen, setScreen] = useState<Screen>("splash")
  const [userRole, setUserRole] = useState<UserRole>("student")
  const [userName, setUserName] = useState(currentUser.name)
  const [activityList, setActivityList] = useState<Activity[]>(initialActivities)
  const [notifList] = useState(initialNotifs)

  const unreadNotifs = notifList.filter(n => !n.read).length

  const handleNavigate = (page: string) => {
    setScreen(page as Screen)
    if (page === "teacher-dashboard") setUserRole("teacher")
    else if (page === "coordinator-dashboard") setUserRole("coordinator")
    else if (page === "dashboard") setUserRole("student")
  }

  const handleLogout = () => {
    setScreen("login")
    setUserRole("student")
  }

  const handleAddActivity = (act: Omit<Activity, "id">) => {
    setActivityList(prev => [{ ...act, id: Date.now() }, ...prev])
  }

  const handleDeleteActivity = (id: number) => {
    setActivityList(prev => prev.filter(a => a.id !== id))
  }

  if (screen === "splash") return <Splash onDone={() => setScreen("login")} />
  if (screen === "login")  return <Login onLogin={() => setScreen("dashboard")} onForgot={() => setScreen("forgot")} />
  if (screen === "forgot") return <ForgotPassword onBack={() => setScreen("login")} />

  const isFullWidth = screen === "communication"
  const breadcrumbs = PAGE_LABELS[screen] || []

  const renderContent = () => {
    switch (screen) {
      case "dashboard":             return <StudentDashboard onNavigate={handleNavigate} userName={userName} />
      case "calendar":              return <CalendarPage activityList={activityList} onNavigate={handleNavigate} onAddActivity={handleAddActivity} onDeleteActivity={handleDeleteActivity} />
      case "communication":         return <Communication />
      case "checkin":               return <EmotionalCheckin />
      case "profile":               return <Profile userName={userName} onUpdateName={setUserName} />
      case "settings":              return <Settings />
      case "notifications":         return <Notifications />
      case "teacher-dashboard":     return <TeacherDashboard onNavigate={handleNavigate} />
      case "coordinator-dashboard": return <CoordinatorDashboard onNavigate={handleNavigate} />
      default:                      return <StudentDashboard onNavigate={handleNavigate} userName={userName} />
    }
  }

  return (
    <div style={{ display: "flex", minHeight: "100vh", background: C.bg }}>
      <Sidebar
        currentPage={screen}
        onNavigate={handleNavigate}
        userRole={userRole}
        userName={userName}
        unreadNotifs={unreadNotifs}
        onLogout={handleLogout}
      />

      <main style={{ flex: 1, display: "flex", flexDirection: "column", height: "100vh", overflow: "hidden" }}>
        {/* Top bar */}
        <header style={{
          background: "white", borderBottom: `1px solid ${C.border}`,
          padding: "0 24px", height: 52, display: "flex", alignItems: "center",
          justifyContent: "space-between", flexShrink: 0,
          boxShadow: "0 1px 0 rgba(0,0,0,0.04)",
        }}>
          {/* Breadcrumb */}
          <nav style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <span style={{ fontSize: 12, color: C.textMuted, cursor: "pointer" }} onClick={() => handleNavigate("dashboard")}>SIGE</span>
            {breadcrumbs.map((b, i) => (
              <span key={i} style={{ display: "flex", alignItems: "center", gap: 6 }}>
                <ChevronRight size={12} color={C.textMuted} />
                <span style={{ fontSize: 13, color: i === breadcrumbs.length - 1 ? C.text : C.textSec, fontWeight: i === breadcrumbs.length - 1 ? 600 : 400 }}>{b}</span>
              </span>
            ))}
          </nav>

          {/* Right controls */}
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            {/* Status */}
            <div style={{ display: "flex", alignItems: "center", gap: 6, padding: "5px 10px", background: C.successBg, borderRadius: 20, border: `1px solid ${C.successBorder}` }}>
              <div style={{ width: 6, height: 6, borderRadius: "50%", background: C.success }} className="pulse-dot" />
              <span style={{ fontSize: 11, fontWeight: 500, color: C.success }}>Sistema online</span>
            </div>

            {/* Notifications */}
            <button
              onClick={() => setScreen("notifications")}
              style={{ position: "relative", background: "none", border: `1px solid ${C.border}`, borderRadius: 8, padding: "6px 10px", cursor: "pointer", color: C.textSec, display: "flex", alignItems: "center", transition: "all 0.15s" }}
              onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.borderColor = "#CBD5E1"; (e.currentTarget as HTMLButtonElement).style.color = C.text }}
              onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.borderColor = C.border; (e.currentTarget as HTMLButtonElement).style.color = C.textSec }}
            >
              <Bell size={15} />
              {unreadNotifs > 0 && (
                <span style={{ position: "absolute", top: -5, right: -5, width: 17, height: 17, background: C.danger, borderRadius: "50%", color: "white", fontSize: 9, fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center", border: "2px solid white" }}>
                  {unreadNotifs}
                </span>
              )}
            </button>

            {/* Logout */}
            <button
              onClick={handleLogout}
              style={{ display: "flex", alignItems: "center", gap: 6, background: "none", border: `1px solid ${C.border}`, borderRadius: 8, padding: "6px 12px", cursor: "pointer", color: C.textSec, fontSize: 12, fontWeight: 500, fontFamily: "Poppins", transition: "all 0.15s" }}
              onMouseEnter={e => { const b = e.currentTarget as HTMLButtonElement; b.style.borderColor = C.dangerBorder; b.style.color = C.danger; b.style.background = C.dangerBg }}
              onMouseLeave={e => { const b = e.currentTarget as HTMLButtonElement; b.style.borderColor = C.border; b.style.color = C.textSec; b.style.background = "none" }}
            >
              <LogOut size={14} /> Sair
            </button>
          </div>
        </header>

        {/* Page content */}
        <div style={{ flex: 1, overflow: isFullWidth ? "hidden" : "auto" }}>
          {renderContent()}
        </div>
      </main>
    </div>
  )
}
