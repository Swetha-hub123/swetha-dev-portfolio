import { ArrowUpRight, Check, ExternalLink } from "lucide-react";
import { profile, projects } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { ProjectVisual } from "@/components/ui/ProjectVisual";
import { GithubIcon } from "@/components/ui/BrandIcons";
import { cn } from "@/lib/cn";

export function Projects() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-title"
      className="relative border-t border-line bg-ink-2/40 py-24 md:py-36"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          id="projects-title"
          index="04"
          label="Projects"
          title={
            <>
              Selected <span className="italic text-mute">work</span>
              <span className="text-accent">.</span>
            </>
          }
          intro="Projects from my GitHub — frontend dashboards, an Express + OpenAI backend and game-state logic."
        />

        <ol className="space-y-8 md:space-y-10">
          {projects.map((project, i) => {
            const flipped = i % 2 === 1;
            return (
              <Reveal as="li" key={project.id}>
                <article
                  aria-labelledby={`${project.id}-title`}
                  className="group grid overflow-hidden rounded-[2rem] border border-line bg-ink transition-colors duration-500 hover:border-line-2 lg:grid-cols-2"
                >
                  <div
                    className={cn(
                      "relative overflow-hidden border-line bg-ink-3 lg:min-h-[30rem]",
                      flipped ? "border-b lg:order-2 lg:border-b-0 lg:border-l" : "border-b lg:border-b-0 lg:border-r",
                    )}
                  >
                    <div className="grid-lines absolute inset-0 opacity-60" aria-hidden />
                    <div className="relative transition-transform lg:absolute lg:inset-0 duration-[1.2s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]">
                      <ProjectVisual project={project} />
                    </div>
                    <span className="absolute left-5 top-5 rounded-full border border-white/10 bg-ink/70 px-3 py-1 font-mono text-[0.7rem] uppercase tracking-wider text-paper backdrop-blur">
                      {project.category}
                    </span>
                  </div>

                  <div className="flex flex-col p-7 sm:p-10 lg:p-12">
                    <span className="font-mono text-sm text-accent">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3
                      id={`${project.id}-title`}
                      className="mt-4 font-display text-3xl font-semibold leading-[1.02] tracking-[-0.03em] md:text-[2.6rem]"
                    >
                      {project.name}
                    </h3>
                    <p className="mt-5 leading-relaxed text-paper/85 text-pretty">{project.description}</p>

                    <h4 className="mt-7 font-mono text-[0.7rem] uppercase tracking-[0.2em] text-mute-2">
                      Key features
                    </h4>
                    <ul className="mt-3 space-y-2.5">
                      {project.features.map((f) => (
                        <li key={f} className="flex gap-3 text-sm leading-relaxed text-mute">
                          <Check className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden />
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>

                    <ul className="mt-7 flex flex-wrap gap-2" aria-label={`${project.name} technologies`}>
                      {project.tags.map((tag) => (
                        <li
                          key={tag}
                          className="rounded-full border border-line-2 px-3 py-1 font-mono text-[0.68rem] uppercase tracking-wider text-mute transition-colors duration-300 hover:border-accent/60 hover:text-paper"
                        >
                          {tag}
                        </li>
                      ))}
                    </ul>

                    <div className="mt-auto flex flex-wrap gap-3 pt-9">
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`View ${project.name} source code on GitHub`}
                        className="group/btn inline-flex h-11 items-center gap-2 rounded-full bg-paper px-5 text-sm font-medium text-ink transition-colors duration-300 hover:bg-accent hover:text-white"
                      >
                        <GithubIcon className="size-4" />
                        View code
                        <ArrowUpRight className="size-4 transition-transform duration-300 group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5" aria-hidden />
                      </a>
                      {project.live && (
                        <a
                          href={project.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Open the live demo of ${project.name}`}
                          className="inline-flex h-11 items-center gap-2 rounded-full border border-line-2 px-5 text-sm font-medium text-paper transition-colors duration-300 hover:border-accent hover:text-white"
                        >
                          <ExternalLink className="size-4" aria-hidden />
                          Live demo
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </ol>

        <Reveal className="mt-14 flex justify-center">
          <a
            href={`${profile.github}?tab=repositories`}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 border-b border-line-2 pb-1 text-mute transition-colors hover:border-accent hover:text-paper"
          >
            More on GitHub
            <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
