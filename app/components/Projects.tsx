import { ExternalLink } from "lucide-react";
import { projects } from "../data";
import Section from "./Section";
import { GithubIcon } from "./icons";

export default function Projects() {
  return (
    <Section id="projects" title="Projects">
      <div className="grid gap-5 sm:grid-cols-2">
        {projects.map((project) => (
          <div
            key={project.title}
            className="group overflow-hidden rounded-xl border border-zinc-200 transition-all hover:-translate-y-1 hover:border-zinc-300 hover:shadow-xl dark:border-zinc-800 dark:hover:border-zinc-700"
          >
            <div className={`h-1.5 w-full bg-gradient-to-r ${project.gradient}`} />
            <div className="flex h-full flex-col p-5">
              <h3 className="font-semibold text-zinc-900 dark:text-zinc-50">{project.title}</h3>
              <p className="mt-2 flex-1 text-sm leading-6 text-zinc-600 dark:text-zinc-400">
                {project.description}
              </p>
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
                  <a
                    href={project.href}
                    className="inline-flex items-center gap-1.5 text-zinc-900 underline-offset-4 hover:underline dark:text-zinc-50"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    Live
                  </a>
                )}
                {project.repo && (
                  <a
                    href={project.repo}
                    className="inline-flex items-center gap-1.5 text-zinc-500 underline-offset-4 hover:underline dark:text-zinc-400"
                  >
                    <GithubIcon className="h-3.5 w-3.5" />
                    Code
                  </a>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
