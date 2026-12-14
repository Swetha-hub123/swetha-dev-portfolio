"use client";

import { useEffect, useState, type MouseEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Download } from "lucide-react";
import { profile } from "@/data/portfolio";
import { cn } from "@/lib/cn";

type Status = "checking" | "available" | "missing";

// One shared check per page load, no matter how many buttons render.
let resumeCheck: Promise<boolean> | null = null;
function checkResume() {
  resumeCheck ??= fetch(profile.resumePath, { method: "HEAD", cache: "no-store" })
    .then((res) => res.ok && (res.headers.get("content-type") ?? "").includes("pdf"))
    .catch(() => false);
  return resumeCheck;
}

type Props = {
  variant?: "solid" | "ghost";
  size?: "sm" | "lg";
  className?: string;
  label?: string;
};

export function ResumeButton({
  variant = "solid",
  size = "lg",
  className,
  label = "Download Resume",
}: Props) {
  const [status, setStatus] = useState<Status>("checking");
  const [notice, setNotice] = useState(false);

  useEffect(() => {
    let active = true;
    checkResume().then((ok) => active && setStatus(ok ? "available" : "missing"));
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!notice) return;
    const t = setTimeout(() => setNotice(false), 3200);
    return () => clearTimeout(t);
  }, [notice]);

  function handleClick(e: MouseEvent<HTMLAnchorElement>) {
    if (status === "missing") {
      e.preventDefault();
      setNotice(true);
    }
  }

  const missingMessage =
    process.env.NODE_ENV === "development"
      ? "resume.pdf not found — add it to the public folder."
      : "Resume will be available shortly.";

  return (
    <span className={cn("relative inline-flex", className)}>
      <a
        href={profile.resumePath}
        download={profile.resumeFileName}
        onClick={handleClick}
        aria-label={`${label} (PDF)`}
        className={cn(
          "group relative inline-flex w-full items-center justify-center gap-2 overflow-hidden rounded-full font-medium transition-[transform,background-color,border-color,color] duration-300 active:scale-[0.97]",
          size === "lg" ? "h-12 px-6 text-[0.95rem]" : "h-10 px-4 text-sm",
          variant === "solid"
            ? "bg-accent text-white hover:bg-accent-soft"
            : "border border-line-2 text-paper hover:border-accent/70 hover:text-white",
        )}
      >
        <span
          aria-hidden
          className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full"
        />
        <Download
          className="size-4 transition-transform duration-300 group-hover:translate-y-0.5"
          aria-hidden
        />
        <span className="relative">{label}</span>
      </a>
      <AnimatePresence>
        {notice && (
          <motion.span
            role="status"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 6 }}
            className="absolute left-1/2 top-full z-50 mt-2 w-max max-w-[16rem] -translate-x-1/2 rounded-lg border border-line-2 bg-ink-3 px-3 py-2 text-center text-xs text-paper shadow-xl"
          >
            {missingMessage}
          </motion.span>
        )}
      </AnimatePresence>
    </span>
  );
}
