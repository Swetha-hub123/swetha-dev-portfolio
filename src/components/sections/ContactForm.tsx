"use client";

import { useState, type FormEvent } from "react";
import { Send } from "lucide-react";
import { profile } from "@/data/portfolio";

/**
 * No backend: submitting composes an email in the visitor's own mail app
 * (mailto:). Nothing is stored or sent by this website.
 */
export function ContactForm() {
  const [name, setName] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const finalSubject = subject.trim() || `Hello from ${name.trim() || "your portfolio"}`;
    const body = `${message.trim()}\n\n— ${name.trim()}`;
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(finalSubject)}&body=${encodeURIComponent(body)}`;
  }

  const field =
    "peer w-full rounded-xl border border-line-2 bg-ink px-4 py-3.5 text-paper placeholder:text-mute-2 transition-colors duration-300 focus:border-accent focus:outline-none";

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-[2rem] border border-line bg-ink-2 p-6 sm:p-8"
      aria-describedby="form-note"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="mb-2 block text-xs uppercase tracking-[0.18em] text-mute">Your name</span>
          <input
            required
            name="name"
            autoComplete="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className={field}
            placeholder="Jane Doe"
          />
        </label>
        <label className="block">
          <span className="mb-2 block text-xs uppercase tracking-[0.18em] text-mute">Subject</span>
          <input
            name="subject"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            className={field}
            placeholder="Engineering role"
          />
        </label>
      </div>
      <label className="mt-4 block">
        <span className="mb-2 block text-xs uppercase tracking-[0.18em] text-mute">Message</span>
        <textarea
          required
          name="message"
          rows={5}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className={`${field} resize-none`}
          placeholder="Tell me a little about the role or project…"
        />
      </label>
      <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p id="form-note" className="text-xs leading-relaxed text-mute-2 sm:max-w-[18rem]">
          Opens your email app with this message pre-filled — nothing is stored or sent by this site.
        </p>
        <button
          type="submit"
          className="group inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-full bg-accent px-6 font-medium text-white transition-colors duration-300 hover:bg-accent-soft active:scale-[0.97]"
        >
          Compose email
          <Send className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
        </button>
      </div>
    </form>
  );
}
