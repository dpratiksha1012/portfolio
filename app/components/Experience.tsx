import { experience } from "../data";
import Section from "./Section";

export default function Experience() {
  return (
    <Section id="experience" title="Experience">
      <div className="relative flex flex-col gap-10 border-l border-zinc-200 pl-6 dark:border-zinc-800">
        {experience.map((job) => (
          <div key={`${job.company}-${job.role}`} className="relative">
            <span className="absolute -left-[29px] top-1 h-3 w-3 rounded-full border-2 border-white bg-gradient-to-br from-violet-500 to-blue-500 dark:border-black" />
            <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
              <h3 className="font-semibold text-zinc-900 dark:text-zinc-50">
                {job.role} · {job.company}
              </h3>
              <span className="text-sm font-medium text-zinc-500 dark:text-zinc-400">{job.period}</span>
            </div>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-6 text-zinc-600 dark:text-zinc-400">
              {job.points.map((point, i) => (
                <li key={i}>{point}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
