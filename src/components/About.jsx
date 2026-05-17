import { User, MapPin, Terminal, Database, Code, Globe, Cpu, BookOpen } from "lucide-react";
import { CONFIG, IMG } from "../data/Config";
import { Reveal } from "../sections/UI";

const INTERESTS = [
  { Icon: Terminal, label: "Back-end"       },
  { Icon: Database, label: "Banco de Dados" },
  { Icon: Code,     label: "APIs REST"      },
  { Icon: Globe,    label: "Dev Web"        },
  { Icon: Cpu,      label: "Eng. Software"  },
  { Icon: BookOpen, label: "Aprendizado"    },
];

export default function About() {
  return (
    <section
      id="sobre"
      className="px-4 sm:px-6 py-20 sm:py-28"
    >
      <div className="max-w-6xl mx-auto w-full">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">

          {/* ── Foto ── */}
          <Reveal delay={0}>
            {/* Em mobile: centraliza e limita tamanho */}
            <div className="relative flex justify-center md:justify-start mx-auto md:mx-0 max-w-xs sm:max-w-sm md:max-w-none">
              {/* Frame vermelho deslocado */}
              <div
                className="absolute"
                style={{
                  inset: 0, border: "1px solid #cc0000",
                  transform: "translate(12px, 12px)", borderRadius: 2,
                }}
              />
              <img
                src={IMG.foto}
                alt="Arthur Mattjie"
                className="relative w-full object-cover"
                style={{
                  borderRadius: 2,
                  filter: "grayscale(15%) contrast(1.05)",
                  maxHeight: "clamp(280px, 50vw, 460px)",
                }}
              />
              {/* Badge cidade */}
              <div
                className="absolute -bottom-4 sm:-bottom-5 -right-3 sm:-right-5 flex items-center gap-2 px-3 sm:px-4 py-2 sm:py-3"
                style={{ background: "#0d0d0d", border: "1px solid #cc0000", borderRadius: 4 }}
              >
                <MapPin size={12} style={{ color: "#cc0000" }} strokeWidth={1.8} />
                <span style={{
                  fontFamily: "'Bebas Neue', sans-serif", color: "#ccc",
                  fontSize: "clamp(0.6rem, 1.5vw, 0.72rem)", letterSpacing: "0.1em",
                }}>
                  {CONFIG.cidade.toUpperCase()}
                </span>
              </div>
            </div>
          </Reveal>

          {/* ── Texto ── */}
          <div className="mt-10 md:mt-0">
            <Reveal delay={0.1}>
              <p
                className="tracking-[0.28em] uppercase mb-3 flex items-center gap-2"
                style={{ color: "#cc0000", fontFamily: "'Bebas Neue', sans-serif", fontSize: "0.72rem" }}
              >
                <User size={12} strokeWidth={2} /> Sobre Mim
              </p>
              <h2
                className="font-black leading-none mb-6 sm:mb-8"
                style={{
                  fontFamily: "'Bebas Neue', sans-serif",
                  fontSize:   "clamp(2rem, 5vw, 4rem)", color: "#f0f0f0",
                }}
              >
                Dev com foco em<br />
                <span style={{ color: "#cc0000" }}>Back-end</span>
              </h2>
            </Reveal>

            <Reveal delay={0.18}>
              <p
                className="mb-4 sm:mb-5 leading-relaxed"
                style={{ color: "#777", fontFamily: "'Crimson Pro', serif", fontSize: "clamp(0.95rem, 2vw, 1.05rem)" }}
              >
                Apaixonado por tecnologia desde jovem, com foco em construir sistemas eficientes e bem
                estruturados. Minha especialidade está no back-end — APIs, banco de dados relacionais e
                arquitetura de software limpa.
              </p>
              <p
                className="mb-6 sm:mb-8 leading-relaxed"
                style={{ color: "#777", fontFamily: "'Crimson Pro', serif", fontSize: "clamp(0.95rem, 2vw, 1.05rem)" }}
              >
                Concluí o Técnico em Desenvolvimento de Sistemas no SENAC em agosto de 2025 e estou buscando
                minha primeira experiência profissional para aplicar meus conhecimentos em projetos reais.
              </p>
            </Reveal>

            {/* Interesses — grid responsivo */}
            <Reveal delay={0.24}>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {INTERESTS.map(({ Icon, label }) => (
                  <div
                    key={label}
                    className="flex items-center gap-2 px-3 py-2.5"
                    style={{ border: "1px solid #1a1a1a", borderRadius: 4, background: "#0a0a0a" }}
                  >
                    <Icon size={13} style={{ color: "#cc0000", flexShrink: 0 }} strokeWidth={1.7} />
                    <span style={{
                      color: "#666", fontFamily: "'Bebas Neue', sans-serif",
                      fontSize: "clamp(0.6rem, 1.5vw, 0.68rem)", letterSpacing: "0.06em",
                    }}>
                      {label}
                    </span>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}