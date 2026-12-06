import { about } from "../data";
import Reveal from "./Reveal";

export default function AboutPreview() {
  return (
    <Reveal className="relative flex h-full flex-col rounded-2xl border border-[var(--color-line)] bg-[var(--color-card)] p-6">
      <span id="skills" className="absolute -top-24" aria-hidden />
      <h3 id="about" className="scroll-mt-20 font-semibold text-white">
        About Me
      </h3>
      <p className="mt-3 flex-1 text-sm leading-6 text-zinc-400">{about.summary}</p>

      <div className="mt-4 flex flex-wrap gap-2">
        {about.skillChips.map((chip) => (
          <span
            key={chip}
            className="rounded-full border border-[var(--color-line)] bg-white/5 px-3 py-1 text-xs font-medium text-zinc-200"
          >
            {chip}
          </span>
        ))}
      </div>

      <p className="mt-4 text-xs text-zinc-500">Full About page coming soon.</p>
    </Reveal>
  );
}
