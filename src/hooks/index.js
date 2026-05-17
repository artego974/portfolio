import { useState, useEffect, useRef } from "react";
import { CONFIG } from "../data/config";

// ── Detecta se elemento entrou no viewport ───────────────────────────────────
export function useInView(threshold = 0.12) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setVisible(true); },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);

  return [ref, visible];
}

// ── Injeta favicon gerado via canvas ────────────────────────────────────────
export function useFavicon() {
  useEffect(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 64;
    canvas.height = 64;
    const ctx = canvas.getContext("2d");
    ctx.fillStyle = "#0d0d0d";
    ctx.fillRect(0, 0, 64, 64);
    ctx.fillStyle = "#cc0000";
    ctx.font = "bold 52px Arial Black, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("A", 32, 34);

    let link = document.querySelector("link[rel~='icon']");
    if (!link) {
      link = document.createElement("link");
      link.rel = "icon";
      document.head.appendChild(link);
    }
    link.type = "image/png";
    link.href = canvas.toDataURL();
    document.title = `${CONFIG.nome} · Dev Back-end`;
  }, []);
}

// ── Busca stats públicos do GitHub via API ───────────────────────────────────
export function useGitHubStats() {
  const [stats, setStats] = useState({ repos: null, stars: null });

  useEffect(() => {
    fetch(`https://api.github.com/users/${CONFIG.github}`)
      .then((r) => r.json())
      .then((d) => {
        const repos = d.public_repos ?? null;
        return fetch(`https://api.github.com/users/${CONFIG.github}/repos?per_page=100`)
          .then((r) => r.json())
          .then((list) => {
            const stars = Array.isArray(list)
              ? list.reduce((acc, r) => acc + (r.stargazers_count || 0), 0)
              : null;
            setStats({ repos, stars });
          });
      })
      .catch(() => {});
  }, []);

  return stats;
}