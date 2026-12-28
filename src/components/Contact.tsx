import { useEffect, useRef, useState } from "react";
import { ArrowUp, Check, Copy, Mail } from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa6";
import { site } from "../data/site";
import { Reveal } from "./Reveal";

export function Contact() {
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timer.current) window.clearTimeout(timer.current);
    };
  }, []);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(site.profile.email);
    } catch {
      const area = document.createElement("textarea");
      area.value = site.profile.email;
      area.style.position = "fixed";
      area.style.opacity = "0";
      document.body.appendChild(area);
      area.select();
      try {
        document.execCommand("copy");
      } catch {
        /* clipboard bloqueado */
      }
      area.remove();
    }
    setCopied(true);
    if (timer.current) window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCopied(false), 2000);
  }

  return (
    <section id="contato" className="relative pb-10 pt-24 sm:pt-28">
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-white/[0.08] bg-white/[0.02] px-6 py-14 text-center sm:px-12 sm:py-20">
            <div aria-hidden="true" className="pointer-events-none absolute inset-0">
              <div className="bg-grid mask-center absolute inset-0 opacity-50" />
              <div className="absolute -left-24 top-0 size-72 rounded-full bg-cyan-500/15 blur-[110px]" />
              <div className="absolute -right-16 bottom-0 size-72 rounded-full bg-violet-600/20 blur-[110px]" />
            </div>

            <div className="relative">
              <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-cyan-300/80">
                <span className="text-slate-500">05</span> / contato
              </p>
              <h2 className="mx-auto mt-5 max-w-2xl font-display text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl">
                Vamos construir algo <span className="text-gradient">juntos</span>?
              </h2>
              <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-slate-400 sm:text-lg">
                Aberto a colaborações, projetos e boas ideias. Me chama por e-mail ou em qualquer uma das redes.
              </p>

              <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
                <a href={`mailto:${site.profile.email}`} className="btn-primary">
                  <Mail size={17} />
                  Enviar e-mail
                </a>
                <button type="button" onClick={copyEmail} className="btn-ghost" aria-live="polite">
                  {copied ? <Check size={16} className="text-emerald-400" /> : <Copy size={15} />}
                  {copied ? "Copiado!" : "Copiar e-mail"}
                </button>
              </div>

              <div className="mt-8 flex items-center justify-center gap-3">
                <a href={site.profile.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="icon-btn">
                  <FaGithub size={17} />
                </a>
                <a href={site.profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="icon-btn">
                  <FaLinkedinIn size={16} />
                </a>
                <a href={`mailto:${site.profile.email}`} aria-label="E-mail" className="icon-btn">
                  <Mail size={17} />
                </a>
              </div>

              <p className="mt-6 font-mono text-xs text-slate-500">{site.profile.email}</p>
            </div>
          </div>
        </Reveal>

        <footer className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/[0.06] pb-8 pt-8 font-mono text-xs text-slate-500 sm:flex-row">
          <p>© 2026 Kevin · kevinsrm</p>
          <p className="text-slate-600">feito com react + three.js + tailwind</p>
          <a href="#inicio" className="inline-flex items-center gap-1.5 transition-colors hover:text-slate-300">
            voltar ao topo <ArrowUp size={13} />
          </a>
        </footer>
      </div>
    </section>
  );
}
