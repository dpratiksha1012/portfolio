import { learningRadarTopics } from "../data";
import Reveal from "./Reveal";

const CENTER = 50;
const RADIUS = 36;

function pointsFor(count: number, radius: number) {
  return Array.from({ length: count }, (_, i) => {
    const angle = (Math.PI * 2 * i) / count - Math.PI / 2;
    return [CENTER + radius * Math.cos(angle), CENTER + radius * Math.sin(angle)] as const;
  });
}

export default function LearningRadar() {
  const n = learningRadarTopics.length;
  const outer = pointsFor(n, RADIUS);
  const rings = [0.33, 0.66, 1];

  return (
    <div id="learning" className="scroll-mt-20 flex h-full flex-col rounded-2xl border border-[var(--color-line)] bg-[var(--color-card)] p-6">
      <Reveal>
        <div className="flex items-center justify-between">
          <h3 className="font-semibold text-white">AI Engineering Learning Radar</h3>
          <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-xs font-medium text-emerald-400">
            Trending
          </span>
        </div>

        <div className="mt-4 flex items-center gap-4">
          <svg viewBox="0 0 100 100" className="w-36 shrink-0">
            {rings.map((r) => (
              <polygon
                key={r}
                points={pointsFor(n, RADIUS * r).map((p) => p.join(",")).join(" ")}
                fill="none"
                stroke="rgba(120,145,220,0.25)"
                strokeWidth="0.5"
              />
            ))}
            {outer.map((p, i) => (
              <line key={i} x1={CENTER} y1={CENTER} x2={p[0]} y2={p[1]} stroke="rgba(120,145,220,0.25)" strokeWidth="0.5" />
            ))}
            <polygon
              points={outer.map((p) => p.join(",")).join(" ")}
              fill="url(#radarFill)"
              stroke="#7C3AED"
              strokeWidth="1"
            />
            <defs>
              <linearGradient id="radarFill" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#7C3AED" stopOpacity="0.35" />
                <stop offset="100%" stopColor="#19C7E8" stopOpacity="0.35" />
              </linearGradient>
            </defs>
            {outer.map((p, i) => (
              <circle key={i} cx={p[0]} cy={p[1]} r="2.2" fill={learningRadarTopics[i].color} />
            ))}
          </svg>

          <ul className="flex flex-1 flex-col gap-2">
            {learningRadarTopics.map((t) => (
              <li key={t.label} className="flex items-center gap-2 text-sm text-zinc-300">
                <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: t.color }} />
                {t.label}
              </li>
            ))}
          </ul>
        </div>
      </Reveal>

      <p className="mt-4 text-xs text-zinc-500">Full Learning Lab page coming soon.</p>
    </div>
  );
}
