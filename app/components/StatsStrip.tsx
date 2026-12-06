import { ArrowRight, Briefcase, GraduationCap, Lightbulb, Rocket } from "lucide-react";
import { mission, profile } from "../data";
import Reveal from "./Reveal";

export default function StatsStrip() {
  return (
    <Reveal className="mx-auto max-w-6xl px-6">
      <div className="grid gap-4 rounded-2xl border border-[var(--color-line)] bg-[var(--color-surface)]/60 p-6 sm:grid-cols-2 lg:grid-cols-4">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-500/15 text-violet-400">
            <Briefcase className="h-5 w-5" />
          </span>
          <div>
            <p className="text-xl font-bold text-white">{profile.yearsExperience}+</p>
            <p className="text-sm text-zinc-400">Years Experience</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-500/15 text-sky-400">
            <Rocket className="h-5 w-5" />
          </span>
          <div>
            <p className="text-xl font-bold text-white">Selected</p>
            <p className="text-sm text-zinc-400">AI Projects</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-500/15 text-cyan-400">
            <GraduationCap className="h-5 w-5" />
          </span>
          <div>
            <p className="text-xl font-bold text-white">Continuous</p>
            <p className="text-sm text-zinc-400">Learner</p>
          </div>
        </div>

        <div className="flex items-center justify-between gap-3 rounded-xl bg-white/5 p-3">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-500/15 text-amber-400">
              <Lightbulb className="h-5 w-5" />
            </span>
            <div>
              <p className="text-sm font-semibold text-white">My Mission</p>
              <p className="text-xs leading-5 text-zinc-400">{mission}</p>
            </div>
          </div>
          <ArrowRight className="hidden h-5 w-5 shrink-0 text-zinc-500 sm:block" />
        </div>
      </div>
    </Reveal>
  );
}
