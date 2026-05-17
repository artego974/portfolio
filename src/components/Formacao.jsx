import { GraduationCap, Calendar, Award, BookOpen } from "lucide-react";
import { CERTS, TIMELINE_ITEMS } from "../data/Config";
import { Reveal } from "../sections/UI";

export default function Formacao() {
  return (
    <section id="formacao" className="px-6 py-28">
      <div className="max-w-6xl mx-auto w-full">
        <Reveal>
          <p className="tracking-[0.3em] uppercase mb-3 flex items-center justify-center gap-2"
            style={{ color: "#cc0000", fontFamily: "'Bebas Neue', sans-serif", fontSize: "0.75rem" }}>
            <GraduationCap size={12} strokeWidth={2} /> Formação & Jornada
          </p>
          <h2 className="font-black leading-none mb-16 text-center" style={{
            fontFamily: "'Bebas Neue', sans-serif",
            fontSize: "clamp(2.5rem, 6vw, 5rem)", color: "#f0f0f0",
          }}>Minha Trajetória</h2>
        </Reveal>

        <div className="grid md:grid-cols-2 gap-16">

          {/* ── TIMELINE ── */}
          <div>
            <Reveal>
              <p className="flex items-center gap-2 mb-6"
                style={{ fontFamily: "'Bebas Neue', sans-serif", color: "#cc0000", fontSize: "0.75rem", letterSpacing: "0.2em" }}>
                <Calendar size={12} strokeWidth={2} /> LINHA DO TEMPO
              </p>
            </Reveal>

            <div className="relative" style={{ paddingLeft: "1.5rem" }}>
              {/* Linha vertical */}
              <div style={{
                position: "absolute", left: 0, top: 0, bottom: 0,
                width: 1, background: "linear-gradient(to bottom, #cc0000, #330000)",
              }} />

              {TIMELINE_ITEMS.map((item, i) => (
                <Reveal key={i} delay={i * 0.08}>
                  <div className="relative mb-8" style={{ paddingLeft: "1.25rem" }}>
                    {/* Dot */}
                    <div style={{
                      position: "absolute", left: "-1.75rem", top: 4,
                      width: 10, height: 10, borderRadius: "50%",
                      background: i === TIMELINE_ITEMS.length - 1 ? "#cc0000" : "#1a1a1a",
                      border: `1px solid ${i === TIMELINE_ITEMS.length - 1 ? "#cc0000" : "#444"}`,
                    }} />
                    <div className="flex items-center gap-2 mb-1">
                      <span style={{ fontFamily: "'Bebas Neue', sans-serif", color: "#cc0000", fontSize: "0.7rem", letterSpacing: "0.12em" }}>
                        {item.ano}
                      </span>
                      <item.Icon size={11} style={{ color: "#3a3a3a" }} strokeWidth={1.8} />
                    </div>
                    <h4 style={{ fontFamily: "'Bebas Neue', sans-serif", color: "#e0e0e0", fontSize: "0.92rem", letterSpacing: "0.07em", marginBottom: "0.3rem" }}>
                      {item.titulo}
                    </h4>
                    <p style={{ color: "#555", fontFamily: "'Crimson Pro', serif", fontSize: "0.88rem", lineHeight: 1.6 }}>
                      {item.desc}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          {/* ── CERTIFICAÇÕES ── */}
          <div>
            <Reveal>
              <p className="flex items-center gap-2 mb-6"
                style={{ fontFamily: "'Bebas Neue', sans-serif", color: "#cc0000", fontSize: "0.75rem", letterSpacing: "0.2em" }}>
                <Award size={12} strokeWidth={2} /> CERTIFICAÇÕES & CURSOS
              </p>
            </Reveal>

            <div className="flex flex-col gap-3">
              {CERTS.map((cert, i) => (
                <Reveal key={i} delay={i * 0.1}>
                  <div
                    className="flex items-start gap-4 p-4"
                    style={{ background: "#0a0a0a", border: "1px solid #1a1a1a", borderRadius: 4, transition: "border-color 0.3s" }}
                    onMouseEnter={(e) => (e.currentTarget.style.borderColor = "#330000")}
                    onMouseLeave={(e) => (e.currentTarget.style.borderColor = "#1a1a1a")}
                  >
                    <div style={{
                      width: 36, height: 36, border: "1px solid #330000", borderRadius: 4, flexShrink: 0,
                      display: "flex", alignItems: "center", justifyContent: "center",
                      color: "#cc0000", background: "rgba(204,0,0,0.06)",
                    }}>
                      <cert.Icon size={16} strokeWidth={1.6} />
                    </div>
                    <div>
                      <h4 style={{ fontFamily: "'Bebas Neue', sans-serif", color: "#e0e0e0", fontSize: "0.9rem", letterSpacing: "0.06em", marginBottom: "0.25rem" }}>
                        {cert.titulo}
                      </h4>
                      <p style={{ color: "#555", fontFamily: "'Crimson Pro', serif", fontSize: "0.82rem" }}>
                        {cert.instituicao} · {cert.data}
                      </p>
                      <span style={{
                        display: "inline-block", marginTop: "0.3rem",
                        fontSize: "0.6rem", padding: "2px 7px",
                        border: "1px solid #2a1010", color: "#cc0000",
                        fontFamily: "'Bebas Neue', sans-serif", letterSpacing: "0.08em",
                        background: "rgba(204,0,0,0.05)", borderRadius: 2,
                      }}>
                        {cert.tipo}
                      </span>
                    </div>
                  </div>
                </Reveal>
              ))}

              {/* Card placeholder para novos certs */}
              <Reveal delay={CERTS.length * 0.1}>
                <div className="flex items-center gap-3 p-4"
                  style={{ border: "1px dashed #1e1e1e", borderRadius: 4 }}>
                  <BookOpen size={15} style={{ color: "#2a2a2a" }} strokeWidth={1.5} />
                  <p style={{ color: "#2a2a2a", fontFamily: "'Crimson Pro', serif", fontSize: "0.85rem", fontStyle: "italic" }}>
                    Adicione mais certificações no array CERTS no Config.js...
                  </p>
                </div>
              </Reveal>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
