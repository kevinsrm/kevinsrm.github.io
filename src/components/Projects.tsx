import { motion, useMotionValue, useSpring } from "framer-motion";
import { ArrowUpRight, Bot, Braces, Download, Gauge, Radar, ShieldCheck, type LucideIcon } from "lucide-react";
import { useRef, type CSSProperties, type MouseEvent } from "react";
import { FaGithub } from "react-icons/fa6";
import { PROJECTS, type Project } from "../data/projects";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const ICONS: Record<Project["icon"], LucideIcon> = {
  shield: ShieldCheck,
  braces: Braces,
  gauge: Gauge,
  radar: Radar,
  download: Download,
  bot: Bot,
};

const SPAN_CLASS: Record<Project["span"], string> = {
  half: "md:col-span-3",
  third: "md:col-span-3 lg:col-span-2",
  full: "md:col-span-6",
};

function StepsPanel({ project }: { project: Project }) {
  if (!project.steps) return null;
  return (
    <div className="relative w-full overflow-hidden rounded-xl border border-white/[0.07] bg-[#060a14]/85 lg:w-[44%] lg:shrink-0">
      <div className="flex items-center gap-2 border-b border-white/[0.06] px-4 py-2.5">
        <span className="size-2 rounded-full bg-pink-400/70" />
        <span className="size-2 rounded-full bg-violet-400/70" />
        <span className="size-2 rounded-full bg-cyan-400/70" />
        <span className="ml-2 font-mono text-[10px] text-slate-500">accessibility_service.log</span>
      </div>
      <ol className="space-y-3 px-4 py-4 font-mono text-[11.5px] text-slate-400">
        {project.steps.map((step, i) => (
          <li key={step} className="flex items-start gap-3">
            <span className="mt-px text-[10px] text-[color:var(--accent)]">{String(i + 1).padStart(2, "0")}</span>
            <span className="leading-relaxed">{step}</span>
          </li>
        ))}
      </ol>
      <div className="border-t border-white/[0.06] px-4 py-2.5 font-mono text-[10px] text-slate-500">
        <span className="text-emerald-400">✓</span> ciclo concluído · <span className="text-slate-400">próxima tarefa…</span>
      </div>
    </div>
  );
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const ref = useRef<HTMLAnchorElement>(null);
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const springX = useSpring(rotateX, { stiffness: 220, damping: 22, mass: 0.6 });
  const springY = useSpring(rotateY, { stiffness: 220, damping: 22, mass: 0.6 });
  const Icon = ICONS[project.icon];
  const isWide = project.span === "full";

  function handleMove(event: MouseEvent<HTMLAnchorElement>) {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;
    rotateX.set((0.5 - py) * 7);
    rotateY.set((px - 0.5) * 9);
    el.style.setProperty("--mx", `${px * 100}%`);
    el.style.setProperty("--my", `${py * 100}%`);
  }

  function handleLeave() {
    rotateX.set(0);
    rotateY.set(0);
  }

  return (
    <Reveal delay={Math.min(index * 0.06, 0.3)} className={`${SPAN_CLASS[project.span]} h-full`}>
      <div className="h-full" style={{ "--accent": project.accent, "--accent2": project.accent2 } as CSSProperties}>
        <motion.a
          ref={ref}
          href={`https://github.com/kevinsrm/${project.repo}`}
          target="_blank"
          rel="noreferrer"
          onMouseMove={handleMove}
          onMouseLeave={handleLeave}
          style={{ rotateX: springX, rotateY: springY, transformPerspective: 1100 }}
          className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/[0.07] bg-[#0a101f]/70 p-6 transition-colors duration-300 hover:border-white/[0.16] sm:p-7"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            style={{
              background:
                "radial-gradient(520px circle at var(--mx, 50%) var(--my, 0%), color-mix(in srgb, var(--accent) 15%, transparent), transparent 62%)",
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-10 top-0 h-px opacity-60"
            style={{ background: "linear-gradient(90deg, transparent, var(--accent), transparent)" }}
          />
          <Icon
            aria-hidden="true"
            strokeWidth={0.9}
            className="pointer-events-none absolute -right-6 -top-6 size-40 text-white/[0.03] transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-105"
          />

          <div className="relative flex items-start justify-between gap-4">
            <div className="icon-tile flex size-12 items-center justify-center rounded-xl">
              <Icon size={22} strokeWidth={1.8} />
            </div>
            <div className="flex items-center gap-2.5 font-mono text-[11px] text-slate-500">
              <span className="inline-flex items-center gap-1.5">
                <span className="size-1.5 rounded-full" style={{ background: project.langColor }} />
                {project.lang}
              </span>
              <span className="text-slate-700">/</span>
              <span>{String(index + 1).padStart(2, "0")}</span>
            </div>
          </div>

          <div className={`relative mt-6 flex flex-1 flex-col ${isWide ? "lg:flex-row lg:items-stretch lg:gap-10" : ""}`}>
            <div className="flex flex-1 flex-col">
              <h3 className="font-display text-2xl font-semibold tracking-tight text-white">{project.name}</h3>
              <p className="mt-1.5 font-medium text-slate-300">{project.tagline}</p>
              <p className="mt-3 text-[15px] leading-relaxed text-slate-400">{project.description}</p>

              {project.metrics ? (
                <dl className="mt-5 grid grid-cols-3 gap-3">
                  {project.metrics.map((metric) => (
                    <div key={metric.label} className="rounded-xl border border-white/[0.06] bg-white/[0.02] px-3 py-2.5">
                      <dt className="sr-only">{metric.label}</dt>
                      <dd>
                        <span className="block font-display text-xl font-semibold text-white">{metric.value}</span>
                        <span className="mt-0.5 block font-mono text-[10px] uppercase tracking-wider text-slate-500">
                          {metric.label}
                        </span>
                      </dd>
                    </div>
                  ))}
                </dl>
              ) : null}

              <div className="mt-5 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-white/[0.07] bg-white/[0.025] px-3 py-1 font-mono text-[11px] text-slate-400 transition-colors group-hover:border-white/10 group-hover:text-slate-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {isWide ? <StepsPanel project={project} /> : null}
          </div>

          <div className="relative mt-6 flex items-center justify-between border-t border-white/[0.06] pt-4 font-mono text-xs text-slate-500">
            <span className="inline-flex items-center gap-2 text-slate-400 transition-colors group-hover:text-white">
              <FaGithub size={14} />
              Ver repositório
            </span>
            <span className="card-arrow">
              <ArrowUpRight size={15} />
            </span>
          </div>
        </motion.a>
      </div>
    </Reveal>
  );
}

export function Projects() {
  return (
    <section id="projetos" className="relative py-24 sm:py-28">
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <SectionHeading
          index="03"
          label="projetos"
          title={
            <>
              Repositórios que <span className="text-gradient">saíram do rascunho</span>.
            </>
          }
          description="Uma seleção do que há de mais interessante no GitHub — segurança, mobile, ferramentas de desenvolvimento e automação."
        />

        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-6">
          {PROJECTS.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>

        <Reveal className="mt-10 flex justify-center">
          <a
            href="https://github.com/kevinsrm?tab=repositories"
            target="_blank"
            rel="noreferrer"
            className="btn-ghost"
          >
            <FaGithub size={16} />
            Ver todos os repositórios
            <ArrowUpRight size={15} />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
