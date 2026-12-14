import type { ReactNode } from "react";
import { Reveal } from "./Reveal";
import { cn } from "@/lib/cn";

type Props = {
  index: string;
  label: string;
  title: ReactNode;
  intro?: ReactNode;
  id?: string;
  className?: string;
};

export function SectionHeading({ index, label, title, intro, id, className }: Props) {
  return (
    <div className={cn("mb-14 md:mb-20", className)}>
      <Reveal>
        <p className="mb-6 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.25em] text-mute">
          <span className="text-accent">{index}</span>
          <span className="h-px w-10 bg-line-2" aria-hidden />
          {label}
        </p>
      </Reveal>
      <Reveal delay={0.08}>
        <h2
          id={id}
          className="max-w-4xl font-display text-[clamp(2.5rem,7vw,5.75rem)] font-semibold leading-[0.95] tracking-[-0.035em] text-balance"
        >
          {title}
        </h2>
      </Reveal>
      {intro && (
        <Reveal delay={0.16}>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-mute md:text-lg">{intro}</p>
        </Reveal>
      )}
    </div>
  );
}
