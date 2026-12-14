import { Award, GraduationCap } from "lucide-react";
import { certifications, education } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

export function Education() {
  return (
    <section id="education" aria-labelledby="education-title" className="relative py-24 md:py-36">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          id="education-title"
          index="05"
          label="Education"
          title={
            <>
              Learning, <span className="italic text-mute">formally</span>
              <span className="text-accent">.</span>
            </>
          }
        />

        <div className="grid gap-5 lg:grid-cols-12">
          {/* Degree */}
          <Reveal className="lg:col-span-8">
            <article className="group relative h-full overflow-hidden rounded-[2rem] border border-line bg-ink-2 p-7 transition-colors duration-500 hover:border-line-2 sm:p-10">
              <div
                aria-hidden
                className="absolute -bottom-24 -right-24 size-80 rounded-full bg-[radial-gradient(closest-side,rgb(240_16_2/0.16),transparent)] transition-transform duration-700 group-hover:scale-125"
              />
              <div className="relative flex flex-wrap items-start justify-between gap-4">
                <span className="grid size-12 place-items-center rounded-2xl border border-line-2 bg-ink text-accent">
                  <GraduationCap className="size-5" aria-hidden />
                </span>
                <span className="rounded-full border border-line-2 px-4 py-1.5 font-mono text-xs tracking-wider text-paper">
                  {education.duration}
                </span>
              </div>

              <p className="relative mt-10 font-mono text-xs uppercase tracking-[0.2em] text-mute">
                {education.degree}
              </p>
              <h3 className="relative mt-3 max-w-xl font-display text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
                {education.field}
              </h3>

              <div className="relative mt-10 grid gap-8 border-t border-line pt-8 sm:grid-cols-[1fr_auto]">
                <dl className="space-y-4">
                  <div>
                    <dt className="text-xs uppercase tracking-[0.18em] text-mute-2">College</dt>
                    <dd className="mt-1 text-paper">{education.college}</dd>
                  </div>
                  <div>
                    <dt className="text-xs uppercase tracking-[0.18em] text-mute-2">University</dt>
                    <dd className="mt-1 text-paper">{education.university}</dd>
                  </div>
                </dl>
                <div className="sm:text-right">
                  <p className="text-xs uppercase tracking-[0.18em] text-mute-2">CGPA</p>
                  <p className="mt-1 font-display text-6xl font-bold leading-none tracking-[-0.04em]">
                    {education.cgpa}
                    <span className="text-2xl font-medium text-mute"> / {education.cgpaScale}</span>
                  </p>
                </div>
              </div>
            </article>
          </Reveal>

          {/* Certifications */}
          <div className="lg:col-span-4">
            <p className="sr-only">Achievements &amp; certifications</p>
            {certifications.map((cert, i) => (
              <Reveal key={cert.title} delay={0.1 + i * 0.06} className="h-full">
                <article className="group relative flex h-full flex-col overflow-hidden rounded-[2rem] border border-accent/30 bg-gradient-to-br from-accent/[0.14] via-ink-2 to-ink-2 p-7 transition-[border-color,transform] duration-500 hover:-translate-y-1 hover:border-accent/60 sm:p-10">
                  <div
                    aria-hidden
                    className="absolute -right-6 -top-6 size-28 rounded-full border border-accent/20 transition-transform duration-700 group-hover:scale-110"
                  />
                  <div
                    aria-hidden
                    className="absolute -right-2 -top-2 size-16 rounded-full border border-accent/30"
                  />
                  <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
                    Achievement & Certification
                  </p>
                  <span className="mt-8 grid size-14 place-items-center rounded-full bg-accent text-white shadow-[0_0_40px_-6px_rgb(240_16_2/0.7)]">
                    <Award className="size-6" aria-hidden />
                  </span>
                  <h3 className="mt-8 font-display text-3xl font-semibold leading-tight tracking-tight">
                    {cert.title}
                  </h3>
                  <p className="mt-2 text-mute">
                    {cert.issuer} · {cert.level}
                  </p>
                  <p className="mt-auto pt-10 font-display text-5xl font-bold tracking-[-0.04em] text-outline">
                    {cert.year}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
