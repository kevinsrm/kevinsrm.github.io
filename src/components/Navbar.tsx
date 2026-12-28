import { AnimatePresence, motion } from "framer-motion";
import { Mail, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa6";
import { site } from "../data/site";

const LINKS = [
  { href: "#sobre", label: "Sobre" },
  { href: "#stack", label: "Stack" },
  { href: "#projetos", label: "Projetos" },
  { href: "#atividade", label: "Atividade" },
  { href: "#contato", label: "Contato" },
];

const SECTION_IDS = ["inicio", "sobre", "stack", "projetos", "atividade", "contato"];

function useActiveSection() {
  const [active, setActive] = useState("inicio");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 },
    );
    for (const id of SECTION_IDS) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, []);

  return active;
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const active = useActiveSection();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || open ? "border-b border-white/[0.06] bg-[#05070f]/80 backdrop-blur-xl" : "border-b border-transparent"
      }`}
    >
      <nav aria-label="Navegação principal" className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <a href="#inicio" className="font-mono text-sm font-semibold tracking-tight text-white" onClick={() => setOpen(false)}>
          <span className="text-cyan-300">~/</span>kevinsrm<span className="animate-pulse text-cyan-300">_</span>
        </a>

        <div className="hidden items-center gap-1 md:flex">
          {LINKS.map((link) => {
            const isActive = active === link.href.slice(1);
            return (
              <a
                key={link.href}
                href={link.href}
                aria-current={isActive ? "true" : undefined}
                className={`relative rounded-full px-3.5 py-2 text-sm transition-colors ${
                  isActive ? "text-white" : "text-slate-400 hover:text-slate-200"
                }`}
              >
                {isActive ? (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 rounded-full border border-white/[0.08] bg-white/[0.05]"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                ) : null}
                <span className="relative">{link.label}</span>
              </a>
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          <a
            href={site.profile.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub de kevinsrm"
            className="hidden size-9 items-center justify-center rounded-full border border-white/[0.08] text-slate-300 transition-colors hover:border-white/20 hover:text-white sm:inline-flex"
          >
            <FaGithub size={15} />
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            className="inline-flex size-10 items-center justify-center rounded-full border border-white/[0.08] text-slate-200 md:hidden"
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>
    </header>

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 md:hidden"
          >
            <button
              type="button"
              aria-label="Fechar menu"
              onClick={() => setOpen(false)}
              className="absolute inset-0 h-full w-full cursor-default bg-[#05070f]/95 backdrop-blur-xl"
            />
            <nav id="mobile-menu" aria-label="Menu móvel" className="relative flex h-full flex-col justify-center px-8">
              <p className="font-mono text-xs uppercase tracking-[0.25em] text-slate-500">navegação</p>
              <ul className="mt-6 space-y-2">
                {LINKS.map((link, i) => (
                  <motion.li
                    key={link.href}
                    initial={{ opacity: 0, x: -14 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 + i * 0.05, duration: 0.3 }}
                  >
                    <a
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className="flex items-baseline gap-4 py-2 font-display text-3xl font-semibold tracking-tight text-slate-200 transition-colors hover:text-white"
                    >
                      <span className="font-mono text-xs text-cyan-300/80">0{i + 1}</span>
                      {link.label}
                    </a>
                  </motion.li>
                ))}
              </ul>
              <div className="mt-10 flex items-center gap-3">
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
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
