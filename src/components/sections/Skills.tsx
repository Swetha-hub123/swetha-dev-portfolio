import { skillGroups } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Icon } from "@/components/ui/Icon";

export function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="relative py-24 md:py-36">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          id="skills-title"
          index="03"
          label="Skills"
          title={
            <>
              Tools of the <span className="italic text-mute">trade</span>
              <span className="text-accent">.</span>
            </>
          }
          intro="The languages, frameworks and tools I've worked with across internship and project work."
        />

        <ul className="grid gap-4 sm:grid-cols-2 lg:gap-5">
          {skillGroups.map((group, i) => (
            <Reveal
              as="li"
              key={group.title}
              delay={0.06 * i}
              className="group relative overflow-hidden rounded-3xl border border-line bg-ink-2 p-7 transition-[border-color,transform] duration-500 hover:-translate-y-1 hover:border-line-2 md:p-9"
            >
              <span
                aria-hidden
                className="absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-gradient-to-r from-accent via-accent/60 to-transparent transition-transform duration-700 group-hover:scale-x-100"
              />
              <div className="flex items-start justify-between gap-4">
                <span className="grid size-12 place-items-center rounded-2xl border border-line-2 bg-ink text-paper transition-colors duration-500 group-hover:border-accent/50 group-hover:text-accent">
                  <Icon name={group.icon} className="size-5" />
                </span>
                <span className="font-mono text-xs text-mute-2">
                  {String(i + 1).padStart(2, "0")} / {String(skillGroups.length).padStart(2, "0")}
                </span>
              </div>
              <h3 className="mt-8 font-display text-2xl font-semibold tracking-tight md:text-3xl">
                {group.title}
              </h3>
              <ul className="mt-6 flex flex-wrap gap-2" aria-label={`${group.title} skills`}>
                {group.skills.map((skill) => (
                  <li
                    key={skill}
                    className="rounded-full border border-line-2 bg-ink px-4 py-2 text-sm text-paper/90 transition-colors duration-300 hover:border-accent hover:bg-accent hover:text-white"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
