import { type ReactNode, type CSSProperties, type MouseEvent } from "react"

// ─── Color tokens ──────────────────────────────────────────────
export const C = {
  primary: "#023E8A",
  primaryHover: "#012E66",
  secondary: "#0077B6",
  accent: "#C77DFF",
  accentLight: "#FAF5FF",
  bg: "#F1F5F9",
  surface: "#FFFFFF",
  surfaceAlt: "#F8FAFC",
  border: "#E2E8F0",
  borderLight: "#F1F5F9",
  text: "#1E293B",
  textSec: "#64748B",
  textMuted: "#94A3B8",
  success: "#16A34A",
  successBg: "#F0FDF4",
  successBorder: "#BBF7D0",
  warning: "#D97706",
  warningBg: "#FFFBEB",
  warningBorder: "#FDE68A",
  danger: "#DC2626",
  dangerBg: "#FEF2F2",
  dangerBorder: "#FECACA",
  info: "#0369A1",
  infoBg: "#EFF6FF",
  infoBorder: "#BFDBFE",
}

// ─── Button ────────────────────────────────────────────────────
type BtnVariant = "primary" | "secondary" | "ghost" | "danger" | "outline"
type BtnSize = "sm" | "md" | "lg"

interface ButtonProps {
  children: ReactNode
  onClick?: (e: MouseEvent<HTMLButtonElement>) => void
  variant?: BtnVariant
  size?: BtnSize
  disabled?: boolean
  type?: "button" | "submit" | "reset"
  fullWidth?: boolean
  icon?: ReactNode
  style?: CSSProperties
}

export function Button({ children, onClick, variant = "primary", size = "md", disabled, type = "button", fullWidth, icon, style }: ButtonProps) {
  const sizeMap: Record<BtnSize, CSSProperties> = {
    sm: { padding: "6px 12px", fontSize: 12, borderRadius: 7, gap: 5 },
    md: { padding: "9px 18px", fontSize: 13, borderRadius: 9, gap: 7 },
    lg: { padding: "12px 24px", fontSize: 14, borderRadius: 10, gap: 8 },
  }
  const variantMap: Record<BtnVariant, CSSProperties> = {
    primary: { background: C.primary, color: "white", border: "1px solid transparent" },
    secondary: { background: C.secondary, color: "white", border: "1px solid transparent" },
    ghost: { background: "transparent", color: C.textSec, border: "1px solid transparent" },
    danger: { background: C.danger, color: "white", border: "1px solid transparent" },
    outline: { background: "white", color: C.text, border: `1px solid ${C.border}` },
  }
  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      style={{
        display: "inline-flex", alignItems: "center", justifyContent: "center",
        fontFamily: "Poppins", fontWeight: 500, cursor: disabled ? "not-allowed" : "pointer",
        transition: "all 0.15s", opacity: disabled ? 0.5 : 1,
        width: fullWidth ? "100%" : undefined,
        ...sizeMap[size], ...variantMap[variant], ...style,
      }}
      onMouseEnter={e => {
        if (disabled) return
        const el = e.currentTarget
        if (variant === "primary") el.style.background = C.primaryHover
        else if (variant === "secondary") el.style.background = "#005f8f"
        else if (variant === "ghost") { el.style.background = C.surfaceAlt; el.style.color = C.text }
        else if (variant === "outline") el.style.borderColor = "#CBD5E1"
        else if (variant === "danger") el.style.background = "#b91c1c"
      }}
      onMouseLeave={e => {
        if (disabled) return
        const el = e.currentTarget
        Object.assign(el.style, variantMap[variant])
      }}
    >
      {icon && <span style={{ display: "flex", alignItems: "center" }}>{icon}</span>}
      {children}
    </button>
  )
}

// ─── Card ──────────────────────────────────────────────────────
interface CardProps {
  children: ReactNode
  style?: CSSProperties
  onClick?: () => void
  hover?: boolean
  padding?: number | string
}

export function Card({ children, style, onClick, hover, padding = 20 }: CardProps) {
  return (
    <div
      onClick={onClick}
      style={{
        background: C.surface, borderRadius: 12, border: `1px solid ${C.border}`,
        boxShadow: "0 1px 3px rgba(0,0,0,0.04)",
        padding, cursor: onClick ? "pointer" : undefined,
        transition: hover || onClick ? "all 0.15s" : undefined,
        ...style,
      }}
      onMouseEnter={e => {
        if (onClick || hover) {
          (e.currentTarget as HTMLDivElement).style.boxShadow = "0 4px 16px rgba(2,62,138,0.08)"
          if (onClick) (e.currentTarget as HTMLDivElement).style.transform = "translateY(-1px)"
        }
      }}
      onMouseLeave={e => {
        if (onClick || hover) {
          (e.currentTarget as HTMLDivElement).style.boxShadow = "0 1px 3px rgba(0,0,0,0.04)"
          if (onClick) (e.currentTarget as HTMLDivElement).style.transform = "none"
        }
      }}
    >
      {children}
    </div>
  )
}

