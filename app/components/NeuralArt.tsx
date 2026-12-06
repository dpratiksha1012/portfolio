"use client";

import { motion } from "framer-motion";

// Deterministic pseudo-random node layout so SSR and client markup match.
function seededRandom(seed: number) {
  const x = Math.sin(seed) * 10000;
  return x - Math.floor(x);
}

const NODE_COUNT = 26;
const nodes = Array.from({ length: NODE_COUNT }, (_, i) => ({
  x: 10 + seededRandom(i * 7.1) * 80,
  y: 10 + seededRandom(i * 3.7 + 1) * 80,
  r: 1.5 + seededRandom(i * 1.9 + 2) * 2.5,
}));

const edges: [number, number][] = [];
nodes.forEach((n, i) => {
  nodes.forEach((m, j) => {
    if (j <= i) return;
    const dist = Math.hypot(n.x - m.x, n.y - m.y);
    if (dist < 22) edges.push([i, j]);
  });
});

export default function NeuralArt() {
  return (
    <div className="relative h-full w-full">
      <div className="absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-1/2 h-[26rem] w-[26rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-600/20 blur-[90px]" />
        <div className="absolute left-1/3 top-1/3 h-72 w-72 rounded-full bg-sky-500/20 blur-[90px]" />
      </div>

      <svg viewBox="0 0 100 100" className="h-full w-full" aria-hidden>
        <defs>
          <linearGradient id="edgeGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#7C3AED" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#19C7E8" stopOpacity="0.5" />
          </linearGradient>
        </defs>

        {edges.map(([a, b], i) => (
          <motion.line
            key={i}
            x1={nodes[a].x}
            y1={nodes[a].y}
            x2={nodes[b].x}
            y2={nodes[b].y}
            stroke="url(#edgeGrad)"
            strokeWidth="0.25"
            initial={{ opacity: 0 }}
            animate={{ opacity: [0.15, 0.5, 0.15] }}
            transition={{ duration: 4, repeat: Infinity, delay: (i % 10) * 0.2, ease: "easeInOut" }}
          />
        ))}

        {nodes.map((n, i) => (
          <motion.circle
            key={i}
            cx={n.x}
            cy={n.y}
            r={n.r}
            fill={i % 3 === 0 ? "#19C7E8" : i % 3 === 1 ? "#7C3AED" : "#168BFF"}
            initial={{ opacity: 0.4 }}
            animate={{ opacity: [0.4, 1, 0.4] }}
            transition={{ duration: 3, repeat: Infinity, delay: (i % 8) * 0.3, ease: "easeInOut" }}
          />
        ))}
      </svg>
    </div>
  );
}
