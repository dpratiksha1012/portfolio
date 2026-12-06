import { experience } from "../data";
import Section from "./Section";

export default function Experience() {
  return (
    <Section id="experience" title="Experience">
      <div className="flex flex-col gap-8">
        {experience.map((job) => (
          <div key={`${job.company}-${job.role}`} className="grid gap-1 sm:grid-cols-[1fr_auto] sm:items-baseline">
            <div>
              <h3 className="font-semibold text-zinc-900 dark:text-zinc-50">
                {job.role} · {job.company}
              </h3>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-6 text-zinc-600 dark:text-zinc-400">
                {job.points.map((point, i) => (
                  <li key={i}>{point}</li>
                ))}
              </ul>
            </div>
            <span className="text-sm font-medium text-zinc-500 dark:text-zinc-400">{job.period}</span>
          </div>
        ))}
      </div>
    </Section>
  );
}