// ─── Badge ─────────────────────────────────────────────────────
type BadgeVariant = "default" | "success" | "warning" | "danger" | "info" | "accent" | "outline"

interface BadgeProps {
  children: ReactNode
  variant?: BadgeVariant
  size?: "sm" | "md"
}

export function Badge({ children, variant = "default", size = "sm" }: BadgeProps) {
  const variantMap: Record<BadgeVariant, CSSProperties> = {
    default: { background: C.surfaceAlt, color: C.textSec, border: `1px solid ${C.border}` },
    success: { background: C.successBg, color: C.success, border: `1px solid ${C.successBorder}` },
    warning: { background: C.warningBg, color: C.warning, border: `1px solid ${C.warningBorder}` },
    danger:  { background: C.dangerBg,  color: C.danger,  border: `1px solid ${C.dangerBorder}` },
    info:    { background: C.infoBg,    color: C.info,    border: `1px solid ${C.infoBorder}` },
    accent:  { background: "#FAF5FF", color: "#7C3AED", border: "1px solid #DDD6FE" },
    outline: { background: "transparent", color: C.textSec, border: `1px solid ${C.border}` },
  }
  return (
    <span style={{
      display: "inline-flex", alignItems: "center", gap: 4,
      fontSize: size === "sm" ? 11 : 12, fontWeight: 500, fontFamily: "Poppins",
      padding: size === "sm" ? "2px 8px" : "4px 10px",
      borderRadius: 20, whiteSpace: "nowrap",
      ...variantMap[variant],
    }}>
      {children}
    </span>
  )
}

// ─── Input ─────────────────────────────────────────────────────
interface InputProps {
  label?: string
  value: string
  onChange: (v: string) => void
  type?: string
  placeholder?: string
  required?: boolean
  icon?: ReactNode
  hint?: string
  error?: string
  rows?: number
}

export function Input({ label, value, onChange, type = "text", placeholder, required, icon, hint, error, rows }: InputProps) {
  const baseStyle: CSSProperties = {
    width: "100%", padding: "9px 12px", borderRadius: 9,
    border: `1.5px solid ${error ? C.danger : C.border}`,
    fontSize: 13, fontFamily: "Poppins", color: C.text, background: "white",
    outline: "none", transition: "border 0.15s",
    paddingLeft: icon ? 36 : 12,
  }
  return (
    <div>
      {label && (
        <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: C.textSec, marginBottom: 5, letterSpacing: 0.2 }}>
          {label}{required && <span style={{ color: C.danger }}> *</span>}
        </label>
      )}
      <div style={{ position: "relative" }}>
        {icon && (
          <span style={{ position: "absolute", left: 10, top: "50%", transform: "translateY(-50%)", color: C.textMuted, display: "flex" }}>
            {icon}
          </span>
        )}
        {rows ? (
          <textarea
            value={value}
            onChange={e => onChange(e.target.value)}
            placeholder={placeholder}
            required={required}
            rows={rows}
            style={{ ...baseStyle, resize: "vertical", paddingLeft: 12 }}
            onFocus={e => e.target.style.borderColor = C.primary}
            onBlur={e => e.target.style.borderColor = error ? C.danger : C.border}
          />
        ) : (
          <input
            type={type}
            value={value}
            onChange={e => onChange(e.target.value)}
            placeholder={placeholder}
            required={required}
            style={baseStyle}
            onFocus={e => e.target.style.borderColor = C.primary}
            onBlur={e => e.target.style.borderColor = error ? C.danger : C.border}
          />
        )}
      </div>
      {(hint || error) && (
        <p style={{ margin: "4px 0 0", fontSize: 11, color: error ? C.danger : C.textMuted }}>{error || hint}</p>
      )}
    </div>
  )
}

// ─── Select ────────────────────────────────────────────────────
interface SelectProps {
  label?: string
  value: string
  onChange: (v: string) => void
  options: Array<{ value: string; label: string }>
}

export function Select({ label, value, onChange, options }: SelectProps) {
  return (
    <div>
      {label && <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: C.textSec, marginBottom: 5 }}>{label}</label>}
      <select
        value={value}
        onChange={e => onChange(e.target.value)}
        style={{ width: "100%", padding: "9px 12px", borderRadius: 9, border: `1.5px solid ${C.border}`, fontSize: 13, fontFamily: "Poppins", color: C.text, background: "white", outline: "none" }}
        onFocus={e => e.target.style.borderColor = C.primary}
        onBlur={e => e.target.style.borderColor = C.border}
      >
        {options.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
      </select>
    </div>
  )
}

