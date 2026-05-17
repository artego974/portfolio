import { useState, useEffect } from "react";
import {
  Menu, X, Download, Home, User, Wrench, GraduationCap, MessageSquare, GitBranch, Mail
} from "lucide-react";
import { CONFIG, IMG } from "../data/Config";
import { LinkedinIcon, IconLink } from "../sections/UI";

const NAV_LINKS = [
  { href: "#home",     label: "Início",   Icon: Home },
  { href: "#sobre",    label: "Sobre",    Icon: User },
  { href: "#skills",   label: "Skills",   Icon: Wrench },
  { href: "#formacao", label: "Formação", Icon: GraduationCap },
  // { href: "#projetos", label: "Projetos", Icon: Briefcase }, // TODO [PROJETOS]
  { href: "#contato",  label: "Contato",  Icon: MessageSquare },
];

const SOCIALS = [
  { href: `https://www.linkedin.com/in/${CONFIG.linkedin}/`, Icon: LinkedinIcon, label: "LinkedIn" },
  { href: `https://github.com/${CONFIG.github}`,             Icon: GitBranch,    label: "GitHub"   },
  { href: `mailto:${CONFIG.email}`,                          Icon: Mail,         label: "Email"    },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen]         = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const linkStyle = {
    display: "flex", alignItems: "center", gap: 5,
    padding: "0.45rem 0.7rem", borderRadius: 4,
    fontFamily: "'Bebas Neue', sans-serif",
    fontSize: "0.76rem", letterSpacing: "0.1em",
    color: "#666", textDecoration: "none",
    transition: "color 0.2s",
  };

  return (
    <header
      className="fixed top-0 left-0 w-full z-50 transition-all duration-500"
      style={{
        background:     scrolled ? "rgba(8,8,8,0.95)" : "transparent",
        backdropFilter: scrolled ? "blur(14px)"        : "none",
        borderBottom:   scrolled ? "1px solid rgba(204,0,0,0.14)" : "none",
      }}
    >
      <nav className="max-w-6xl mx-auto flex items-center justify-between px-4 sm:px-6 py-3 sm:py-4" aria-label="Navegação principal">

        {/* Logo */}
        <a
          href="#home"
          className="flex items-center gap-2 select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-500"
          style={{ textDecoration: "none" }}
          aria-label="Ir para o início"
        >
          <img
            src={IMG.logo}
            alt="Logo de Arthur Mattjie"
            style={{ height: 30, width: 30, objectFit: "contain" }}
          />
          <span style={{
            fontFamily: "'Bebas Neue', sans-serif",
            letterSpacing: "0.12em", color: "#cc0000",
            fontSize: "clamp(0.9rem, 2.5vw, 1.1rem)",
          }}>
            ARTHUR MATTJIE
          </span>
        </a>

        {/* Links — desktop */}
        <ul className="hidden lg:flex gap-0.5 list-none items-center" style={{ margin: 0, padding: 0 }}>
          {NAV_LINKS.map(({ href, label, Icon }) => (
            <li key={href}>
              <a
                href={href}
                className=" focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-500"
                style={linkStyle}
                onMouseEnter={(e) => (e.currentTarget.style.color = "#cc0000")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "#666")}
              >
                <Icon size={11} strokeWidth={2} />
                {label}
              </a>
            </li>
          ))}
        </ul>

        {/* Ações — desktop */}
        <div className="hidden lg:flex items-center gap-2">
          {SOCIALS.map(({ href, Icon, label }) => (
            <IconLink key={label} href={href} Icon={Icon} label={label} size={15} />
          ))}
          {/* TODO [CV] → atualize CONFIG.curriculoPDF */}
          <a
            href={CONFIG.curriculoPDF}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-1.5 px-4 py-2 ml-1 transition-all duration-300"
            style={{
              border: "1px solid #cc0000", color: "#cc0000",
              fontFamily: "'Bebas Neue', sans-serif",
              letterSpacing: "0.12em", fontSize: "0.72rem",
              borderRadius: 3, textDecoration: "none",
            }}
            onMouseEnter={(e) => { e.currentTarget.style.background = "#cc0000"; e.currentTarget.style.color = "#fff"; }}
            onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = "#cc0000"; }}
          >
            <Download size={12} strokeWidth={2} /> CURRÍCULO
          </a>
        </div>

        {/* Hamburger — mobile / tablet */}
        <button
          className="lg:hidden p-2  focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-500"
          onClick={() => setOpen(!open)}
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          style={{ background: "none", border: "none", color: "#cc0000", cursor: "pointer" }}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {/* Drawer mobile */}
      <div
        id="mobile-menu"
        style={{
          maxHeight:  open ? "520px" : "0",
          overflow:   "hidden",
          transition: "max-height 0.4s cubic-bezier(.22,1,.36,1)",
          background: "rgba(8,8,8,0.98)",
          borderTop:  open ? "1px solid #1a1a1a" : "none",
        }}
      >
        <div className="flex flex-col items-center gap-1 py-6 px-4">
          {NAV_LINKS.map(({ href, label, Icon }) => (
            <a
              key={href}
              href={href}
              onClick={() => setOpen(false)}
              className=" focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-500"
              style={{ ...linkStyle, color: "#cc0000", fontSize: "0.95rem", width: "100%", justifyContent: "center" }}
            >
              <Icon size={14} strokeWidth={2} />
              {label}
            </a>
          ))}

          <div className="flex gap-2 mt-4 pt-4" style={{ borderTop: "1px solid #1a1a1a", width: "100%", justifyContent: "center" }}>
            {SOCIALS.map(({ href, Icon, label }) => (
              <IconLink key={label} href={href} Icon={Icon} label={label} size={17} />
            ))}
          </div>

          <a
            href={CONFIG.curriculoPDF}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 mt-3 px-6 py-2.5 w-full justify-center"
            style={{
              border: "1px solid #cc0000", color: "#cc0000",
              fontFamily: "'Bebas Neue', sans-serif",
              letterSpacing: "0.14em", fontSize: "0.85rem",
              borderRadius: 3, textDecoration: "none",
            }}
          >
            <Download size={14} strokeWidth={2} /> BAIXAR CURRÍCULO
          </a>
        </div>
      </div>
    </header>
  );
}