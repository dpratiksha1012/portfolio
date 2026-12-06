import { Clock } from "lucide-react";
import { blogTopicIdeas } from "../data";
import Reveal from "./Reveal";

export default function BlogsPreview() {
  return (
    <Reveal id="blogs" className="scroll-mt-20 flex h-full flex-col rounded-2xl border border-[var(--color-line)] bg-[var(--color-card)] p-6">
      <div className="flex items-center justify-between">
        <h3 className="font-semibold text-white">My Blogs &amp; Insights</h3>
        <span className="rounded-full bg-white/5 px-2.5 py-0.5 text-xs font-medium text-zinc-400">Coming soon</span>
      </div>
      <p className="mt-1 text-sm text-zinc-400">Writing in progress — topics planned so far:</p>

      <ul className="mt-4 flex flex-1 flex-col gap-3">
        {blogTopicIdeas.map((topic) => (
          <li
            key={topic}
            className="flex items-start gap-2 rounded-xl border border-[var(--color-line)] bg-white/5 p-3 text-sm text-zinc-300"
          >
            <Clock className="mt-0.5 h-4 w-4 shrink-0 text-zinc-500" />
            {topic}
          </li>
        ))}
      </ul>
    </Reveal>
  );
}
