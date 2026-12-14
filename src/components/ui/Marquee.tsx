import { Asterisk } from "lucide-react";

const words = [
  "Full Stack",
  "Java Microservices",
  "REST APIs",
  "Access Control",
  "Game Backend",
  "PHP",
  "MongoDB",
  "Redis",
  "React",
  "TypeScript",
  "Node.js",
];

export function Marquee() {
  const row = [...words, ...words];
  return (
    <div
      aria-hidden
      className="mask-fade-x relative overflow-hidden border-y border-line bg-ink-2 py-5"
    >
      <div className="flex w-max animate-marquee items-center gap-8 hover:[animation-play-state:paused]">
        {row.map((word, i) => (
          <span key={i} className="flex items-center gap-8">
            <span className="font-display text-2xl font-medium tracking-tight text-mute-2 md:text-3xl">
              {word}
            </span>
            <Asterisk className="size-5 text-accent" />
          </span>
        ))}
      </div>
    </div>
  );
}
