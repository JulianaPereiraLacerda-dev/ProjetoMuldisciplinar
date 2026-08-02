import { useState, useRef, useEffect } from "react"
import { Send, Paperclip, Search, Hash, Users, Megaphone, BookOpen, ChevronRight } from "lucide-react"
import { chatChannels, chatMessages } from "../data/mockData"
import { C, Avatar } from "../components/ui"

const CHANNEL_ICONS: Record<number, React.ReactNode> = {
  1: <Users size={15} />,
  2: <Megaphone size={15} />,
  3: <Hash size={15} />,
  4: <Megaphone size={15} />,
  5: <BookOpen size={15} />,
  6: <BookOpen size={15} />,
}

const AVATAR_COLORS: Record<string, string> = {
  CM: "#023E8A", PA: "#7C3AED", AB: "#16A34A", PH: "#D97706",
  MS: "#0077B6", AL: "#DC2626", SG: "#023E8A", LF: "#023E8A",
}

export default function Communication() {
  const [activeChannel, setActiveChannel] = useState(1)
  const [message, setMessage] = useState("")
  const [messages, setMessages] = useState(chatMessages)
  const [search, setSearch] = useState("")
  const endRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [activeChannel, messages])

  const currentChannel = chatChannels.find(c => c.id === activeChannel)
  const currentMessages = messages[activeChannel] || []

  const handleSend = () => {
    if (!message.trim()) return
    setMessages(prev => ({
      ...prev,
      [activeChannel]: [...(prev[activeChannel] || []), {
        id: Date.now(), sender: "Juliana Pereira", avatar: "LF",
        content: message.trim(),
        time: new Date().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" }),
        isMine: true,
      }],
    }))
    setMessage("")
  }

  const filteredChannels = chatChannels.filter(c =>
    c.name.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div style={{ display: "flex", height: "100%", overflow: "hidden" }} className="fade-in">
      {/* Channel list */}
      <div style={{ width: 256, flexShrink: 0, background: "white", borderRight: `1px solid ${C.border}`, display: "flex", flexDirection: "column" }}>
        {/* Header */}
        <div style={{ padding: "16px 16px 12px", borderBottom: `1px solid ${C.border}` }}>
          <h3 style={{ margin: "0 0 10px", fontSize: 14, fontWeight: 700, color: C.text }}>Comunicação</h3>
          <div style={{ position: "relative" }}>
            <Search size={13} style={{ position: "absolute", left: 9, top: "50%", transform: "translateY(-50%)", color: C.textMuted }} />
            <input
              value={search} onChange={e => setSearch(e.target.value)}
              placeholder="Buscar canal..."
              style={{ width: "100%", padding: "7px 10px 7px 28px", borderRadius: 7, border: `1px solid ${C.border}`, fontSize: 12, fontFamily: "Poppins", outline: "none" }}
            />
          </div>
        </div>

        {/* Channels */}
        <div style={{ flex: 1, overflow: "auto", padding: "10px 8px" }}>
          <div style={{ fontSize: 10, fontWeight: 700, color: C.textMuted, padding: "0 6px 6px", textTransform: "uppercase", letterSpacing: 1 }}>
            Canais
          </div>
          {filteredChannels.map(ch => {
            const isActive = activeChannel === ch.id
            return (
              <button
                key={ch.id}
                onClick={() => setActiveChannel(ch.id)}
                style={{
                  width: "100%", display: "flex", alignItems: "center", gap: 10, padding: "9px 10px",
                  borderRadius: 9, border: "none", cursor: "pointer", fontFamily: "Poppins",
                  background: isActive ? C.infoBg : "transparent",
                  color: isActive ? C.primary : C.textSec,
                  fontWeight: isActive ? 600 : 400, fontSize: 13, textAlign: "left",
                  transition: "all 0.15s", marginBottom: 2,
                }}
                onMouseEnter={e => { if (!isActive) (e.currentTarget as HTMLButtonElement).style.background = C.surfaceAlt }}
                onMouseLeave={e => { if (!isActive) (e.currentTarget as HTMLButtonElement).style.background = "transparent" }}
              >
                <span style={{ color: isActive ? C.primary : C.textMuted }}>{CHANNEL_ICONS[ch.id]}</span>
                <span style={{ flex: 1 }}>{ch.name}</span>
                {ch.unread > 0 && (
                  <span style={{ background: C.danger, color: "white", fontSize: 10, fontWeight: 700, borderRadius: 20, padding: "1px 6px", minWidth: 18, textAlign: "center" }}>
                    {ch.unread}
                  </span>
                )}
              </button>
            )
          })}
        </div>
      </div>

      {/* Chat area */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", background: "#F8FAFC", minWidth: 0 }}>
        {/* Channel header */}
        <div style={{ background: "white", borderBottom: `1px solid ${C.border}`, padding: "13px 20px", display: "flex", alignItems: "center", gap: 12, flexShrink: 0 }}>
          <div style={{ width: 34, height: 34, borderRadius: 8, background: C.infoBg, display: "flex", alignItems: "center", justifyContent: "center", color: C.primary }}>
            {CHANNEL_ICONS[activeChannel]}
          </div>
          <div>
            <h3 style={{ margin: 0, fontSize: 14, fontWeight: 700, color: C.text }}>{currentChannel?.name}</h3>
            <p style={{ margin: 0, fontSize: 11, color: C.textMuted }}>{currentMessages.length} mensagens</p>
          </div>
          <div style={{ marginLeft: "auto", display: "flex", gap: 6 }}>
            <button style={{ background: C.surfaceAlt, border: `1px solid ${C.border}`, borderRadius: 7, padding: "6px 10px", cursor: "pointer", color: C.textSec, display: "flex" }}>
              <Search size={14} />
            </button>
          </div>
        </div>

        {/* Messages */}
        <div style={{ flex: 1, overflow: "auto", padding: "20px 24px", display: "flex", flexDirection: "column", gap: 4 }}>
          {currentMessages.map((msg, i) => {
            const prev = currentMessages[i - 1]
            const showSender = !prev || prev.sender !== msg.sender || prev.isMine !== msg.isMine
            const color = AVATAR_COLORS[msg.avatar] || C.textSec

            return (
              <div
                key={msg.id}
                style={{ display: "flex", flexDirection: msg.isMine ? "row-reverse" : "row", alignItems: "flex-end", gap: 8, marginTop: showSender ? 12 : 2 }}
              >
                {!msg.isMine && (
                  <div style={{ width: 30, flexShrink: 0 }}>
                    {showSender && <Avatar name={msg.sender} size={30} color={color} />}
                  </div>
                )}
                <div style={{ maxWidth: "62%", display: "flex", flexDirection: "column", alignItems: msg.isMine ? "flex-end" : "flex-start" }}>
                  {showSender && !msg.isMine && (
                    <span style={{ fontSize: 11, fontWeight: 600, color: C.textSec, marginBottom: 3 }}>{msg.sender}</span>
                  )}
                  <div style={{
                    background: msg.isMine ? C.primary : "white",
                    color: msg.isMine ? "white" : C.text,
                    borderRadius: msg.isMine ? "12px 12px 3px 12px" : "12px 12px 12px 3px",
                    padding: "9px 13px", fontSize: 13, lineHeight: 1.5,
                    border: msg.isMine ? "none" : `1px solid ${C.border}`,
                    boxShadow: "0 1px 3px rgba(0,0,0,0.05)",
                  }}>
                    {msg.content}
                  </div>
                  <span style={{ fontSize: 10, color: C.textMuted, marginTop: 3 }}>{msg.time}</span>
                </div>
              </div>
            )
          })}
          <div ref={endRef} />
        </div>

        {/* Input */}
        <div style={{ background: "white", borderTop: `1px solid ${C.border}`, padding: "12px 16px", display: "flex", gap: 8, alignItems: "flex-end", flexShrink: 0 }}>
          <button style={{ background: C.surfaceAlt, border: `1px solid ${C.border}`, borderRadius: 8, padding: "9px 10px", cursor: "pointer", color: C.textSec, display: "flex", flexShrink: 0 }}>
            <Paperclip size={15} />
          </button>
          <div style={{ flex: 1, position: "relative" }}>
            <textarea
              value={message} onChange={e => setMessage(e.target.value)}
              onKeyDown={e => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); handleSend() } }}
              placeholder={`Mensagem em ${currentChannel?.name}...`}
              rows={1}
              style={{ width: "100%", padding: "9px 12px", borderRadius: 9, border: `1.5px solid ${C.border}`, fontSize: 13, fontFamily: "Poppins", resize: "none", outline: "none", maxHeight: 100, overflow: "auto" }}
              onFocus={e => e.target.style.borderColor = C.primary}
              onBlur={e => e.target.style.borderColor = C.border}
            />
          </div>
          <button
            onClick={handleSend}
            disabled={!message.trim()}
            style={{ background: message.trim() ? C.primary : C.border, border: "none", borderRadius: 8, padding: "9px 12px", cursor: message.trim() ? "pointer" : "not-allowed", color: message.trim() ? "white" : C.textMuted, display: "flex", flexShrink: 0, transition: "all 0.15s" }}
          >
            <Send size={15} />
          </button>
        </div>
      </div>
    </div>
  )
}
