"use client";

import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight, Briefcase, Mail } from "lucide-react";
import { profile } from "@/data/portfolio";
import { ResumeButton } from "@/components/ui/ResumeButton";
import { GithubIcon, LinkedinIcon } from "@/components/ui/BrandIcons";

const ease = [0.22, 1, 0.36, 1] as const;

function Line({ children, delay }: { children: React.ReactNode; delay: number }) {
  return (
    <span className="block overflow-hidden pb-[0.06em]">
      <motion.span
        className="block"
        initial={{ y: "105%" }}
        animate={{ y: 0 }}
        transition={{ duration: 1.1, delay, ease }}
      >
        {children}
      </motion.span>
    </span>
  );
}

function OrbitBadge() {
  const text = "Open to work • Backend • Full Stack • ";
  const circumference = 2 * Math.PI * 78;
  return (
    <a
      href="#about"
      aria-label="Scroll to About section"
      className="group relative grid size-32 shrink-0 place-items-center md:size-40"
    >
      <svg viewBox="0 0 200 200" className="absolute inset-0 animate-spin-slow" aria-hidden>
        <defs>
          <path id="orbit" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" />
        </defs>
        <text className="fill-mute font-mono text-[12px] uppercase">
          <textPath href="#orbit" textLength={circumference - 4} lengthAdjust="spacing">
            {text}
          </textPath>
        </text>
      </svg>
      <span className="grid size-14 place-items-center rounded-full bg-accent text-white transition-transform duration-500 group-hover:scale-110 md:size-16">
        <ArrowDown className="size-6 transition-transform duration-500 group-hover:translate-y-1" aria-hidden />
      </span>
    </a>
  );
}

export function Hero() {
  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-dvh flex-col justify-end overflow-hidden pb-12 pt-28 md:pb-16"
    >
      {/* Background */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="grid-lines mask-fade-b absolute inset-0" />
        <div className="absolute -right-[20%] -top-[30%] size-[60rem] rounded-full bg-[radial-gradient(closest-side,rgb(240_16_2/0.22),transparent)] blur-2xl" />
        <div className="absolute -bottom-[40%] -left-[25%] size-[50rem] rounded-full bg-[radial-gradient(closest-side,rgb(240_16_2/0.08),transparent)] blur-2xl" />
      </div>

      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease }}
          className="mb-8 flex flex-wrap items-center gap-3 md:mb-10"
        >
          <span className="inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.03] py-1.5 pl-3 pr-4 text-xs text-paper backdrop-blur sm:text-sm">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping-soft rounded-full bg-emerald-400" />
              <span className="relative inline-flex size-2 rounded-full bg-emerald-400" />
            </span>
            {profile.availability}
          </span>
          <a
            href="#experience"
            className="group inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] py-1.5 pl-3 pr-4 text-xs text-mute backdrop-blur transition-colors hover:border-accent/50 hover:text-paper sm:text-sm"
          >
            <Briefcase className="size-3.5 text-accent" aria-hidden />
            {profile.currentLabel}
          </a>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease }}
          className="mb-3 font-display text-xl text-mute sm:text-2xl md:text-3xl"
        >
          Hi, I&apos;m <span className="font-semibold text-paper">Swetha</span>{" "}
          <span className="text-accent">—</span>
        </motion.p>

        <div className="flex items-end justify-between gap-6">
          <h1
            id="hero-title"
            className="font-display text-[clamp(2.9rem,12.4vw,10.75rem)] font-bold uppercase leading-[0.86] tracking-[-0.05em]"
          >
            <span className="sr-only">Swetha, </span>
            <Line delay={0.15}>Full Stack</Line>
            <Line delay={0.27}>
              <span className="text-outline">Developer</span>
              <span className="text-accent">.</span>
            </Line>
            <span className="sr-only"> and Software Engineer</span>
          </h1>
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.6, ease }}
            className="mb-4 hidden md:block"
          >
            <OrbitBadge />
          </motion.div>
        </div>

        <motion.ul
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.55 }}
          className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[0.7rem] uppercase tracking-[0.2em] text-mute sm:text-xs"
          aria-label="Roles"
        >
          {profile.roles.map((role, i) => (
            <li key={role} className="flex items-center gap-3">
              {i > 0 && <span className="text-accent" aria-hidden>/</span>}
              {role}
            </li>
          ))}
        </motion.ul>

        <div className="mt-10 grid gap-10 border-t border-line pt-8 md:mt-14 md:grid-cols-12 md:pt-10">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.65, ease }}
            className="md:col-span-7"
          >
            <p className="text-lg leading-relaxed text-paper text-pretty sm:text-xl">
              {profile.intro}
            </p>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-mute text-pretty sm:text-base">
              {profile.description}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.75, ease }}
            className="flex flex-col gap-6 md:col-span-5 md:items-end md:justify-between"
          >
            <div className="flex flex-col gap-3 sm:flex-row">
              <ResumeButton />
              <a
                href="#contact"
                className="group inline-flex h-12 items-center justify-center gap-2 rounded-full border border-line-2 px-6 text-[0.95rem] font-medium text-paper transition-colors duration-300 hover:border-paper hover:bg-paper hover:text-ink"
              >
                Let&apos;s connect
                <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
              </a>
            </div>
            <ul className="flex items-center gap-2" aria-label="Social links">
              {[
                { href: profile.github, label: "GitHub profile", Icon: GithubIcon, external: true },
                { href: profile.linkedin, label: "LinkedIn profile", Icon: LinkedinIcon, external: true },
                { href: `mailto:${profile.email}`, label: "Send an email", Icon: Mail, external: false },
              ].map(({ href, label, Icon, external }) => (
                <li key={label}>
                  <a
                    href={href}
                    aria-label={label}
                    {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="grid size-11 place-items-center rounded-full border border-line-2 text-mute transition-all duration-300 hover:-translate-y-0.5 hover:border-accent hover:text-white"
                  >
                    <Icon className="size-[1.1rem]" />
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
