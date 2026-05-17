import { ArrowDown, Download, Mail, Code2, Layers, GitBranch, Star } from "lucide-react";
import { CONFIG } from "../data/Config";
import { Reveal } from "../sections/UI";
import { useGitHubStats } from "../hooks";

export default function Hero() {
  const ghStats = useGitHubStats();

  const STATS = [
    { Icon: Code2,     label: "Projetos",     val: "3+"                                                    },
    { Icon: Layers,    label: "Tecnologias",  val: "10+"                                                   },
    { Icon: GitBranch, label: "Repositórios", val: ghStats.repos !== null ? String(ghStats.repos) : "..."  },
    { Icon: Star,      label: "Stars",        val: ghStats.stars !== null ? String(ghStats.stars) : "..."  },
  ];

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col items-center justify-center text-center px-4 sm:px-6 overflow-hidden mt-30"
    >
      {/* Grid decorativo */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(204,0,0,0.03) 1px, transparent 1px)," +
            "linear-gradient(90deg, rgba(204,0,0,0.03) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />

      {/* Letras ghost */}
      <span
        className="absolute select-none pointer-events-none"
        style={{
          fontFamily: "'Bebas Neue', sans-serif",
          fontSize:   "clamp(100px, 28vw, 340px)",
          color:      "rgba(204,0,0,0.03)",
          top: "50%", left: "50%",
          transform:  "translate(-50%,-50%)",
          lineHeight: 1, whiteSpace: "nowrap",
        }}
      >
        AM
      </span>

      <Reveal>
        {/* ── Badges disponibilidade (Mobile) ── */}
        <div className="flex md:hidden flex-wrap items-center justify-center gap-2 mb-4">
          <span className="badge badge--vibrant-green" style={{ borderRadius: 16 }}>
            <span className="badge__dot pulse-green" style={{ background: "#00ff00" }} />
            DISPONÍVEL ESTÁGIO
          </span>
          <span className="badge badge--vibrant-green" style={{ borderRadius: 16 }}>
            <span className="badge__dot pulse-green" style={{ background: "#00ff00" }} />
            DISPONÍVEL FREELA
          </span>
        </div>

        {/* ── Eyebrow ── */}
        <div className="flex items-center justify-center gap-3 mb-3 sm:mb-4">
          <div style={{ width: 24, height: 1, background: "#cc0000" }} />
          <span style={{
            fontFamily: "'Bebas Neue', sans-serif", color: "#cc0000",
            fontSize: "clamp(0.62rem, 1.5vw, 0.75rem)", letterSpacing: "0.26em",
          }}>
            {CONFIG.titulo.toUpperCase()}
          </span>
          <div style={{ width: 24, height: 1, background: "#cc0000" }} />
        </div>

        {/* ── Nome ── */}
        <h1
          className="font-black leading-none mb-2 sm:mb-3"
          style={{
            fontFamily: "'Bebas Neue', sans-serif",
            fontSize:   "clamp(3rem, 12vw, 8.5rem)",
            letterSpacing: "-0.02em", color: "#f0f0f0",
          }}
        >
          Arthur<br />
          <span style={{ color: "#cc0000" }}>Mattjie</span>
        </h1>

        <p style={{
          color: "#505050", fontSize: "clamp(0.65rem, 1.8vw, 0.75rem)",
          fontFamily: "'Bebas Neue', sans-serif", letterSpacing: "0.18em", marginBottom: "0.5rem",
        }}>
          {CONFIG.subtitulo}
        </p>

        <p
          className="max-w-lg mx-auto mb-6 sm:mb-8 leading-relaxed px-2"
          style={{ color: "#484848", fontSize: "clamp(0.9rem, 2vw, 1rem)", fontFamily: "'Crimson Pro', serif" }}
        >
          {CONFIG.descricao}
        </p>

        <Reveal delay={0.2}>
          <div className="hero-badges">
            <div className="badge badge--vibrant-green">
              <span className="badge__dot pulse-green" style={{ background: "#00ff00" }} />
              <div className="badge__content">
                <span className="badge__label">Disponível</span>
                <span className="badge__title">Estágio</span>
              </div>
            </div>
            <div className="badge badge--vibrant-green">
              <span className="badge__dot pulse-green" style={{ background: "#00ff00" }} />
              <div className="badge__content">
                <span className="badge__label">Disponível</span>
                <span className="badge__title">Freela</span>
              </div>
            </div>
          </div>
        </Reveal>

        {/* ── CTAs ── */}
        <div className="flex gap-3 justify-center flex-wrap mb-10 sm:mb-12">
          {/*
          TODO [PROJETOS] → descomente este botão quando ativar a seção:
          <a href="#projetos"
            className="flex items-center gap-2 px-5 sm:px-7 py-2.5 sm:py-3 transition-all duration-300"
            style={{ background: "#cc0000", color: "#fff", fontFamily: "'Bebas Neue', sans-serif",
              letterSpacing: "0.14em", fontSize: "clamp(0.75rem,2vw,0.85rem)",
              border: "1px solid #cc0000", textDecoration: "none" }}
            onMouseEnter={(e) => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = "#cc0000"; }}
            onMouseLeave={(e) => { e.currentTarget.style.background = "#cc0000"; e.currentTarget.style.color = "#fff"; }}>
            <Briefcase size={14} strokeWidth={2} /> VER PROJETOS
          </a>
          */}

          {/* TODO [CV] → atualize CONFIG.curriculoPDF */}
          <a
            href={CONFIG.curriculoPDF}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 px-5 sm:px-7 py-2.5 sm:py-3 transition-all duration-300"
            style={{
              background: "#cc0000", color: "#fff",
              fontFamily: "'Bebas Neue', sans-serif",
              letterSpacing: "0.14em", fontSize: "clamp(0.75rem,2vw,0.85rem)",
              border: "1px solid #cc0000", textDecoration: "none",
            }}
            onMouseEnter={(e) => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = "#cc0000"; }}
            onMouseLeave={(e) => { e.currentTarget.style.background = "#cc0000"; e.currentTarget.style.color = "#fff"; }}
          >
            <Download size={14} strokeWidth={2} /> BAIXAR CURRÍCULO
          </a>

          <a
            href="#contato"
            className="flex items-center gap-2 px-5 sm:px-7 py-2.5 sm:py-3 transition-all duration-300"
            style={{
              background: "transparent", color: "#666",
              fontFamily: "'Bebas Neue', sans-serif",
              letterSpacing: "0.14em", fontSize: "clamp(0.75rem,2vw,0.85rem)",
              border: "1px solid #2a2a2a", textDecoration: "none",
            }}
            onMouseEnter={(e) => { e.currentTarget.style.borderColor = "#cc0000"; e.currentTarget.style.color = "#cc0000"; }}
            onMouseLeave={(e) => { e.currentTarget.style.borderColor = "#2a2a2a"; e.currentTarget.style.color = "#666"; }}
          >
            <Mail size={14} strokeWidth={2} /> CONTATO
          </a>
        </div>

        {/* ── Stats GitHub ── */}
        <div className="flex gap-6 sm:gap-10 justify-center flex-wrap">
          {STATS.map(({ Icon, label, val }) => (
            <div key={label} className="flex flex-col items-center gap-1">
              <Icon size={14} style={{ color: "#cc0000" }} strokeWidth={1.5} />
              <span style={{
                fontFamily: "'Bebas Neue', sans-serif", color: "#e0e0e0",
                fontSize: "clamp(1.1rem, 3vw, 1.4rem)", lineHeight: 1,
              }}>
                {val}
              </span>
              <span style={{
                color: "#333", fontSize: "0.58rem",
                letterSpacing: "0.12em", fontFamily: "'Bebas Neue', sans-serif",
              }}>
                {label.toUpperCase()}
              </span>
            </div>
          ))}
        </div>
      </Reveal>

      {/* Scroll cue */}
      <div
        className="absolute bottom-6 sm:bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1"
        style={{ color: "#2a2a2a" }}
      >
        <span style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "0.55rem", letterSpacing: "0.22em" }}>
          SCROLL
        </span>
        <ArrowDown size={13} style={{ animation: "bob 2s ease-in-out infinite" }} />
      </div>
    </section>
  );
}