// ─── Toggle ────────────────────────────────────────────────────
interface ToggleProps {
  value: boolean
  onChange: (v: boolean) => void
  label?: string
  description?: string
}

export function Toggle({ value, onChange, label, description }: ToggleProps) {
  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "14px 0", borderBottom: `1px solid ${C.borderLight}` }}>
      {(label || description) && (
        <div>
          {label && <div style={{ fontSize: 13, fontWeight: 500, color: C.text }}>{label}</div>}
          {description && <div style={{ fontSize: 12, color: C.textMuted, marginTop: 2 }}>{description}</div>}
        </div>
      )}
      <button
        type="button"
        onClick={() => onChange(!value)}
        style={{
          width: 44, height: 24, borderRadius: 12, border: "none", cursor: "pointer",
          background: value ? C.primary : "#CBD5E1",
          position: "relative", transition: "background 0.2s", flexShrink: 0,
        }}
      >
        <span style={{
          position: "absolute", top: 3, left: value ? 23 : 3,
          width: 18, height: 18, borderRadius: "50%", background: "white",
          boxShadow: "0 1px 4px rgba(0,0,0,0.2)", transition: "left 0.2s",
        }} />
      </button>
    </div>
  )
}

// ─── Modal ─────────────────────────────────────────────────────
interface ModalProps {
  open: boolean
  onClose: () => void
  title: string
  children: ReactNode
  width?: number
  icon?: ReactNode
}

export function Modal({ open, onClose, title, children, width = 500, icon }: ModalProps) {
  if (!open) return null
  return (
    <div
      style={{ position: "fixed", inset: 0, background: "rgba(15,23,42,0.45)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 200, padding: 20 }}
      onClick={e => { if (e.target === e.currentTarget) onClose() }}
    >
      <div style={{ background: "white", borderRadius: 16, width: "100%", maxWidth: width, maxHeight: "90vh", overflow: "auto", boxShadow: "0 24px 64px rgba(0,0,0,0.18)" }} className="scale-in">
        <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "18px 22px", borderBottom: `1px solid ${C.border}` }}>
          {icon && <div style={{ width: 36, height: 36, borderRadius: 9, background: C.infoBg, display: "flex", alignItems: "center", justifyContent: "center", color: C.primary }}>{icon}</div>}
          <h2 style={{ margin: 0, fontSize: 16, fontWeight: 700, color: C.text, flex: 1 }}>{title}</h2>
          <button
            onClick={onClose}
            style={{ background: "none", border: "none", cursor: "pointer", color: C.textMuted, padding: 6, borderRadius: 7, display: "flex", transition: "all 0.15s" }}
            onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.background = C.surfaceAlt; (e.currentTarget as HTMLButtonElement).style.color = C.text }}
            onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.background = "none"; (e.currentTarget as HTMLButtonElement).style.color = C.textMuted }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
          </button>
        </div>
        <div style={{ padding: "22px" }}>
          {children}
        </div>
      </div>
    </div>
  )
}

// ─── Tabs ──────────────────────────────────────────────────────
interface TabsProps {
  tabs: Array<{ id: string; label: string; icon?: ReactNode }>
  active: string
  onChange: (id: string) => void
}

export function Tabs({ tabs, active, onChange }: TabsProps) {
  return (
    <div style={{ display: "flex", gap: 0, borderBottom: `1px solid ${C.border}`, marginBottom: 0 }}>
      {tabs.map(t => (
        <button
          key={t.id}
          onClick={() => onChange(t.id)}
          style={{
            display: "flex", alignItems: "center", gap: 6,
            padding: "10px 18px", background: "none", border: "none", cursor: "pointer",
            color: active === t.id ? C.primary : C.textSec,
            fontWeight: active === t.id ? 600 : 400,
            borderBottom: `2px solid ${active === t.id ? C.primary : "transparent"}`,
            fontSize: 13, fontFamily: "Poppins", marginBottom: -1, transition: "all 0.15s",
          }}
        >
          {t.icon}
          {t.label}
        </button>
      ))}
    </div>
  )
}

// ─── Section header ────────────────────────────────────────────
interface SectionHeaderProps {
  title: string
  subtitle?: string
  action?: ReactNode
}

export function SectionHeader({ title, subtitle, action }: SectionHeaderProps) {
  return (
    <div style={{ display: "flex", alignItems: subtitle ? "flex-start" : "center", justifyContent: "space-between", marginBottom: 20 }}>
      <div>
        <h2 style={{ margin: 0, fontSize: 18, fontWeight: 700, color: C.text }}>{title}</h2>
        {subtitle && <p style={{ margin: "3px 0 0", fontSize: 13, color: C.textSec }}>{subtitle}</p>}
      </div>
      {action}
    </div>
  )
}

