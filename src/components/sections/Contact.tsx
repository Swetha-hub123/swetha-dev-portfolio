import { ArrowUpRight, Mail, Phone } from "lucide-react";
import type { ComponentType, SVGProps } from "react";
import { profile } from "@/data/portfolio";
import { Reveal } from "@/components/ui/Reveal";
import { GithubIcon, LinkedinIcon } from "@/components/ui/BrandIcons";
import { ContactForm } from "./ContactForm";

type Channel = {
  label: string;
  value: string;
  href: string;
  external: boolean;
  Icon: ComponentType<SVGProps<SVGSVGElement>>;
};

const channels: Channel[] = [
  { label: "Email", value: profile.email, href: `mailto:${profile.email}`, external: false, Icon: Mail },
  { label: "Phone", value: profile.phone, href: profile.phoneHref, external: false, Icon: Phone },
  {
    label: "LinkedIn",
    value: profile.linkedinHandle,
    href: profile.linkedin,
    external: true,
    Icon: LinkedinIcon,
  },
  { label: "GitHub", value: profile.githubHandle, href: profile.github, external: true, Icon: GithubIcon },
];

export function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="relative isolate overflow-hidden border-t border-line py-24 md:py-36"
    >
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -bottom-1/2 left-1/2 size-[70rem] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(240_16_2/0.16),transparent)]" />
      </div>

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <p className="mb-6 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.25em] text-mute">
            <span className="text-accent">06</span>
            <span className="h-px w-10 bg-line-2" aria-hidden />
            Contact
          </p>
        </Reveal>
        <Reveal delay={0.06}>
          <h2
            id="contact-title"
            className="max-w-5xl font-display text-[clamp(2.75rem,8.5vw,7.5rem)] font-bold leading-[0.92] tracking-[-0.045em]"
          >
            Have a project in mind?{" "}
            <span className="text-outline">Let&apos;s</span>{" "}
            <span className="text-accent">connect.</span>
          </h2>
        </Reveal>

        <div className="mt-16 grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <Reveal>
              <p className="max-w-md leading-relaxed text-mute md:text-lg">
                I&apos;m open to software engineering opportunities. Whether it&apos;s a role, a
                project or a question — my inbox is open.
              </p>
            </Reveal>

            <ul className="mt-10 border-t border-line">
              {channels.map(({ label, value, href, external, Icon }, i) => (
                <Reveal as="li" key={label} delay={0.05 * i} className="border-b border-line">
                  <a
                    href={href}
                    {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="group flex items-center gap-4 py-5 transition-colors duration-300"
                  >
                    <span className="grid size-11 shrink-0 place-items-center rounded-full border border-line-2 text-mute transition-colors duration-300 group-hover:border-accent group-hover:bg-accent group-hover:text-white">
                      <Icon className="size-[1.1rem]" aria-hidden />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block font-mono text-[0.7rem] uppercase tracking-[0.2em] text-mute-2">
                        {label}
                      </span>
                      <span className="block truncate text-paper transition-colors group-hover:text-white sm:text-lg">
                        {value}
                      </span>
                    </span>
                    <ArrowUpRight
                      className="size-5 shrink-0 text-mute-2 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                      aria-hidden
                    />
                  </a>
                </Reveal>
              ))}
            </ul>

            <Reveal className="mt-10">
              <a
                href={`mailto:${profile.email}`}
                className="group inline-flex h-12 items-center gap-2 rounded-full bg-paper px-6 font-medium text-ink transition-colors duration-300 hover:bg-accent hover:text-white"
              >
                <Mail className="size-4" aria-hidden />
                Get in touch
              </a>
            </Reveal>
          </div>

          <Reveal delay={0.1} className="lg:col-span-7">
            <ContactForm />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
