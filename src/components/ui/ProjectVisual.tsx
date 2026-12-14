import Image from "next/image";
import type { Project } from "@/data/portfolio";

/**
 * Project preview: a real screenshot in a browser frame when the repository has one,
 * otherwise an original, decorative illustration of what the project does.
 */
export function ProjectVisual({ project }: { project: Project }) {
  switch (project.visual) {
    case "screenshot":
      return project.image ? <ScreenshotVisual image={project.image} secondary={project.secondaryImage} label={project.name} /> : null;
    case "code":
      return <CodeVisual />;
    case "grid":
      return <GridVisual />;
    case "jobs":
      return <JobsVisual />;
  }
}

function Glow({ className }: { className: string }) {
  return (
    <div
      aria-hidden
      className={`absolute rounded-full bg-[radial-gradient(closest-side,rgb(240_16_2/0.24),transparent)] blur-xl ${className}`}
    />
  );
}

function BrowserFrame({ children, label }: { children: React.ReactNode; label: string }) {
  return (
    <div className="relative overflow-hidden rounded-xl border border-white/10 bg-[#0b0b0b] shadow-[0_30px_80px_-20px_rgb(0_0_0/0.8)]">
      <div className="flex items-center gap-2 border-b border-white/5 px-3 py-2.5" aria-hidden>
        <span className="size-2.5 rounded-full bg-white/15" />
        <span className="size-2.5 rounded-full bg-white/15" />
        <span className="size-2.5 rounded-full bg-white/15" />
        <span className="ml-3 truncate rounded-md bg-white/[0.04] px-3 py-0.5 font-mono text-[0.65rem] text-mute-2">
          {label}
        </span>
      </div>
      {children}
    </div>
  );
}

function ScreenshotVisual({
  image,
  secondary,
  label,
}: {
  image: NonNullable<Project["image"]>;
  secondary?: Project["image"];
  label: string;
}) {
  return (
    <div className="relative flex h-full w-full items-center px-6 pb-6 pt-16 sm:px-10 sm:pb-10 sm:pt-20">
      <Glow className="-right-10 -top-10 size-[70%]" />
      <div className={secondary ? "relative w-full pb-[22%]" : "relative w-full"}>
        <div className={secondary ? "w-[88%]" : "w-full"}>
          <BrowserFrame label={label}>
            <Image
              src={image.src}
              alt={image.alt}
              width={image.width}
              height={image.height}
              sizes="(min-width: 1024px) 520px, 85vw"
              className="h-auto w-full"
            />
          </BrowserFrame>
        </div>
        {secondary && (
          <div className="absolute bottom-0 right-0 w-[66%] transition-transform duration-700 group-hover:-translate-y-2">
            <BrowserFrame label="Device details">
              <Image
                src={secondary.src}
                alt={secondary.alt}
                width={secondary.width}
                height={secondary.height}
                sizes="(min-width: 1024px) 400px, 64vw"
                className="h-auto w-full"
              />
            </BrowserFrame>
          </div>
        )}
      </div>
    </div>
  );
}

function CodeVisual() {
  const lines: Array<Array<[string, string]>> = [
    [["text-accent-soft", "app"], ["text-white/60", ".post("], ["text-emerald-300/80", '"/api/generate"'], ["text-white/60", ", async (req, res) => {"]],
    [["text-white/40", "  const "], ["text-white/80", "{ prompt, fileContent }"], ["text-white/40", " = req.body;"]],
    [["text-white/40", "  const "], ["text-white/80", "response"], ["text-white/40", " = await "], ["text-accent-soft", "openai"], ["text-white/40", "…"]],
    [["text-white/40", "  res."], ["text-white/80", "json"], ["text-white/40", "({ generatedCode });"]],
    [["text-white/60", "});"]],
  ];
  return (
    <div className="relative flex h-full w-full items-center px-6 pb-6 pt-16 sm:px-10 sm:pb-10 sm:pt-20" aria-hidden>
      <Glow className="-left-10 bottom-0 size-[60%]" />
      <div className="relative w-full">
        <BrowserFrame label="server.js">
          <div className="grid gap-4 p-4 sm:grid-cols-[1fr_1.4fr] sm:p-5">
            <div className="space-y-3">
              <div className="rounded-lg border border-white/10 bg-white/[0.03] p-3">
                <span className="block font-mono text-[0.6rem] uppercase tracking-wider text-mute-2">Prompt</span>
                <span className="mt-2 block h-2 w-4/5 rounded-full bg-white/25" />
                <span className="mt-1.5 block h-2 w-3/5 rounded-full bg-white/15" />
              </div>
              <div className="flex items-center gap-2 rounded-lg border border-dashed border-white/15 p-3">
                <span className="grid size-6 place-items-center rounded bg-accent/20 font-mono text-[0.55rem] text-accent-soft">JS</span>
                <span className="h-2 w-2/3 rounded-full bg-white/15" />
              </div>
              <span className="block rounded-full bg-accent py-1.5 text-center font-mono text-[0.6rem] uppercase tracking-wider text-white">
                Generate
              </span>
            </div>
            <pre className="overflow-hidden rounded-lg border border-white/5 bg-black/40 p-3 font-mono text-[0.62rem] leading-5 sm:text-[0.68rem]">
              {lines.map((line, i) => (
                <div key={i} className="whitespace-pre">
                  <span className="mr-3 text-white/20">{i + 1}</span>
                  {line.map(([cls, text], j) => (
                    <span key={j} className={cls}>
                      {text}
                    </span>
                  ))}
                </div>
              ))}
            </pre>
          </div>
        </BrowserFrame>
      </div>
    </div>
  );
}

