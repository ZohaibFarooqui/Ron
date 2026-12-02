import { cn } from "@/lib/utils";

/** A small glowing crescent with two twinkling stars. Purely decorative. */
export function CrescentMoon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true" className={cn("overflow-visible", className)}>
      <circle cx="30" cy="34" r="24" className="fill-ice/10" />
      <g className="animate-float">
        <path
          d="M34 12 A22 22 0 1 0 55 41 A17 17 0 1 1 34 12 Z"
          className="fill-frost drop-shadow-[0_0_10px_rgb(185_221_245/0.6)]"
        />
      </g>
      <circle cx="50" cy="13" r="1.6" className="animate-twinkle fill-frost" />
      <circle cx="57" cy="26" r="1" className="animate-twinkle fill-frost [animation-delay:1.3s]" />
    </svg>
  );
}
