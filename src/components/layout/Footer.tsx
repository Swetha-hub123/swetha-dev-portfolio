import { ArrowUp, Mail, Phone } from "lucide-react";
import { profile } from "@/data/portfolio";
import { GithubIcon, LinkedinIcon } from "@/components/ui/BrandIcons";
import { CurrentYear } from "@/components/ui/CurrentYear";

export function Footer() {
  const links = [
    { href: profile.github, label: "GitHub", Icon: GithubIcon, external: true },
    { href: profile.linkedin, label: "LinkedIn", Icon: LinkedinIcon, external: true },
    { href: `mailto:${profile.email}`, label: "Email", Icon: Mail, external: false },
    { href: profile.phoneHref, label: profile.phone, Icon: Phone, external: false },
  ];

  return (
    <footer className="relative overflow-hidden border-t border-line">
      <div className="mx-auto max-w-7xl px-5 pt-14 sm:px-8">
        <div className="flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-display text-2xl font-bold tracking-tight">
              Swetha<span className="text-accent">.</span>
            </p>
            <p className="mt-1 text-sm text-mute">{profile.title}</p>
          </div>

          <ul className="flex flex-wrap items-center gap-x-6 gap-y-3">
            {links.map(({ href, label, Icon, external }) => (
              <li key={label}>
                <a
                  href={href}
                  {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="inline-flex items-center gap-2 text-sm text-mute transition-colors hover:text-paper"
                >
                  <Icon className="size-4" aria-hidden />
                  {label}
                </a>
              </li>
            ))}
            <li>
              <a
                href="#home"
                aria-label="Back to top"
                className="grid size-10 place-items-center rounded-full border border-line-2 text-mute transition-all hover:-translate-y-0.5 hover:border-accent hover:text-white"
              >
                <ArrowUp className="size-4" aria-hidden />
              </a>
            </li>
          </ul>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-line py-6 text-xs text-mute-2 sm:flex-row sm:justify-between">
          <p>
            © <CurrentYear /> Swetha. All rights reserved.
          </p>
          <p>Designed &amp; built with Next.js, Tailwind CSS &amp; Framer Motion.</p>
        </div>
      </div>

      <p
        aria-hidden
        className="pointer-events-none select-none text-center font-display text-[26vw] font-bold leading-[0.72] tracking-[-0.06em] text-outline"
      >
        swetha
      </p>
    </footer>
  );
}