function GridVisual() {
  const size = 10;
  const special: Record<string, string> = {
    "2-3": "key",
    "5-5": "potion",
    "8-1": "door",
    "0-0": "player",
  };
  return (
    <div className="relative grid h-full w-full place-items-center px-6 pb-6 pt-16 sm:px-10 sm:pb-10 sm:pt-20" aria-hidden>
      <Glow className="left-1/4 top-1/4 size-[60%]" />
      <div className="relative flex w-full max-w-md items-center gap-5">
        <div className="grid aspect-square flex-1 grid-cols-10 gap-1 rounded-xl border border-white/10 bg-[#0b0b0b] p-2.5">
          {Array.from({ length: size * size }, (_, n) => {
            const key = `${n % size}-${Math.floor(n / size)}`;
            const kind = special[key];
            return (
              <span
                key={n}
                className={
                  kind === "player"
                    ? "rounded-sm bg-accent shadow-[0_0_12px_rgb(240_16_2/0.8)]"
                    : kind === "key"
                      ? "rounded-sm bg-amber-300/80"
                      : kind === "potion"
                        ? "rounded-sm bg-emerald-400/80"
                        : kind === "door"
                          ? "rounded-sm border border-white/50"
                          : "rounded-sm bg-white/[0.05]"
                }
              />
            );
          })}
        </div>
        <div className="hidden w-32 space-y-2 font-mono text-[0.6rem] uppercase tracking-wider text-mute sm:block">
          <div className="rounded-lg border border-white/10 bg-[#0b0b0b] p-2.5">
            <span className="text-mute-2">Health</span>
            <span className="mt-1.5 block h-1.5 rounded-full bg-white/10">
              <span className="block h-full w-4/5 rounded-full bg-accent" />
            </span>
          </div>
          {[
            ["bg-amber-300/80", "key1"],
            ["bg-emerald-400/80", "potion1"],
            ["border border-white/50", "door1"],
          ].map(([c, l]) => (
            <div key={l} className="flex items-center gap-2 rounded-lg border border-white/10 bg-[#0b0b0b] px-2.5 py-2">
              <span className={`size-2.5 rounded-sm ${c}`} />
              {l}
            </div>
          ))}
          <div className="rounded-lg border border-dashed border-white/15 px-2.5 py-2 text-mute-2">save.json</div>
        </div>
      </div>
    </div>
  );
}

function JobsVisual() {
  return (
    <div className="relative h-full w-full px-6 pb-6 pt-16 sm:px-10 sm:pb-10 sm:pt-20" aria-hidden>
      <Glow className="-right-10 top-0 size-[65%]" />
      <div className="relative flex h-full overflow-hidden rounded-xl border border-white/10 bg-[#0b0b0b]">
        <div className="hidden w-[24%] flex-col gap-3 border-r border-white/5 p-4 sm:flex">
          <span className="mb-2 h-3 w-3/4 rounded-full bg-accent/80" />
          {[80, 60, 70, 50].map((w, i) => (
            <span key={i} className={`h-2 rounded-full ${i === 0 ? "bg-white/40" : "bg-white/10"}`} style={{ width: `${w}%` }} />
          ))}
        </div>
        <div className="relative flex-1 p-4 sm:p-5">
          {/* stylised 3D shape */}
          <svg viewBox="0 0 100 100" className="absolute right-4 top-3 w-20 opacity-70 sm:w-24">
            <polygon points="50,6 92,30 92,70 50,94 8,70 8,30" fill="none" stroke="#f01002" strokeWidth="1.2" />
            <polygon points="50,6 92,70 8,70" fill="none" stroke="rgb(255 255 255 / 0.25)" strokeWidth="0.8" />
            <polygon points="50,94 8,30 92,30" fill="none" stroke="rgb(255 255 255 / 0.25)" strokeWidth="0.8" />
          </svg>
          <span className="block h-3 w-1/3 rounded-full bg-white/30" />
          <span className="mt-2 block h-2 w-1/4 rounded-full bg-white/10" />
          <div className="mt-6 grid grid-cols-2 gap-3">
            {[0, 1, 2, 3].map((i) => (
              <div key={i} className="rounded-lg border border-white/5 bg-white/[0.03] p-3">
                <span className="block h-2 w-2/3 rounded-full bg-white/25" />
                <span className="mt-2 block h-2 w-1/2 rounded-full bg-white/10" />
                <span className={`mt-3 block h-4 w-14 rounded-full ${i === 0 ? "bg-accent/80" : "bg-white/10"}`} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
