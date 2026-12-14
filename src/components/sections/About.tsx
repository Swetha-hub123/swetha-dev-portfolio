import { about } from "@/data/portfolio";
import { Reveal } from "@/components/ui/Reveal";
import { Icon } from "@/components/ui/Icon";

export function About() {
  const { lead, paragraphs: rest } = about;

  return (
    <section id="about" aria-labelledby="about-title" className="relative py-24 md:py-36">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <Reveal>
              <p className="mb-6 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.25em] text-mute">
                <span className="text-accent">01</span>
                <span className="h-px w-10 bg-line-2" aria-hidden />
                About
              </p>
            </Reveal>
            <Reveal delay={0.06}>
              <h2
                id="about-title"
                className="font-display text-[clamp(2.5rem,7vw,5.75rem)] font-semibold leading-[0.95] tracking-[-0.035em]"
              >
                A little <span className="italic text-mute">about</span> me
                <span className="text-accent">.</span>
              </h2>
            </Reveal>
            <Reveal delay={0.12}>
              <p className="mt-10 font-display text-2xl leading-snug tracking-tight text-paper text-pretty md:text-3xl">
                {lead}
              </p>
            </Reveal>
            <div className="mt-8 space-y-5">
              {rest.map((p, i) => (
                <Reveal key={i} delay={0.06 * i}>
                  <p className="max-w-2xl leading-relaxed text-mute text-pretty md:text-lg">{p}</p>
                </Reveal>
              ))}
            </div>

            <Reveal>
              <dl className="mt-12 grid grid-cols-3 divide-x divide-line border-y border-line">
                {about.facts.map((f) => (
                  <div key={f.label} className="px-3 py-5 first:pl-0 sm:px-6">
                    <dt className="font-mono text-[0.65rem] uppercase tracking-[0.2em] text-mute-2 sm:text-xs">
                      {f.label}
                    </dt>
                    <dd className="mt-2 font-display text-base font-medium tracking-tight sm:text-xl">
                      {f.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>

          <div className="lg:col-span-5 lg:pt-28">
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
              {about.highlights.map((h, i) => (
                <Reveal
                  as="li"
                  key={h.title}
                  delay={0.07 * i}
                  className="group relative h-full overflow-hidden rounded-2xl border border-line bg-ink-2 p-6 transition-colors duration-500 hover:border-line-2"
                >
                    <span
                      aria-hidden
                      className="absolute -right-10 -top-10 size-32 rounded-full bg-accent/0 blur-2xl transition-colors duration-500 group-hover:bg-accent/20"
                    />
                    <span className="relative grid size-11 place-items-center rounded-xl border border-line-2 bg-ink-3 text-accent transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-105">
                      <Icon name={h.icon} className="size-5" />
                    </span>
                    <h3 className="relative mt-6 font-display text-lg font-semibold tracking-tight">
                      {h.title}
                    </h3>
                    <p className="relative mt-2 text-sm leading-relaxed text-mute">{h.text}</p>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
