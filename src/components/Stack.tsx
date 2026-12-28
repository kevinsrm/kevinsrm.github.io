import { motion } from "framer-motion";
import type { CSSProperties } from "react";
import type { IconType } from "react-icons";
import { FaJava } from "react-icons/fa6";
import {
  SiAndroid,
  SiCss,
  SiDocker,
  SiExpress,
  SiFramer,
  SiGit,
  SiGithubactions,
  SiGnubash,
  SiHtml5,
  SiJavascript,
  SiKotlin,
  SiLaravel,
  SiLinux,
  SiMysql,
  SiNodedotjs,
  SiPhp,
  SiPython,
  SiReact,
  SiSqlite,
  SiTailwindcss,
  SiThreedotjs,
  SiTypescript,
  SiVite,
} from "react-icons/si";
import { site } from "../data/site";
import { EASE_OUT } from "../lib/motion";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

type Tech = { name: string; color: string; Icon: IconType };

const ROW_ONE: Tech[] = [
  { name: "React", color: "#61DAFB", Icon: SiReact },
  { name: "TypeScript", color: "#6BA6F5", Icon: SiTypescript },
  { name: "JavaScript", color: "#F7DF1E", Icon: SiJavascript },
  { name: "Node.js", color: "#5FA04E", Icon: SiNodedotjs },
  { name: "Express", color: "#E2E8F0", Icon: SiExpress },
  { name: "PHP", color: "#9BA2E8", Icon: SiPhp },
  { name: "Laravel", color: "#FF2D20", Icon: SiLaravel },
  { name: "Python", color: "#5AA9E6", Icon: SiPython },
  { name: "Kotlin", color: "#B18CFF", Icon: SiKotlin },
  { name: "Java", color: "#F89820", Icon: FaJava },
  { name: "Android", color: "#3DDC84", Icon: SiAndroid },
  { name: "MySQL", color: "#5FA8D8", Icon: SiMysql },
];

const ROW_TWO: Tech[] = [
  { name: "HTML5", color: "#E34F26", Icon: SiHtml5 },
  { name: "CSS", color: "#8B6FE8", Icon: SiCss },
  { name: "Tailwind CSS", color: "#38BDF8", Icon: SiTailwindcss },
  { name: "Three.js", color: "#E2E8F0", Icon: SiThreedotjs },
  { name: "Vite", color: "#A78BFA", Icon: SiVite },
  { name: "Framer Motion", color: "#F472B6", Icon: SiFramer },
  { name: "SQLite", color: "#7DD3FC", Icon: SiSqlite },
  { name: "Git", color: "#F05032", Icon: SiGit },
  { name: "GitHub Actions", color: "#58A6FF", Icon: SiGithubactions },
  { name: "Linux", color: "#FCC624", Icon: SiLinux },
  { name: "Bash", color: "#4EAA25", Icon: SiGnubash },
  { name: "Docker", color: "#2496ED", Icon: SiDocker },
];

function Marquee({ items, reverse = false, duration = 44 }: { items: Tech[]; reverse?: boolean; duration?: number }) {
  const loop = [...items, ...items];
  return (
    <div className="marquee mask-fade-x overflow-hidden py-1">
      <div
        className={`${reverse ? "marquee-track-reverse" : "marquee-track"} flex w-max`}
        style={{ "--marquee-duration": `${duration}s` } as CSSProperties}
      >
        {loop.map((tech, i) => {
          const Icon = tech.Icon;
          return (
            <div
              key={`${tech.name}-${i}`}
              aria-hidden={i >= items.length}
              className="mr-3 flex shrink-0 items-center gap-2.5 rounded-full border border-white/[0.07] bg-white/[0.025] px-4 py-2.5 font-mono text-[13px] text-slate-300 transition-colors hover:border-white/15 hover:bg-white/[0.05]"
            >
              <Icon size={17} style={{ color: tech.color }} aria-hidden />
              {tech.name}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function Stack() {
  const totalBytes = site.languages.reduce((sum, lang) => sum + lang.bytes, 0);
  const totalLabel = `${(totalBytes / 1_000_000).toFixed(1).replace(".", ",")} MB de código`;

  return (
    <section id="stack" className="relative py-24 sm:py-28">
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <SectionHeading
          index="02"
          label="stack"
          title={
            <>
              Ferramentas que eu uso para <span className="text-gradient">tirar ideias do papel</span>.
            </>
          }
          description="Do frontend ao Android, passando por automação e segurança — cada projeto escolhe a ferramenta certa."
        />
      </div>

      <div className="mt-12 space-y-3">
        <Marquee items={ROW_ONE} duration={44} />
        <Marquee items={ROW_TWO} reverse duration={50} />
      </div>

      <div className="mx-auto mt-12 w-full max-w-6xl px-5 sm:px-8">
        <Reveal>
          <div className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-6 sm:p-8">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <h3 className="font-display text-xl font-semibold tracking-tight text-white">
                  Linguagens nos repositórios públicos
                </h3>
                <p className="mt-1 font-mono text-xs text-slate-500">distribuição por bytes de código · {totalLabel}</p>
              </div>
            </div>

            <div className="mt-6 flex h-3.5 w-full overflow-hidden rounded-full bg-white/[0.04]">
              {site.languages.map((lang, i) => (
                <motion.div
                  key={lang.name}
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.9, delay: 0.08 * i, ease: EASE_OUT }}
                  className="h-full transition-[filter] hover:brightness-125"
                  style={{
                    width: `${lang.pct}%`,
                    background: lang.color,
                    transformOrigin: "left center",
                  }}
                  title={`${lang.name} — ${lang.pct}%`}
                />
              ))}
            </div>

            <ul className="mt-6 grid grid-cols-2 gap-x-6 gap-y-3 sm:grid-cols-4">
              {site.languages.map((lang) => (
                <li key={lang.name} className="flex items-center justify-between gap-3 font-mono text-xs">
                  <span className="flex min-w-0 items-center gap-2 text-slate-300">
                    <span className="size-2 shrink-0 rounded-[3px]" style={{ background: lang.color }} />
                    <span className="truncate">{lang.name}</span>
                  </span>
                  <span className="text-slate-500">{lang.pct.toFixed(1).replace(".", ",")}%</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
