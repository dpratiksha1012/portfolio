import { about } from "../data";
import Section from "./Section";

export default function About() {
  return (
    <Section id="about" title="About">
      <p className="max-w-2xl text-base leading-7 text-zinc-600 dark:text-zinc-400">{about.summary}</p>
      <div className="mt-8 grid grid-cols-3 gap-4 sm:max-w-md">
        {about.highlights.map((h) => (
          <div
            key={h.label}
            className="rounded-xl border border-zinc-200 p-4 text-center dark:border-zinc-800"
          >
            <p className="text-2xl font-semibold text-zinc-900 dark:text-zinc-50">{h.value}</p>
            <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">{h.label}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}
