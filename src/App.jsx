// ╔══════════════════════════════════════════════════════════════════════╗
// ║              ARTHUR MATTJIE — PORTFÓLIO PESSOAL                     ║
// ║              React + TailwindCSS + Lucide React                      ║
// ╚══════════════════════════════════════════════════════════════════════╝

import { useFavicon } from "./hooks";
import { CursorGlow } from "./sections/UI";
import "./App.css";

// Componentes
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Formacao from "./components/Formacao";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  useFavicon();

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Crimson+Pro:ital,wght@0,400;0,600;1,400&display=swap');
        html  { scroll-behavior: smooth; }
        body  { background: #080808; overflow-x: hidden; }
        ::selection { background: #cc0000; color: #fff; }
        ::-webkit-scrollbar       { width: 3px; }
        ::-webkit-scrollbar-track { background: #0a0a0a; }
        ::-webkit-scrollbar-thumb { background: #cc0000; border-radius: 2px; }
        @keyframes bob         { 0%,100%{ transform:translateY(0); } 50%{ transform:translateY(7px); } }
        @keyframes spin        { to{ transform:rotate(360deg); } }
        @keyframes pulse-green { 0%,100%{ opacity:1; } 50%{ opacity:0.35; } }
        @keyframes pulse-yellow { 0%,100%{ opacity:1; } 50%{ opacity:0.6; } }
      `}</style>

      <CursorGlow />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Formacao />
        <Contact />
      </main>
      <Footer />
    </>
  );
}