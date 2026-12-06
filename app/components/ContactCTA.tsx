import { Mail, Trophy } from "lucide-react";
import { profile } from "../data";
import { GithubIcon, LinkedinIcon } from "./icons";
import Reveal from "./Reveal";

export default function ContactCTA() {
  return (
    <Reveal
      id="contact"
      className="scroll-mt-20 relative flex h-full flex-col overflow-hidden rounded-2xl border border-[var(--color-line)] bg-gradient-to-br from-violet-950/60 via-[var(--color-card)] to-sky-950/40 p-6"
    >
      <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-amber-500/15 text-amber-400">
        <Trophy className="h-4.5 w-4.5" />
      </span>
      <h3 className="mt-3 font-semibold text-white">Let&apos;s Connect</h3>
      <p className="mt-2 flex-1 text-sm leading-6 text-zinc-400">
        Have a project in mind or just want to say hi? I&apos;d love to hear from you.
      </p>

      <a
        href={profile.socials.email}
        className="inline-flex w-fit items-center gap-2 rounded-full bg-gradient-to-r from-violet-600 to-sky-500 px-5 py-2.5 text-sm font-semibold text-white shadow-md transition-transform hover:-translate-y-0.5"
      >
        <Mail className="h-4 w-4" />
        Get in Touch
      </a>

      <div className="mt-4 flex gap-1">
        <a
          href={profile.socials.github}
          aria-label="GitHub"
          className="flex h-9 w-9 items-center justify-center rounded-full text-zinc-400 transition-colors hover:bg-white/10 hover:text-white"
        >
          <GithubIcon className="h-4 w-4" />
        </a>
        <a
          href={profile.socials.linkedin}
          aria-label="LinkedIn"
          className="flex h-9 w-9 items-center justify-center rounded-full text-zinc-400 transition-colors hover:bg-white/10 hover:text-white"
        >
          <LinkedinIcon className="h-4 w-4" />
        </a>
        <a
          href={profile.socials.email}
          aria-label="Email"
          className="flex h-9 w-9 items-center justify-center rounded-full text-zinc-400 transition-colors hover:bg-white/10 hover:text-white"
        >
          <Mail className="h-4 w-4" />
        </a>
      </div>
    </Reveal>
  );
}
