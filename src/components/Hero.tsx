import { Component, lazy, Suspense, useEffect, useState, type ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, Mail } from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa6";
import { site } from "../data/site";
import { EASE_OUT } from "../lib/motion";

const HeroScene = lazy(() => import("./HeroScene"));

const ROLES = [
  "Full-Stack Developer",
  "Web · React · Node · PHP",
  "Android · Kotlin · Java",
  "Automação · Segurança · Python",
];

function useTypewriter(words: string[]) {
  const reduced = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (reduced) {
      setText(words[0]);
      return;
    }
    const word = words[index % words.length];
    if (!deleting && text === word) {
      const hold = window.setTimeout(() => setDeleting(true), 1700);
      return () => window.clearTimeout(hold);
    }
    if (deleting && text === "") {
      setDeleting(false);
      setIndex((i) => (i + 1) % words.length);
      return;
    }
    const timer = window.setTimeout(
      () => {
        setText(deleting ? word.slice(0, Math.max(0, text.length - 1)) : word.slice(0, text.length + 1));
      },
      deleting ? 32 : 62,
    );
    return () => window.clearTimeout(timer);
  }, [text, deleting, index, words, reduced]);

  return text;
}

class SceneBoundary extends Component<{ children: ReactNode; fallback: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

function HeroOrb() {
  return (
    <div className="flex h-full w-full items-center justify-center" aria-hidden="true">
      <div className="orb-fallback" />
    </div>
  );
}

export function Hero() {
  const typed = useTypewriter(ROLES);
  const reduced = useReducedMotion();
  const [webgl, setWebgl] = useState<boolean | null>(null);

  useEffect(() => {
    try {
      const canvas = document.createElement("canvas");
      const ok = Boolean(window.WebGLRenderingContext && (canvas.getContext("webgl2") || canvas.getContext("webgl")));
      setWebgl(ok);
    } catch {
      setWebgl(false);
    }
  }, []);

  const show3d = webgl === true && !reduced;

  return (
    <section id="inicio" className="relative flex min-h-[100svh] items-center overflow-hidden pb-24 pt-28 sm:pt-32">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 select-none lg:left-[34%]">
        <div className="h-full w-full">
          {show3d ? (
            <SceneBoundary fallback={<HeroOrb />}>
              <Suspense fallback={<HeroOrb />}>
                <HeroScene />
              </Suspense>
            </SceneBoundary>
          ) : (
            <HeroOrb />
          )}
        </div>
        <div className="absolute inset-0 bg-[#05070f]/55 lg:hidden" />
        <div className="absolute inset-0 hidden bg-gradient-to-r from-[#05070f] via-[#05070f]/35 to-transparent lg:block" />
        <div className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-[#05070f] to-transparent" />
        <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#05070f]/80 to-transparent" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-6xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE_OUT }}
            className="inline-flex items-center gap-2.5 rounded-full border border-white/[0.08] bg-white/[0.03] px-4 py-1.5 font-mono text-xs text-slate-300 backdrop-blur"
          >
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-cyan-400 opacity-60" />
              <span className="relative inline-flex size-2 rounded-full bg-cyan-400" />
            </span>
            {site.profile.role}
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.08, ease: EASE_OUT }}
            className="mt-6 font-display text-[clamp(4rem,13vw,8.5rem)] font-bold leading-[0.85] tracking-[-0.05em] text-white"
          >
            Kevin<span className="text-gradient">.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.16, ease: EASE_OUT }}
            className="mt-6 max-w-2xl font-display text-2xl font-semibold leading-[1.2] tracking-tight text-slate-100 sm:text-3xl lg:text-[2.15rem]"
          >
            Construo software de <span className="text-gradient">ponta a ponta</span>.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.24, ease: EASE_OUT }}
            className="mt-4"
          >
            <p className="sr-only">{site.profile.role}</p>
            <p aria-hidden="true" className="font-mono text-sm text-cyan-300/90 sm:text-base">
              <span className="mr-2 text-slate-600">$</span>
              {typed}
              <span className="caret" />
            </p>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.32, ease: EASE_OUT }}
            className="mt-6 max-w-xl text-base leading-relaxed text-slate-400 sm:text-lg"
          >
            Aplicações web, apps Android, automações e ferramentas de segurança — da interface ao detalhe que faz tudo
            funcionar.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4, ease: EASE_OUT }}
            className="mt-9 flex flex-wrap items-center gap-3"
          >
            <a href="#projetos" className="btn-primary group">
              Ver projetos
              <ArrowDown size={16} className="transition-transform duration-300 group-hover:translate-y-0.5" />
            </a>
            <a href={site.profile.github} target="_blank" rel="noreferrer" className="btn-ghost">
              <FaGithub size={17} />
              GitHub
            </a>
            <div className="ml-1 flex items-center gap-2">
              <a href={site.profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="icon-btn">
                <FaLinkedinIn size={16} />
              </a>
              <a href={`mailto:${site.profile.email}`} aria-label="Enviar e-mail" className="icon-btn">
                <Mail size={17} />
              </a>
            </div>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.55 }}
            className="mt-9 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-slate-500"
          >
            <span>
              <span className="text-slate-300">{site.stats.publicRepos}</span> repositórios públicos
            </span>
            <span className="text-slate-700">/</span>
            <span>
              <span className="text-slate-300">{site.stats.contributions}</span> contribuições em 12 meses
            </span>
            <span className="text-slate-700">/</span>
            <span>
              <span className="text-slate-300">{site.stats.years}</span> anos de código
            </span>
          </motion.p>
        </div>
      </div>

      <a
        href="#sobre"
        aria-label="Rolar para a seção Sobre"
        className="absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 font-mono text-[10px] uppercase tracking-[0.3em] text-slate-500 transition-colors hover:text-slate-300 lg:flex"
      >
        scroll
        <span className="relative h-9 w-px overflow-hidden bg-white/10">
          <motion.span
            className="absolute inset-x-0 top-0 h-3 bg-gradient-to-b from-cyan-300 to-transparent"
            animate={{ y: [-14, 36] }}
            transition={{ duration: 1.9, repeat: Infinity, ease: "easeInOut" }}
          />
        </span>
      </a>
    </section>
  );
}
