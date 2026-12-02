"use client";

import { motion } from "motion/react";
import type { InterestArt as ArtName } from "@/config/site";

/**
 * Fine-line illustrations for each interest. Every path draws itself in
 * when the illustration appears. Coordinates use a 240×240 canvas.
 */
const art: Record<ArtName, { lines: string[]; dots?: [number, number, number][] }> = {
  moon: {
    lines: [
      // crescent
      "M138 52 A68 68 0 1 0 186 168 A56 56 0 1 1 138 52 Z",
      // orbit
      "M28 150 C60 214 180 222 222 160",
      // small craters
      "M86 120 a7 7 0 1 0 14 0 a7 7 0 1 0 -14 0",
      "M104 160 a4 4 0 1 0 8 0 a4 4 0 1 0 -8 0",
      // sparkle
      "M190 52 L190 76 M178 64 L202 64",
    ],
    dots: [[46, 58, 2], [208, 110, 1.6], [60, 196, 1.4], [168, 34, 1.2]],
  },
  matcha: {
    lines: [
      // bowl (chawan)
      "M44 118 H196 C194 168 164 196 120 196 C76 196 46 168 44 118 Z",
      "M92 196 L96 208 H144 L148 196",
      // matcha surface
      "M54 118 C80 108 160 108 186 118",
      "M96 128 C108 134 132 134 144 128",
      // whisk (chasen)
      "M176 96 L208 34 M168 92 L196 30 M184 100 L220 42 M170 98 C176 92 186 96 186 104",
      // steam
      "M98 98 C88 84 108 74 98 58",
      "M122 96 C112 80 134 70 122 50",
      "M146 98 C136 86 154 76 146 62",
    ],
  },
  gaming: {
    lines: [
      // controller body
      "M70 92 H170 C196 92 212 120 218 154 C222 178 208 192 192 184 C180 178 172 160 158 156 H82 C68 160 60 178 48 184 C32 192 18 178 22 154 C28 120 44 92 70 92 Z",
      // d-pad
      "M66 124 V148 M54 136 H78",
      // buttons
      "M168 122 a5 5 0 1 0 10 0 a5 5 0 1 0 -10 0",
      "M184 138 a5 5 0 1 0 10 0 a5 5 0 1 0 -10 0",
      "M152 138 a5 5 0 1 0 10 0 a5 5 0 1 0 -10 0",
      // sticks
      "M92 146 a8 8 0 1 0 16 0 a8 8 0 1 0 -16 0",
      "M132 146 a8 8 0 1 0 16 0 a8 8 0 1 0 -16 0",
      // little moon above
      "M128 34 A20 20 0 1 0 146 64 A16 16 0 1 1 128 34 Z",
    ],
    dots: [[88, 48, 1.6], [176, 54, 1.8], [196, 30, 1.2]],
  },
  music: {
    lines: [
      // headphones band
      "M50 140 V118 C50 74 82 44 120 44 C158 44 190 74 190 118 V140",
      // ear cups
      "M38 136 H62 V196 H38 C30 196 26 190 26 182 V150 C26 142 30 136 38 136 Z",
      "M178 136 H202 C210 136 214 142 214 150 V182 C214 190 210 196 202 196 H178 Z",
      // sound wave between cups
      "M80 168 L90 168 L96 150 L104 188 L112 140 L120 196 L128 140 L136 188 L144 150 L150 168 L160 168",
      // note
      "M164 26 V62 M164 26 L186 20 V54",
      "M156 62 a8 6 0 1 0 16 0 a8 6 0 1 0 -16 0",
      "M178 54 a8 6 0 1 0 16 0 a8 6 0 1 0 -16 0",
    ],
  },
  walks: {
    lines: [
      // hills
      "M10 164 C50 130 90 132 128 156 C160 140 198 128 232 146",
      "M10 196 C60 176 120 178 232 198",
      // winding path
      "M120 214 C96 196 150 186 128 170 C116 162 136 156 130 150",
      // pines
      "M52 160 L62 120 L72 160 M56 146 L68 146",
      "M186 146 L194 112 L202 146 M188 134 L200 134",
      "M206 152 L212 128 L218 152",
      // moon
      "M164 44 A22 22 0 1 0 184 78 A18 18 0 1 1 164 44 Z",
    ],
    dots: [[60, 60, 1.6], [104, 40, 1.2], [130, 84, 1.4], [214, 62, 1.2]],
  },
  movies: {
    lines: [
      // film strip / screen
      "M40 70 H200 V170 H40 Z",
      "M40 86 H200 M40 154 H200",
      "M56 70 V86 M80 70 V86 M104 70 V86 M128 70 V86 M152 70 V86 M176 70 V86",
      "M56 154 V170 M80 154 V170 M104 154 V170 M128 154 V170 M152 154 V170 M176 154 V170",
      // replay arrow (rewatching)
      "M98 120 A24 24 0 1 0 108 102",
      "M100 92 L109 102 L97 108",
      // play triangle
      "M116 110 L136 120 L116 130 Z",
      // popcorn-ish stars below
      "M84 204 H156",
    ],
    dots: [[70, 204, 1.6], [170, 204, 1.6], [120, 40, 1.8]],
  },
  flowers: {
    lines: [
      // stem
      "M118 214 C116 170 124 140 120 104",
      // leaves
      "M119 176 C98 170 86 156 84 140 C102 144 114 156 119 176 Z",
      "M120 150 C138 144 152 132 156 116 C138 118 124 130 120 150 Z",
      // five-petal flower
      "M120 104 C108 92 108 70 120 62 C132 70 132 92 120 104 Z",
      "M120 104 C104 104 88 92 90 78 C104 74 118 88 120 104 Z",
      "M120 104 C136 104 152 92 150 78 C136 74 122 88 120 104 Z",
      "M120 104 C108 112 96 126 104 136 C116 132 122 118 120 104 Z",
      "M120 104 C132 112 144 126 136 136 C124 132 118 118 120 104 Z",
      // snowflake (winter)
      "M48 52 V84 M34 60 L62 76 M34 76 L62 60",
      // falling leaf (fall)
      "M186 64 C204 62 214 76 210 94 C192 94 182 82 186 64 Z M186 64 L210 94",
    ],
    dots: [[120, 98, 2.4], [196, 150, 1.4], [40, 140, 1.4]],
  },
};

export function InterestArt({ name, className }: { name: ArtName; className?: string }) {
  const { lines, dots = [] } = art[name];
  return (
    <svg viewBox="0 0 240 240" aria-hidden="true" className={className}>
      <g fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round">
        {lines.map((d, i) => (
          <motion.path
            key={`${name}-${i}`}
            d={d}
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 1.4, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
          />
        ))}
      </g>
      {dots.map(([cx, cy, r], i) => (
        <motion.circle
          key={`${name}-dot-${i}`}
          cx={cx}
          cy={cy}
          r={r}
          className="fill-snow"
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 1, 0.5, 1] }}
          transition={{ duration: 1.6, delay: 0.6 + i * 0.15 }}
        />
      ))}
    </svg>
  );
}
