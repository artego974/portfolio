import { GitBranch, Mail } from "lucide-react";
import { CONFIG } from "../data/Config";
import { LinkedinIcon, IconLink } from "../sections/UI";

const SOCIALS = [
  { href: `https://www.linkedin.com/in/${CONFIG.linkedin}/`, Icon: LinkedinIcon, label: "LinkedIn" },
  { href: `https://github.com/${CONFIG.github}`,             Icon: GitBranch,    label: "GitHub"   },
  { href: `mailto:${CONFIG.email}`,                          Icon: Mail,         label: "Email"    },
];

export default function Footer() {
  return (
    <footer
      className="py-6 sm:py-8 px-4 sm:px-6"
      style={{ borderTop: "1px solid #111", background: "#060606" }}
    >
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
        <p style={{
          color: "#2a2a2a", fontSize: "0.72rem",
          fontFamily: "'Bebas Neue', sans-serif", letterSpacing: "0.15em",
        }}>
          © 2026 {CONFIG.nome.toUpperCase()}
        </p>

        <div className="flex gap-2">
          {SOCIALS.map(({ href, Icon, label }) => (
            <IconLink key={label} href={href} Icon={Icon} label={label} size={15} />
          ))}
        </div>

        <p style={{ color: "#222", fontSize: "0.65rem", fontFamily: "'Crimson Pro', serif" }}>
          React · Tailwind · Lucide
        </p>
      </div>
    </footer>
  );
}