import { Wrench } from "lucide-react";
import { SKILL_CATEGORIES } from "../data/Config";
import { Reveal, SkillBar } from "../sections/UI";

export default function Skills() {
  return (
    <section id="skills" className="px-6 py-28">
      <div className="max-w-6xl mx-auto w-full">
        <Reveal>
          <p className="tracking-[0.3em] uppercase mb-3 flex items-center justify-center gap-2"
            style={{ color: "#cc0000", fontFamily: "'Bebas Neue', sans-serif", fontSize: "0.75rem" }}>
            <Wrench size={12} strokeWidth={2} /> Habilidades
          </p>
          <h2 className="font-black leading-none mb-4 text-center" style={{
            fontFamily: "'Bebas Neue', sans-serif",
            fontSize: "clamp(2.5rem, 6vw, 5rem)", color: "#f0f0f0",
          }}>Skills</h2>
          <p className="text-center mb-16 max-w-sm mx-auto"
            style={{ color: "#444", fontFamily: "'Crimson Pro', serif", fontSize: "0.95rem" }}>
            Tecnologias que utilizo no dia a dia.
          </p>
        </Reveal>

        <div className="grid md:grid-cols-3 gap-6">
          {SKILL_CATEGORIES.map((cat, i) => (
            <Reveal key={cat.label} delay={i * 0.1}>
              <div style={{ background: "#0a0a0a", border: "1px solid #1a1a1a", borderRadius: 4, padding: "1.75rem" }}>
                <div className="flex items-center gap-2 mb-5">
                  <cat.Icon size={16} style={{ color: "#cc0000" }} strokeWidth={1.7} />
                  <span style={{ fontFamily: "'Bebas Neue', sans-serif", color: "#e0e0e0", fontSize: "0.95rem", letterSpacing: "0.1em" }}>
                    {cat.label.toUpperCase()}
                  </span>
                </div>
                {cat.skills.map((s) => <SkillBar key={s.name} {...s} />)}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
