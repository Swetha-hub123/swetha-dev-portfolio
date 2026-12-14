"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { Briefcase, CalendarDays, CheckCircle2, MapPin, Users } from "lucide-react";
import { earlierExperience, experience } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/cn";

export function Experience() {
  const timelineRef = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 70%", "end 60%"],
  });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });

  const technical = earlierExperience.filter((r) => r.technical);
  const other = earlierExperience.filter((r) => !r.technical);

  return (
    <section
      id="experience"
      aria-labelledby="experience-title"
      className="relative border-t border-line bg-ink-2/40 py-24 md:py-36"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          id="experience-title"
          index="02"
          label="Experience"
          title={
            <>
              Where I&apos;ve <span className="italic text-mute">built</span> things
              <span className="text-accent">.</span>
            </>
          }
          intro="Backend engineering with real product teams — Java microservices on the SEAM Platform and the backend for a multiplayer turn-based game on Bingo Bash."
        />

        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Company card */}
          <div className="lg:col-span-4">
            <Reveal className="lg:sticky lg:top-28">
              <article className="relative overflow-hidden rounded-3xl border border-line bg-ink p-7 md:p-8">
                <div
                  aria-hidden
                  className="absolute -right-16 -top-16 size-48 rounded-full bg-[radial-gradient(closest-side,rgb(240_16_2/0.25),transparent)]"
                />
                <p className="relative font-mono text-xs uppercase tracking-[0.2em] text-accent">
                  {experience.type}
                </p>
                <h3 className="relative mt-4 font-display text-5xl font-bold tracking-[-0.04em]">
                  {experience.company}
                </h3>
                <p className="relative mt-3 text-lg text-paper">{experience.role}</p>
                <ul className="relative mt-6 space-y-2.5 text-sm text-mute">
                  <li className="flex items-center gap-2.5 text-paper">
                    <CalendarDays className="size-4 shrink-0 text-accent" aria-hidden />
                    {experience.period}
                  </li>
                  <li className="flex items-center gap-2.5">
                    <MapPin className="size-4 shrink-0 text-mute-2" aria-hidden />
                    {experience.location}
                  </li>
                </ul>

                <div className="relative mt-7 border-t border-line pt-6">
                  <p className="flex items-center gap-2 font-mono text-[0.7rem] uppercase tracking-[0.2em] text-mute-2">
                    <Users className="size-3.5" aria-hidden />
                    Teams
                  </p>
                  <ul className="mt-3 space-y-2">
                    {experience.tracks.map((t, i) => (
                      <li key={t.team}>
                        <a
                          href={`#team-${i}`}
                          className="group flex items-center justify-between gap-3 rounded-xl border border-line-2 px-4 py-3 transition-colors hover:border-accent/60"
                        >
                          <span>
                            <span className="block font-display text-base font-semibold text-paper">
                              {t.team}
                            </span>
                            <span className="block text-xs text-mute">{t.tagline}</span>
                          </span>
                          <span className="font-mono text-xs text-accent">
                            {String(i + 1).padStart(2, "0")}
                          </span>
                        </a>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-6 text-sm leading-relaxed text-mute">{experience.overview}</p>
                </div>
              </article>
            </Reveal>
          </div>

          {/* Team timeline */}
          <ol ref={timelineRef} className="relative lg:col-span-8">
            <span aria-hidden className="absolute bottom-2 left-[11px] top-2 w-px bg-line-2 md:left-[15px]" />
            <motion.span
              aria-hidden
              style={{ scaleY: progress }}
              className="absolute bottom-2 left-[11px] top-2 w-px origin-top bg-accent md:left-[15px]"
            />

            {experience.tracks.map((track, i) => (
              <li
                key={track.team}
                id={`team-${i}`}
                className="relative scroll-mt-28 pb-16 pl-12 last:pb-0 md:pl-16"
              >
                <span
                  aria-hidden
                  className="absolute left-0 top-1 grid size-6 place-items-center rounded-full border border-accent/60 bg-ink md:size-8"
                >
                  <span className="size-2 rounded-full bg-accent md:size-2.5" />
                </span>

                <Reveal>
                  <p className="font-mono text-xs uppercase tracking-[0.2em] text-mute-2">
                    Scopely <span className="text-accent">·</span> Team{" "}
                    {String(i + 1).padStart(2, "0")}
                  </p>
                  <div className="mt-2 flex flex-wrap items-baseline gap-x-4 gap-y-2">
                    <h3 className="font-display text-3xl font-semibold tracking-tight md:text-4xl">
                      {track.team}
                    </h3>
                    <span className="rounded-full border border-accent/40 bg-accent/10 px-3 py-1 font-mono text-[0.68rem] uppercase tracking-wider text-accent-soft">
                      {track.tagline}
                    </span>
                  </div>
                  <p className="mt-2 text-mute">{track.summary}</p>
                </Reveal>

                <Reveal delay={0.08}>
                  <div className="mt-6 rounded-2xl border border-line bg-ink p-6 transition-colors duration-500 hover:border-line-2 md:p-7">
                    <ul
                      className={cn(
                        "grid gap-x-8 gap-y-3.5",
                        track.points.length > 6 && "xl:grid-cols-2",
                      )}
                    >
                      {track.points.map((point) => (
                        <li key={point} className="flex gap-3 text-[0.95rem] leading-relaxed text-paper/90">
                          <CheckCircle2 className="mt-1 size-4 shrink-0 text-accent" aria-hidden />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                    <ul
                      className="mt-6 flex flex-wrap gap-2 border-t border-line pt-5"
                      aria-label={`${track.team} tech stack`}
                    >
                      {track.stack.map((tech) => (
                        <li
                          key={tech}
                          className="rounded-full border border-line-2 px-3 py-1 font-mono text-[0.7rem] uppercase tracking-wider text-mute transition-colors duration-300 hover:border-accent/60 hover:text-paper"
                        >
                          {tech}
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>

        {/* Earlier experience */}
        <div className="mt-24 md:mt-32">
          <Reveal>
            <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-line pb-6">
              <h3 className="font-display text-3xl font-semibold tracking-tight md:text-4xl">
                Earlier experience<span className="text-accent">.</span>
              </h3>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-mute-2">
                Freelance · Internships · Programs
              </p>
            </div>
          </Reveal>

          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {technical.map((role, i) => (
              <Reveal
                as="li"
                key={`${role.company}-${role.role}`}
                delay={0.05 * i}
                className={cn(
                  "group relative flex flex-col overflow-hidden rounded-2xl border border-line bg-ink p-6 transition-[border-color,transform] duration-500 hover:-translate-y-0.5 hover:border-line-2",
                  role.summary && "sm:col-span-2 lg:col-span-1 lg:row-span-2",
                )}
              >
                <div className="flex items-start justify-between gap-3">
                  <span className="grid size-10 place-items-center rounded-xl border border-line-2 bg-ink-3 text-mute transition-colors duration-500 group-hover:border-accent/50 group-hover:text-accent">
                    <Briefcase className="size-4" aria-hidden />
                  </span>
                  <span className="rounded-full border border-line-2 px-2.5 py-0.5 font-mono text-[0.65rem] uppercase tracking-wider text-mute">
                    {role.kind}
                  </span>
                </div>
                <p className="mt-6 font-display text-xl font-semibold tracking-tight">{role.role}</p>
                <p className="mt-1 text-sm text-mute">{role.company}</p>
                {(role.period || role.location) && (
                  <p className="mt-4 font-mono text-xs text-mute-2">
                    {[role.period, role.location].filter(Boolean).join(" · ")}
                  </p>
                )}
                {role.summary && (
                  <p className="mt-4 text-sm leading-relaxed text-paper/80">{role.summary}</p>
                )}
              </Reveal>
            ))}
          </ul>

          {other.length > 0 && (
            <Reveal>
              <ul className="mt-6 flex flex-col divide-y divide-line rounded-2xl border border-line sm:flex-row sm:divide-x sm:divide-y-0">
                {other.map((role) => (
                  <li
                    key={`${role.company}-${role.role}`}
                    className="flex flex-1 items-center justify-between gap-4 px-6 py-4"
                  >
                    <span>
                      <span className="block text-sm text-paper">{role.role}</span>
                      <span className="block text-xs text-mute">{role.company}</span>
                    </span>
                    <span className="font-mono text-[0.65rem] uppercase tracking-wider text-mute-2">
                      {role.kind}
                    </span>
                  </li>
                ))}
              </ul>
            </Reveal>
          )}
        </div>
      </div>
    </section>
  );
}