// ─── Stat card ─────────────────────────────────────────────────
interface StatCardProps {
  label: string
  value: string | number
  sub?: string
  icon: ReactNode
  iconBg?: string
  iconColor?: string
  trend?: { value: string; up?: boolean }
  onClick?: () => void
}

export function StatCard({ label, value, sub, icon, iconBg, iconColor, trend, onClick }: StatCardProps) {
  return (
    <Card onClick={onClick} hover style={{ padding: 20 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
        <div style={{ flex: 1 }}>
          <p style={{ margin: "0 0 6px", fontSize: 12, fontWeight: 500, color: C.textSec, letterSpacing: 0.2 }}>{label}</p>
          <p style={{ margin: 0, fontSize: 26, fontWeight: 800, color: C.text, lineHeight: 1 }}>{value}</p>
          {sub && <p style={{ margin: "5px 0 0", fontSize: 11, color: C.textMuted }}>{sub}</p>}
          {trend && (
            <div style={{ display: "inline-flex", alignItems: "center", gap: 3, marginTop: 6, padding: "2px 7px", borderRadius: 20, background: trend.up !== false ? C.successBg : C.dangerBg }}>
              <span style={{ fontSize: 10, fontWeight: 600, color: trend.up !== false ? C.success : C.danger }}>{trend.value}</span>
            </div>
          )}
        </div>
        <div style={{ width: 42, height: 42, borderRadius: 10, background: iconBg || C.infoBg, display: "flex", alignItems: "center", justifyContent: "center", color: iconColor || C.primary, flexShrink: 0 }}>
          {icon}
        </div>
      </div>
    </Card>
  )
}

// ─── Alert banner ──────────────────────────────────────────────
interface AlertProps {
  type: "success" | "warning" | "danger" | "info"
  children: ReactNode
  onClose?: () => void
}

export function Alert({ type, children, onClose }: AlertProps) {
  const map = {
    success: { bg: C.successBg, border: C.successBorder, color: C.success },
    warning: { bg: C.warningBg, border: C.warningBorder, color: C.warning },
    danger:  { bg: C.dangerBg,  border: C.dangerBorder,  color: C.danger },
    info:    { bg: C.infoBg,    border: C.infoBorder,    color: C.info },
  }
  const style = map[type]
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 14px", borderRadius: 9, background: style.bg, border: `1px solid ${style.border}`, marginBottom: 16 }}>
      <span style={{ flex: 1, fontSize: 13, color: style.color, fontWeight: 500 }}>{children}</span>
      {onClose && (
        <button onClick={onClose} style={{ background: "none", border: "none", cursor: "pointer", color: style.color, padding: 0, display: "flex" }}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
        </button>
      )}
    </div>
  )
}

// ─── Progress bar ──────────────────────────────────────────────
export function ProgressBar({ value, max = 10, color = C.primary, height = 6 }: { value: number; max?: number; color?: string; height?: number }) {
  const pct = Math.min(100, (value / max) * 100)
  return (
    <div style={{ background: C.borderLight, borderRadius: height, height, overflow: "hidden" }}>
      <div style={{ height: "100%", width: `${pct}%`, background: color, borderRadius: height, transition: "width 0.6s ease" }} />
    </div>
  )
}

// ─── Avatar ────────────────────────────────────────────────────
export function Avatar({ name, size = 32, color = C.primary }: { name: string; size?: number; color?: string }) {
  const initials = name.split(" ").map(n => n[0]).join("").slice(0, 2).toUpperCase()
  return (
    <div style={{
      width: size, height: size, borderRadius: Math.round(size * 0.28),
      background: `linear-gradient(135deg, ${color}, ${color}cc)`,
      display: "flex", alignItems: "center", justifyContent: "center",
      color: "white", fontSize: Math.round(size * 0.38), fontWeight: 700, flexShrink: 0,
      letterSpacing: 0.5,
    }}>
      {initials}
    </div>
  )
}

// ─── Empty state ───────────────────────────────────────────────
export function EmptyState({ icon, title, description, action }: { icon: ReactNode; title: string; description?: string; action?: ReactNode }) {
  return (
    <div style={{ textAlign: "center", padding: "60px 20px", color: C.textMuted }}>
      <div style={{ width: 56, height: 56, borderRadius: 14, background: C.surfaceAlt, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 16px", color: C.textMuted }}>{icon}</div>
      <p style={{ fontWeight: 600, fontSize: 15, margin: "0 0 6px", color: C.textSec }}>{title}</p>
      {description && <p style={{ fontSize: 13, margin: "0 0 16px" }}>{description}</p>}
      {action}
    </div>
  )
}

// ─── Page layout ───────────────────────────────────────────────
export function PageLayout({ children, style }: { children: ReactNode; style?: CSSProperties }) {
  return (
    <div style={{ padding: "24px 28px", maxWidth: 1360, margin: "0 auto", ...style }} className="fade-in">
      {children}
    </div>
  )
}
