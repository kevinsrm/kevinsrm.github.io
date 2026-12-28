import { motion } from "framer-motion";
import { Activity, CalendarDays, FolderGit2, GitCommitHorizontal, GitPullRequest, type LucideIcon } from "lucide-react";
import { site } from "../data/site";
import { Counter } from "./Counter";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

type TerminalLine = { cmd?: string; out?: string; accent?: "cyan" | "violet" | "dim" };

const TERMINAL_LINES: TerminalLine[] = [
  { cmd: "whoami" },
  { out: "kevin — full-stack developer", accent: "cyan" },
  { cmd: "ls foco/" },
  { out: "web/  mobile/  automacao/  seguranca/" },
  { cmd: "cat stack.txt" },
  { out: "react · typescript · node · php · laravel" },
  { out: "kotlin · java · python · android · linux" },
  { cmd: "uptime" },
  { out: `${site.stats.years} anos construindo · ${site.stats.contributions} contribuições em 12 meses`, accent: "violet" },
];

const STAT_CARDS: { icon: LucideIcon; value: number; label: string; sub?: string }[] = [
  { icon: FolderGit2, value: site.stats.publicRepos, label: "Repositórios públicos" },
  { icon: Activity, value: site.stats.contributions, label: "Contribuições", sub: "últimos 12 meses" },
  { icon: GitCommitHorizontal, value: site.stats.commits, label: "Commits", sub: "últimos 12 meses" },
  { icon: GitPullRequest, value: site.stats.pullRequests, label: "Pull requests", sub: "últimos 12 meses" },
  { icon: CalendarDays, value: site.stats.years, label: "Anos de código", sub: `no GitHub desde ${site.profile.createdYear}` },
];

function Prompt() {
  return (
    <>
      <span className="text-cyan-300">kevinsrm@dev</span>
      <span className="text-slate-600">:</span>
      <span className="text-violet-300">~</span>
      <span className="text-slate-500">$</span>
    </>
  );
}

function Terminal() {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#070b16]/90 shadow-[0_30px_80px_-40px_rgba(34,211,238,0.35)]">
      <div className="flex items-center gap-2 border-b border-white/[0.06] bg-white/[0.02] px-4 py-3">
        <span className="size-2.5 rounded-full bg-pink-400/80" />
        <span className="size-2.5 rounded-full bg-violet-400/80" />
        <span className="size-2.5 rounded-full bg-cyan-400/80" />
        <span className="ml-3 truncate font-mono text-[11px] text-slate-500">kevinsrm@dev — zsh</span>
      </div>
      <div className="space-y-1.5 px-4 py-5 font-mono text-[12px] leading-relaxed sm:px-5 sm:text-[13px]">
        {TERMINAL_LINES.map((line, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -6 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ delay: 0.12 + i * 0.1, duration: 0.35 }}
          >
            {line.cmd ? (
              <p className="break-words">
                <Prompt /> <span className="text-slate-100">{line.cmd}</span>
              </p>
            ) : (
              <p
                className={
                  line.accent === "cyan"
                    ? "break-words text-cyan-200/90"
                    : line.accent === "violet"
                      ? "break-words text-violet-300/90"
                      : "break-words text-slate-400"
                }
              >
                {line.out}
              </p>
            )}
          </motion.div>
        ))}
        <p className="pt-1" aria-hidden="true">
          <Prompt /> <span className="caret" />
        </p>
      </div>
    </div>
  );
}

const FOCUS = ["Web", "Mobile", "Automação", "Segurança", "DevTools"];

export function About() {
  return (
    <section id="sobre" className="relative py-24 sm:py-28">
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <SectionHeading
          index="01"
          label="sobre"
          title={
            <>
              Código com propósito, do <span className="text-gradient">front ao sistema</span>.
            </>
          }
        />

        <div className="mt-12 grid gap-10 lg:grid-cols-[1.05fr_1fr] lg:items-center">
          <Reveal>
            <div className="space-y-5 text-base leading-relaxed text-slate-400 sm:text-lg">
              <p>
                Sou <strong className="font-medium text-slate-200">Kevin</strong>, desenvolvedor full-stack. Construo
                aplicações de ponta a ponta: interfaces que funcionam bem, backends organizados e ferramentas que resolvem
                problemas reais.
              </p>
              <p>
                Ao longo dos últimos anos isso virou um portfólio bem variado — de sistemas web em PHP e JavaScript a
                apps Android nativos em Kotlin, automações e utilitários de segurança em Python. O que conecta tudo é o
                gosto por entender como as coisas funcionam por baixo.
              </p>
              <div className="flex flex-wrap gap-2 pt-1">
                {FOCUS.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-white/[0.08] bg-white/[0.03] px-3.5 py-1.5 font-mono text-xs text-slate-300"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <Terminal />
          </Reveal>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {STAT_CARDS.map((card, i) => {
            const Icon = card.icon;
            return (
              <Reveal
                key={card.label}
                delay={i * 0.06}
                className={`h-full ${i === STAT_CARDS.length - 1 ? "col-span-2 sm:col-span-1" : ""}`}
              >
                <div className="group h-full rounded-2xl border border-white/[0.07] bg-white/[0.02] p-5 transition-colors hover:border-white/[0.14] hover:bg-white/[0.035]">
                  <Icon size={18} strokeWidth={1.8} className="text-cyan-300/80" />
                  <p className="mt-4 font-display text-3xl font-bold tracking-tight text-white">
                    <Counter value={card.value} />
                  </p>
                  <p className="mt-1 text-sm text-slate-400">{card.label}</p>
                  {card.sub ? <p className="mt-0.5 font-mono text-[11px] text-slate-600">{card.sub}</p> : null}
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
