import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

type SectionHeadingProps = {
  index: string;
  label: string;
  title: ReactNode;
  description?: ReactNode;
};

export function SectionHeading({ index, label, title, description }: SectionHeadingProps) {
  return (
    <Reveal>
      <div className="max-w-3xl">
        <p className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.24em] text-cyan-300/80">
          <span className="h-px w-8 bg-gradient-to-r from-cyan-400/70 to-transparent" />
          <span>
            <span className="text-slate-500">{index}</span> / {label}
          </span>
        </p>
        <h2 className="mt-4 font-display text-3xl font-bold leading-[1.12] tracking-tight text-white sm:text-4xl lg:text-[2.7rem]">
          {title}
        </h2>
        {description ? (
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-400 sm:text-lg">{description}</p>
        ) : null}
      </div>
    </Reveal>
  );
}
