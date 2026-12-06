import { Puzzle, ShieldCheck, ShieldHalf, Layers } from "lucide-react";
import { reusableComponents } from "../data";
import Reveal from "./Reveal";

const icons = { shield: ShieldHalf, layers: Layers, check: ShieldCheck, puzzle: Puzzle };

const statusStyles: Record<string, string> = {
  Planned: "text-zinc-400",
  Prototype: "text-amber-400",
  Tested: "text-sky-400",
  Reusable: "text-emerald-400",
};

export default function ReusableComponentsPreview() {
  return (
    <Reveal className="flex h-full flex-col rounded-2xl border border-[var(--color-line)] bg-[var(--color-card)] p-6">
      <h3 className="font-semibold text-white">Reusable AI Components</h3>
      <p className="mt-1 text-sm text-zinc-400">Modular building blocks, built incrementally.</p>

      <div className="mt-4 grid flex-1 grid-cols-2 gap-3">
        {reusableComponents.map((c) => {
          const Icon = icons[c.icon];
          return (
            <div
              key={c.name}
              className="flex flex-col items-center justify-center gap-2 rounded-xl border border-[var(--color-line)] bg-white/5 p-4 text-center"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-violet-500/15 text-violet-400">
                <Icon className="h-4.5 w-4.5" />
              </span>
              <p className="text-xs font-medium text-zinc-200">{c.name}</p>
              <span className={`text-[11px] font-medium ${statusStyles[c.status]}`}>{c.status}</span>
            </div>
          );
        })}
      </div>
    </Reveal>
  );
}
