"use client";

import { motion } from "motion/react";
import { cn } from "@/lib/utils";

// Stylised Pisces: the western "circlet", the long cord to Alrescha, and the northern fish.
const circlet: [number, number][] = [
  [318, 168], [338, 140], [366, 142], [380, 165], [366, 190], [338, 194], [318, 168],
];
const cord: [number, number][] = [
  [318, 168], [276, 178], [232, 192], [190, 204], [152, 218], [118, 230], [62, 252],
];
const northern: [number, number][] = [
  [62, 252], [80, 202], [100, 156], [108, 116], [124, 82], [146, 56], [158, 36],
];
const bright = new Set(["62,252", "318,168", "158,36", "232,192"]);

const toPath = (pts: [number, number][]) => `M ${pts.map(([x, y]) => `${x} ${y}`).join(" L ")}`;
const unique = [...circlet, ...cord, ...northern].filter(
  ([x, y], i, all) => all.findIndex(([a, b]) => a === x && b === y) === i
);

export function PiscesConstellation({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 420 290"
      className={cn("overflow-visible", className)}
      role="img"
      aria-labelledby="pisces-title"
    >
      <title id="pisces-title">The Pisces constellation</title>
      <g fill="none" stroke="currentColor" strokeWidth="0.8" strokeLinecap="round" strokeLinejoin="round">
        {[circlet, cord, northern].map((pts, i) => (
          <motion.path
            key={i}
            d={toPath(pts)}
            className="text-ice/45"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true, margin: "-15%" }}
            transition={{ duration: 2.2, delay: 0.3 + i * 0.6, ease: "easeInOut" }}
          />
        ))}
      </g>
      {unique.map(([x, y], i) => {
        const isBright = bright.has(`${x},${y}`);
        return (
          <motion.g
            key={`${x}-${y}`}
            initial={{ opacity: 0, scale: 0.4 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-15%" }}
            transition={{ duration: 0.8, delay: 0.2 + i * 0.07 }}
            style={{ transformOrigin: `${x}px ${y}px` }}
          >
            {isBright && <circle cx={x} cy={y} r="9" className="fill-ice/15" />}
            <circle
              cx={x}
              cy={y}
              r={isBright ? 2.8 : 1.8}
              className={cn("fill-snow", isBright && "animate-twinkle")}
              style={{ animationDelay: `${i * 0.37}s` }}
            />
          </motion.g>
        );
      })}
      <text x="352" y="232" className="fill-steel font-display text-[15px] italic" textAnchor="middle">
        Pisces
      </text>
    </svg>
  );
}
