import { useMemo, useRef, useState, type MouseEvent } from "react";
import { site } from "../data/site";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const CELL = 11;
const GAP = 3;
const STEP = CELL + GAP;
const LEFT = 30;
const TOP = 18;
const FILLS = ["rgba(148,163,184,0.08)", "#0e4f63", "#0e7490", "#0891b2", "#67e8f9"];
const MONTHS = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];

type Cell = { date: string; count: number; level: number; row: number; x: number; y: number };
type Tip = { left: number; top: number; below: boolean; count: number; date: string };

function formatDate(iso: string) {
  const d = new Date(`${iso}T00:00:00Z`);
  return `${String(d.getUTCDate()).padStart(2, "0")} ${MONTHS[d.getUTCMonth()]} ${d.getUTCFullYear()}`;
}

function monthYear(iso: string) {
  const d = new Date(`${iso}T00:00:00Z`);
  return `${MONTHS[d.getUTCMonth()]} ${d.getUTCFullYear()}`;
}

function pluralize(count: number) {
  return `${count} contribuiç${count === 1 ? "ão" : "ões"}`;
}

export function Activity() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [tip, setTip] = useState<Tip | null>(null);

  const { cells, labels, width, height, activeDays, longestStreak } = useMemo(() => {
    const weeks = site.contributions.weeks;
    const cells: Cell[] = [];
    const labels: { col: number; text: string }[] = [];
    let lastMonth = -1;

    weeks.forEach((week, col) => {
      for (const day of week) {
        const date = new Date(`${day.d}T00:00:00Z`);
        const row = date.getUTCDay();
        cells.push({
          date: day.d,
          count: day.c,
          level: day.l,
          row,
          x: LEFT + col * STEP,
          y: TOP + row * STEP,
        });
        if (date.getUTCDate() === 1 && date.getUTCMonth() !== lastMonth) {
          lastMonth = date.getUTCMonth();
          if (col > 0) labels.push({ col, text: MONTHS[date.getUTCMonth()] });
        }
      }
    });

    let active = 0;
    let current = 0;
    let longest = 0;
    for (const week of weeks) {
      for (const day of week) {
        if (day.c > 0) {
          active += 1;
          current += 1;
          if (current > longest) longest = current;
        } else {
          current = 0;
        }
      }
    }

    return {
      cells,
      labels,
      width: LEFT + weeks.length * STEP + 2,
      height: TOP + 7 * STEP + 2,
      activeDays: active,
      longestStreak: longest,
    };
  }, []);

  function handleEnter(event: MouseEvent<SVGRectElement>, cell: Cell) {
    const wrap = wrapRef.current;
    if (!wrap) return;
    const box = wrap.getBoundingClientRect();
    const rect = event.currentTarget.getBoundingClientRect();
    const center = rect.left + rect.width / 2 - box.left;
    const below = cell.row <= 1;
    setTip({
      left: Math.min(Math.max(center, 84), Math.max(84, box.width - 84)),
      top: below ? rect.bottom - box.top + 8 : rect.top - box.top - 8,
      below,
      count: cell.count,
      date: cell.date,
    });
  }

  const weekdayLabels = [
    { row: 1, label: "seg" },
    { row: 3, label: "qua" },
    { row: 5, label: "sex" },
  ];

  return (
    <section id="atividade" className="relative py-24 sm:py-28">
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <SectionHeading
          index="04"
          label="atividade"
          title={
            <>
              Ritmo de <span className="text-gradient">construção</span>.
            </>
          }
          description="Cada quadradinho é um commit, uma issue ou um pull request — o histórico real dos últimos doze meses, direto do GitHub."
        />

        <Reveal className="mt-12">
          <div className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-6 sm:p-8">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
                  {site.contributions.total}
                </p>
                <p className="mt-1 text-sm text-slate-400">contribuições nos últimos 12 meses</p>
              </div>
              <div className="flex items-center gap-2 font-mono text-[11px] text-slate-500">
                <span>menos</span>
                {FILLS.map((fill) => (
                  <span key={fill} className="size-2.5 rounded-[3px]" style={{ background: fill }} />
                ))}
                <span>mais</span>
              </div>
            </div>

            <div className="mt-6 overflow-x-auto pb-2">
              <div ref={wrapRef} className="relative min-w-[660px]">
                <svg
                  viewBox={`0 0 ${width} ${height}`}
                  className="h-auto w-full overflow-visible font-mono"
                  role="img"
                  aria-label={`Mapa de contribuições de ${site.contributions.start} a ${site.contributions.end}: ${site.contributions.total} contribuições`}
                  onMouseLeave={() => setTip(null)}
                >
                  {labels.map((label) => (
                    <text
                      key={`${label.col}-${label.text}`}
                      x={LEFT + label.col * STEP}
                      y={10}
                      fill="#64748b"
                      fontSize="9.5"
                    >
                      {label.text}
                    </text>
                  ))}
                  {weekdayLabels.map((item) => (
                    <text
                      key={item.label}
                      x={0}
                      y={TOP + item.row * STEP + CELL - 2}
                      fill="#475569"
                      fontSize="9.5"
                    >
                      {item.label}
                    </text>
                  ))}
                  {cells.map((cell) => (
                    <rect
                      key={cell.date}
                      className="heat-cell"
                      x={cell.x}
                      y={cell.y}
                      width={CELL}
                      height={CELL}
                      rx={2.6}
                      fill={FILLS[cell.level] ?? FILLS[0]}
                      onMouseEnter={(event) => handleEnter(event, cell)}
                    />
                  ))}
                </svg>

                {tip ? (
                  <div
                    className="pointer-events-none absolute z-20 whitespace-nowrap rounded-lg border border-white/10 bg-[#0b1120] px-2.5 py-1.5 font-mono text-[11px] text-slate-200 shadow-xl"
                    style={{
                      left: tip.left,
                      top: tip.top,
                      transform: tip.below ? "translate(-50%, 0)" : "translate(-50%, -100%)",
                    }}
                  >
                    <span className="font-semibold text-white">
                      {tip.count === 0 ? "Sem contribuições" : pluralize(tip.count)}
                    </span>
                    <span className="text-slate-500"> · {formatDate(tip.date)}</span>
                  </div>
                ) : null}
              </div>
            </div>

            <dl className="mt-4 flex flex-wrap items-center gap-x-8 gap-y-2 border-t border-white/[0.06] pt-5 font-mono text-xs text-slate-500">
              <div className="flex items-baseline gap-2">
                <dt>dias ativos</dt>
                <dd className="text-slate-200">{activeDays}</dd>
              </div>
              <div className="flex items-baseline gap-2">
                <dt>maior sequência</dt>
                <dd className="text-slate-200">{longestStreak} dias</dd>
              </div>
              <div className="flex items-baseline gap-2">
                <dt>commits</dt>
                <dd className="text-slate-200">{site.stats.commits}</dd>
              </div>
              <div className="flex items-baseline gap-2">
                <dt>pull requests</dt>
                <dd className="text-slate-200">{site.stats.pullRequests}</dd>
              </div>
              <div className="ml-auto hidden text-slate-600 sm:block">
                {monthYear(site.contributions.start)} → {monthYear(site.contributions.end)}
              </div>
            </dl>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
