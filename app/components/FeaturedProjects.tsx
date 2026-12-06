import { Activity, ArrowUpRight, Bot, MessageSquare } from "lucide-react";
import { projects } from "../data";
import Reveal from "./Reveal";

const statusStyles: Record<string, string> = {
  "Active Development": "bg-emerald-500/15 text-emerald-400 border-emerald-500/30",
  "In Progress": "bg-amber-500/15 text-amber-400 border-amber-500/30",
  "Selected Work": "bg-sky-500/15 text-sky-400 border-sky-500/30",
};

const icons = { pulse: Activity, chat: MessageSquare, bot: Bot };

export default function FeaturedProjects() {
  return (
    <section id="projects" className="scroll-mt-20">
      <Reveal className="mb-4 flex items-end justify-between">
        <div>
          <h2 className="text-xl font-semibold text-white">Featured Projects</h2>
          <p className="mt-1 text-sm text-zinc-400">Real-world work, modern AI stack.</p>
        </div>
      </Reveal>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {projects.map((project, i) => {
          const Icon = icons[project.icon];
          return (
            <Reveal key={project.title} delay={i * 0.08}>
              <div className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[var(--color-line)] bg-[var(--color-card)] transition-all hover:-translate-y-1 hover:border-violet-500/40">
                <div className={`flex h-28 items-center justify-center bg-gradient-to-br ${project.gradient}`}>
                  <Icon className="h-10 w-10 text-white/90" />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <span
                    className={`inline-block w-fit rounded-full border px-2.5 py-0.5 text-xs font-medium ${statusStyles[project.status]}`}
                  >
                    {project.status}
                  </span>
                  <h3 className="mt-3 font-semibold text-white">{project.title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-6 text-zinc-400">{project.summary}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span key={tag} className="rounded-full bg-white/5 px-2.5 py-1 text-xs text-zinc-300">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-zinc-500">
                    Case study coming soon
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
