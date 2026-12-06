import { projects } from "../data";
import Section from "./Section";

export default function Projects() {
  return (
    <Section id="projects" title="Projects">
      <div className="grid gap-5 sm:grid-cols-2">
        {projects.map((project) => (
          <div
            key={project.title}
            className="flex flex-col rounded-xl border border-zinc-200 p-5 transition-colors hover:border-zinc-300 dark:border-zinc-800 dark:hover:border-zinc-700"
          >
            <h3 className="font-semibold text-zinc-900 dark:text-zinc-50">{project.title}</h3>
            <p className="mt-2 flex-1 text-sm leading-6 text-zinc-600 dark:text-zinc-400">{project.description}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-zinc-100 px-2.5 py-1 text-xs font-medium text-zinc-600 dark:bg-zinc-900 dark:text-zinc-400"
                >
                  {tag}
                </span>
              ))}
            </div>
            <div className="mt-4 flex gap-4 text-sm font-medium">
              {project.href && (
                <a href={project.href} className="text-zinc-900 underline-offset-4 hover:underline dark:text-zinc-50">
                  Live
                </a>
              )}
              {project.repo && (
                <a href={project.repo} className="text-zinc-500 underline-offset-4 hover:underline dark:text-zinc-400">
                  Code
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
