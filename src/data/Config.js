// ╔══════════════════════════════════════════════════════════════╗
// ║  config.js — Edite aqui para atualizar todo o portfólio     ║
// ╠══════════════════════════════════════════════════════════════╣
// ║  TODO [CV]       → Substitua "#" pelo link real do PDF      ║
// ║  TODO [CERTS]    → Adicione certificações no array CERTS    ║
// ║  TODO [TIMELINE] → Preencha os marcos da sua jornada        ║
// ║  TODO [PROJETOS] → Descomente PROJECTS e a seção no App     ║
// ╚══════════════════════════════════════════════════════════════╝

import {
  Globe, Terminal, Database, Code2,
  GraduationCap, Award, Star,
} from "lucide-react";

// ── Dados pessoais ────────────────────────────────────────────────────────────
export const CONFIG = {
  nome:         "Arthur Mattjie",
  titulo:       "Técnico em Desenvolvimento de Sistemas",
  subtitulo:    "Desenvolvedor Full-stack, foco em Back-end · Disponível para Estágio & Freela",
  descricao:    "Construo sistemas robustos e escaláveis do servidor à interface, com foco em back-end, APIs REST e bancos de dados relacionais.",
  cidade:       "Esteio, RS — Brasil",
  email:        "arthurcmattjie@gmail.com",
  github:       "artego974",
  linkedin:     "arthur-cidade-mattjie",
  // TODO [CV] → substitua "#" pelo link do PDF hospedado (Google Drive, Vercel etc.):
  curriculoPDF: " https://drive.google.com/uc?export=download&id=19UdhFXpquvXeG_4f5Nj_izqHZbKTQ5iI",
};

export const IMG = {
  logo: "/img/logo.svg",
  foto: "/img/foto.png",
};

// ── Skills ────────────────────────────────────────────────────────────────────
export const SKILL_CATEGORIES = [
  {
    label: "Front-end",
    Icon:  Globe,
    skills: [
      { name: "HTML",        nivel: "Avançado",      pct: 90 },
      { name: "CSS",         nivel: "Avançado",      pct: 88 },
      { name: "JavaScript",  nivel: "Avançado",      pct: 85 },
      { name: "React",       nivel: "Intermediário", pct: 65 },
      { name: "TailwindCSS", nivel: "Intermediário", pct: 68 },
    ],
  },
  {
    label: "Back-end",
    Icon:  Terminal,
    skills: [
      { name: "Node.js",    nivel: "Avançado",      pct: 82 },
      { name: "Express",    nivel: "Avançado",      pct: 84 },
      { name: "TypeScript", nivel: "Avançado",      pct: 78 },
      { name: "TypeORM",    nivel: "Avançado",      pct: 76 },
      { name: "Java",       nivel: "Intermediário", pct: 60 },
    ],
  },
  {
    label: "Banco de Dados",
    Icon:  Database,
    skills: [
      { name: "SQL", nivel: "Avançado", pct: 80 },
    ],
  },
];

// ── Certificações ─────────────────────────────────────────────────────────────
// TODO [CERTS] → adicione mais objetos abaixo seguindo o mesmo padrão
export const CERTS = [
  {
    titulo:      "Técnico em Desenvolvimento de Sistemas",
    instituicao: "SENAC",
    data:        "Ago 2025",
    tipo:        "Diploma",
    Icon:        GraduationCap,
  },
  // { titulo: "Formação Node.js",       instituicao: "Rocketseat", data: "2024", tipo: "Certificado", Icon: Award },
  // { titulo: "JavaScript Completo",    instituicao: "Alura",      data: "2024", tipo: "Certificado", Icon: Award },
  // { titulo: "SQL para Devs",          instituicao: "DIO",        data: "2024", tipo: "Certificado", Icon: Award },
];

// ── Timeline ──────────────────────────────────────────────────────────────────
// TODO [TIMELINE] → preencha desc de cada marco com suas próprias palavras
export const TIMELINE_ITEMS = [
  {
    ano:    "2024",
    titulo: "Início no SENAC",
    desc:   "Ingresso no curso Técnico em Desenvolvimento de Sistemas.",
    Icon:   GraduationCap,
  },
  {
    ano:    "2024",
    titulo: "Exploração de Back-end",
    desc:   "Criação de APIs REST com Node.js, Express e TypeORM, focando em arquitetura limpa e boas práticas.", 
    Icon:   Terminal,
  },
  {
    ano:    "2025",
    titulo: "Primeiro Projeto Full-stack",
    desc:   "Desenvolvimento de sistema clínico funcional com design intuitivo, simulando um ambiente real de trabalho.", 
    Icon:   Code2,
  },
  {
    ano:    "Ago 2025",
    titulo: "Conclusão do Técnico",
    desc:   "Conclusão do curso técnico no SENAC com foco em back-end e banco de dados.",
    Icon:   Award,
  },
  {
    ano:    "Out 2025",
    titulo: "Educa TEA",
    desc:   "Realização de projeto voluntário para necessidade das escolas, desenvolvendo plataforma ensino sobre alunos TEA.",
    Icon:   Award,
  },
  {
    ano:    "Hoje",
    titulo: "Disponível para Estágio & Freela",
    desc:   "Buscando oportunidades para aplicar e expandir meus conhecimentos em projetos reais.",
    Icon:   Star,
  },
];

// ── Projetos — comentados ─────────────────────────────────────────────────────
// TODO [PROJETOS] → descomente e preencha url / demo de cada projeto
/*
export const PROJECTS = [
  {
    num:      "01",
    title:    "GameWave",
    desc:     "Plataforma de criação e gerenciamento de campeonatos de jogos virtuais — projeto de TCC.",
    problema: "Ausência de ferramentas simples para organizar campeonatos amadores de e-sports.",
    url:      "https://github.com/artego974/GameWave",
    demo:     "", // TODO [PROJETOS] → link ao vivo (Vercel, Render...)
    tags:     ["Full-stack", "TCC", "Node.js"],
    Icon:     Globe,
  },
  {
    num:      "02",
    title:    "Loja Full-stack",
    desc:     "E-commerce com CRUD completo para produtos, autenticação e integração com banco de dados.",
    problema: "Prática de arquitetura REST com autenticação e persistência de dados.",
    url:      "https://github.com/artego974/Back-end-TDS/tree/main/aula%208",
    demo:     "",
    tags:     ["Node.js", "SQL", "CRUD"],
    Icon:     Database,
  },
  {
    num:      "03",
    title:    "Clínica",
    desc:     "Sistema clínico funcional com design intuitivo desenvolvido como atividade escolar.",
    problema: "Simulação de sistema real com cadastro de pacientes e consultas.",
    url:      "https://github.com/artego974/clinica-simulado-fullstack",
    demo:     "",
    tags:     ["HTML/CSS", "JS", "Full-stack"],
    Icon:     Code2,
  },
];
*/