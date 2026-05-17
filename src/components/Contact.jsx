import { useState } from "react";
import { Mail, User, MessageSquare, CheckCircle2, RefreshCw, Send, X, MapPin, GitBranch } from "lucide-react";
import { CONFIG } from "../data/Config";
import { Reveal, IconLink, LinkedinIcon } from "../sections/UI";

export default function Contact() {
  const [fields, setFields] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handle = (e) => setFields({ ...fields, [e.target.name]: e.target.value });
  const valid = fields.name && fields.email && fields.message;

  const submit = async () => {
    setError(""); setLoading(true);
    try {
      await fetch(`https://formsubmit.co/ajax/${CONFIG.email}`, {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams(fields),
      });
      setFields({ name: "", email: "", message: "" });
      setSent(true);
    } catch {
      setError("Erro ao enviar. Tente novamente.");
    } finally {
      setLoading(false);
    }
  };

  const inputStyle = {
    background: "transparent", border: "none", borderBottom: "1px solid #222",
    color: "#ccc", padding: "0.75rem 0 0.75rem 1.6rem",
    fontSize: "0.95rem", fontFamily: "'Crimson Pro', serif",
    outline: "none", width: "100%", transition: "border-color 0.3s",
  };

  const SOCIALS = [
    { href: `https://www.linkedin.com/in/${CONFIG.linkedin}/`, Icon: LinkedinIcon, label: "LinkedIn" },
    { href: `https://github.com/${CONFIG.github}`,             Icon: GitBranch,  label: "GitHub"   },
    { href: `mailto:${CONFIG.email}`,                          Icon: Mail,       label: "Email"    },
  ];

  return (
    <section id="contato" className="min-h-screen flex items-center px-6 py-28">
      <div className="max-w-6xl mx-auto w-full grid md:grid-cols-2 gap-20 items-start">

        {/* Coluna info */}
        <Reveal>
          <p className="tracking-[0.3em] uppercase mb-3 flex items-center gap-2"
            style={{ color: "#cc0000", fontFamily: "'Bebas Neue', sans-serif", fontSize: "0.75rem" }}>
            <MessageSquare size={12} strokeWidth={2} /> Fale Comigo
          </p>
          <h2 className="font-black leading-none mb-6" style={{
            fontFamily: "'Bebas Neue', sans-serif",
            fontSize: "clamp(2.5rem, 5vw, 5rem)", color: "#f0f0f0",
          }}>
            Vamos<br /><span style={{ color: "#cc0000" }}>Conversar</span>
          </h2>
          <p style={{ color: "#555", fontFamily: "'Crimson Pro', serif", fontSize: "1rem", lineHeight: 1.75, marginBottom: "2.5rem" }}>
            Aberto a estágio, freela e parcerias. Preencha o formulário ou me chame diretamente.
          </p>

          <div className="flex flex-col gap-3 mb-8">
            {[
              { Icon: Mail,      text: CONFIG.email },
              { Icon: MapPin,    text: CONFIG.cidade },
              { Icon: GitBranch, text: `github.com/${CONFIG.github}` },
            ].map(({ Icon, text }) => (
              <div key={text} className="flex items-center gap-3">
                <div style={{ width: 34, height: 34, border: "1px solid #1e1e1e", borderRadius: 4, flexShrink: 0,
                  display: "flex", alignItems: "center", justifyContent: "center", color: "#cc0000" }}>
                  <Icon size={14} strokeWidth={1.7} />
                </div>
                <span style={{ color: "#555", fontFamily: "'Crimson Pro', serif", fontSize: "0.9rem" }}>{text}</span>
              </div>
            ))}
          </div>

          <div className="flex gap-2">
            {SOCIALS.map(({ href, Icon, label }) => (
              <IconLink key={label} href={href} Icon={Icon} label={label} size={17} />
            ))}
          </div>
        </Reveal>

        {/* Formulário */}
        <Reveal delay={0.15}>
          {sent ? (
            <div className="flex flex-col items-center justify-center gap-5 py-20 text-center"
              style={{ border: "1px solid #cc0000", background: "rgba(204,0,0,0.04)", borderRadius: 4 }}>
              <CheckCircle2 size={52} style={{ color: "#cc0000" }} strokeWidth={1.2} />
              <h3 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "1.6rem", color: "#f0f0f0" }}>
                Mensagem Enviada!
              </h3>
              <p style={{ color: "#555", fontFamily: "'Crimson Pro', serif" }}>Em breve entrarei em contato.</p>
              <button onClick={() => setSent(false)}
                className="flex items-center gap-2 px-5 py-2 mt-2"
                style={{ border: "1px solid #cc0000", color: "#cc0000", background: "transparent",
                  fontFamily: "'Bebas Neue', sans-serif", letterSpacing: "0.1em", cursor: "pointer", fontSize: "0.82rem",
                  transition: "background 0.3s" }}
                onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(204,0,0,0.1)")}
                onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}>
                <RefreshCw size={13} strokeWidth={2} /> NOVA MENSAGEM
              </button>
            </div>
          ) : (
            <div className="flex flex-col gap-7">
              {[
                { name: "name",  placeholder: "Seu nome",   type: "text",  Icon: User },
                { name: "email", placeholder: "Seu e-mail", type: "email", Icon: Mail },
              ].map(({ name, placeholder, type, Icon }) => (
                <div key={name} className="relative">
                  <div className="absolute" style={{ top: "50%", transform: "translateY(-50%)", left: 0, color: "#333" }}>
                    <Icon size={14} strokeWidth={1.7} />
                  </div>
                  <input type={type} name={name} placeholder={placeholder}
                    value={fields[name]} onChange={handle} style={inputStyle}
                    onFocus={(e) => (e.target.style.borderBottomColor = "#cc0000")}
                    onBlur={(e)  => (e.target.style.borderBottomColor = "#222")}
                  />
                </div>
              ))}

              <div className="relative">
                <MessageSquare size={14} strokeWidth={1.7}
                  style={{ position: "absolute", top: "0.9rem", left: 0, color: "#333" }} />
                <textarea name="message" placeholder="Sua mensagem" rows={5}
                  value={fields.message} onChange={handle}
                  style={{ ...inputStyle, resize: "none" }}
                  onFocus={(e) => (e.target.style.borderBottomColor = "#cc0000")}
                  onBlur={(e)  => (e.target.style.borderBottomColor = "#222")}
                />
              </div>

              {error && (
                <p className="flex items-center gap-2"
                  style={{ color: "#cc0000", fontFamily: "'Crimson Pro', serif", fontSize: "0.88rem" }}>
                  <X size={13} /> {error}
                </p>
              )}

              <button onClick={submit} disabled={loading || !valid}
                className="flex items-center justify-center gap-2 py-3.5"
                style={{
                  background: loading || !valid ? "#1a0000" : "#cc0000",
                  color: !valid ? "#440000" : "#fff", border: "none",
                  fontFamily: "'Bebas Neue', sans-serif", letterSpacing: "0.15em",
                  fontSize: "0.88rem", borderRadius: 3,
                  cursor: loading || !valid ? "not-allowed" : "pointer",
                  transition: "background 0.3s",
                }}
                onMouseEnter={(e) => { if (!loading && valid) e.currentTarget.style.background = "#a30000"; }}
                onMouseLeave={(e) => { if (!loading && valid) e.currentTarget.style.background = "#cc0000"; }}>
                {loading
                  ? <><RefreshCw size={14} strokeWidth={2} style={{ animation: "spin 1s linear infinite" }} /> ENVIANDO...</>
                  : <><Send size={14} strokeWidth={2} /> ENVIAR MENSAGEM</>}
              </button>
            </div>
          )}
        </Reveal>
      </div>
    </section>
  );
}
