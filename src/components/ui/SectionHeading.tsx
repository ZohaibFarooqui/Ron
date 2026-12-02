import type { ReactNode } from "react";
import { cn, pad } from "@/lib/utils";
import { Reveal } from "./Reveal";

type Props = {
  index: number;
  eyebrow: string;
  title: ReactNode;
  text?: string;
  id?: string;
  align?: "left" | "center";
  className?: string;
};

/** Editorial section heading: numbered eyebrow, serif title, optional lede. */
export function SectionHeading({ index, eyebrow, title, text, id, align = "left", className }: Props) {
  const centered = align === "center";
  return (
    <Reveal className={cn("max-w-2xl", centered && "mx-auto text-center", className)}>
      <p className={cn("eyebrow flex items-center gap-4", centered && "justify-center")}>
        <span className="text-ice/80">{pad(index)}</span>
        <span aria-hidden="true" className="h-px w-10 bg-steel/50" />
        {eyebrow}
      </p>
      <h2
        id={id}
        className="mt-6 font-display text-[clamp(2.75rem,6vw,4.75rem)] leading-[0.95] font-light tracking-[-0.01em] text-snow text-balance"
      >
        {title}
      </h2>
      {text && <p className="mt-6 text-base leading-relaxed text-silver/80 text-pretty md:text-lg">{text}</p>}
    </Reveal>
  );
}
