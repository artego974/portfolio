import { useState, useEffect } from "react";
import { useInView } from "../hooks";

// ── LinkedIn SVG (não existe no lucide-react) ─────────────────────────────────
export function LinkedinIcon({ size = 24, strokeWidth = 1.6, ...props }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

// ── Wrapper de animação scroll-reveal ─────────────────────────────────────────
export function Reveal({ children, delay = 0, className = "" }) {
  const [ref, visible] = useInView();
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity:    visible ? 1 : 0,
        transform:  visible ? "translateY(0)" : "translateY(48px)",
        transition: `opacity 0.85s cubic-bezier(.22,1,.36,1) ${delay}s,
                     transform 0.85s cubic-bezier(.22,1,.36,1) ${delay}s`,
      }}
    >
      {children}
    </div>
  );
}

// ── Cursor glow (desktop) ─────────────────────────────────────────────────────
export function CursorGlow() {
  const [pos, setPos] = useState({ x: -300, y: -300 });
  return (
    <>
      {/* Listener via useEffect inline para manter o componente puro */}
      <CursorListener onMove={setPos} />
      <div
        className="pointer-events-none fixed z-0 rounded-full hidden md:block"
        style={{
          width: 500, height: 500,
          left: pos.x - 250, top: pos.y - 250,
          background: "radial-gradient(circle, rgba(204,0,0,0.09) 0%, transparent 68%)",
          transition: "left 0.1s linear, top 0.1s linear",
        }}
      />
    </>
  );
}

function CursorListener({ onMove }) {
  // Registra o listener sem poluir o render do CursorGlow
  useEffect(() => {
    const move = (e) => onMove({ x: e.clientX, y: e.clientY });
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, [onMove]);
  return null;
}

// ── Botão ícone social ────────────────────────────────────────────────────────
export function IconLink({ href, Icon, label, size = 18 }) {
  const [hov, setHov] = useState(false);
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={label}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        display: "inline-flex", alignItems: "center", justifyContent: "center",
        width: 40, height: 40,
        border:     `1px solid ${hov ? "#cc0000" : "#2a2a2a"}`,
        borderRadius: 4,
        color:      hov ? "#cc0000" : "#555",
        background: hov ? "rgba(204,0,0,0.08)" : "transparent",
        transition: "all 0.25s",
        textDecoration: "none",
        flexShrink: 0,
      }}
    >
      <Icon size={size} strokeWidth={1.6} />
    </a>
  );
}

// ── Barra de proficiência animada ─────────────────────────────────────────────
export function SkillBar({ name, nivel, pct }) {
  const [ref, visible] = useInView(0.1);
  const nivelColor = pct >= 80 ? "#cc0000" : pct >= 65 ? "#994400" : "#555";
  return (
    <div ref={ref} style={{ marginBottom: "0.9rem" }}>
      <div className="flex justify-between items-center mb-1.5">
        <span style={{
          color: "#ccc", fontSize: "0.8rem",
          fontFamily: "'Bebas Neue', sans-serif", letterSpacing: "0.08em",
        }}>
          {name}
        </span>
        <span style={{
          color: nivelColor, fontSize: "0.62rem",
          fontFamily: "'Bebas Neue', sans-serif", letterSpacing: "0.1em",
        }}>
          {nivel}
        </span>
      </div>
      <div style={{ background: "#1a1a1a", borderRadius: 2, height: 3, overflow: "hidden" }}>
        <div style={{
          height: "100%", background: "#cc0000", borderRadius: 2,
          width:      visible ? `${pct}%` : "0%",
          transition: "width 1.2s cubic-bezier(.22,1,.36,1) 0.2s",
        }} />
      </div>
    </div>
  );
}

// ── Cabeçalho padronizado de seção ────────────────────────────────────────────
export function SectionHeader({ eyebrow, EyebrowIcon, title, accent, subtitle }) {
  return (
    <Reveal>
      <p
        className="tracking-[0.28em] uppercase mb-3 flex items-center justify-center gap-2"
        style={{ color: "#cc0000", fontFamily: "'Bebas Neue', sans-serif", fontSize: "0.72rem" }}
      >
        {EyebrowIcon && <EyebrowIcon size={12} strokeWidth={2} />}
        {eyebrow}
      </p>
      <h2
        className="font-black leading-none text-center"
        style={{
          fontFamily: "'Bebas Neue', sans-serif",
          fontSize:   "clamp(2.2rem, 6vw, 4.8rem)",
          color:      "#f0f0f0",
          marginBottom: subtitle ? "0.75rem" : "3.5rem",
        }}
      >
        {title}
        {accent && <span style={{ color: "#cc0000" }}> {accent}</span>}
      </h2>
      {subtitle && (
        <p
          className="text-center mx-auto"
          style={{
            color: "#444", fontFamily: "'Crimson Pro', serif",
            fontSize: "0.95rem", maxWidth: 420,
            marginBottom: "3.5rem", lineHeight: 1.65,
          }}
        >
          {subtitle}
        </p>
      )}
    </Reveal>
  );
}

// ── Tag de tecnologia ─────────────────────────────────────────────────────────
export function Tag({ label }) {
  return (
    <span style={{
      fontSize: "0.62rem", padding: "2px 8px",
      border: "1px solid #2a1010", color: "#cc0000",
      fontFamily: "'Bebas Neue', sans-serif", letterSpacing: "0.08em",
      background: "rgba(204,0,0,0.05)", borderRadius: 2,
    }}>
      {label}
    </span>
  );
}