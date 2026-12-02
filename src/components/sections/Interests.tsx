"use client";

import { AnimatePresence, motion } from "motion/react";
import { useRef, useState, type KeyboardEvent } from "react";
import { interests } from "@/config/site";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { InterestArt } from "@/components/ui/InterestArt";
import { cn, pad } from "@/lib/utils";

export function Interests() {
  const [index, setIndex] = useState(0);
  const tabs = useRef<Array<HTMLButtonElement | null>>([]);
  const items = interests.items;
  const current = items[index];

  const onKeyDown = (e: KeyboardEvent) => {
    const keys: Record<string, number> = {
      ArrowDown: 1,
      ArrowRight: 1,
      ArrowUp: -1,
      ArrowLeft: -1,
    };
    let next: number | null = null;
    if (e.key in keys) next = (index + keys[e.key] + items.length) % items.length;
    if (e.key === "Home") next = 0;
    if (e.key === "End") next = items.length - 1;
    if (next === null) return;
    e.preventDefault();
    setIndex(next);
    tabs.current[next]?.focus();
  };

  return (
    <section id="interests" aria-labelledby="interests-title" className="relative overflow-hidden border-t hairline py-28 sm:py-36">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading index={4} eyebrow="Interests" id="interests-title" title={interests.heading} text={interests.text} />

        <div className="mt-16 grid gap-10 lg:grid-cols-12 lg:gap-16">
          {/* Index of little things */}
          <div
            role="tablist"
            aria-label="Interests"
            aria-orientation="vertical"
            onKeyDown={onKeyDown}
            className="-mx-5 flex snap-x scroll-px-5 gap-2 overflow-x-auto px-5 pb-2 [scrollbar-width:none] sm:-mx-8 sm:px-8 lg:col-span-6 lg:mx-0 lg:flex-col lg:gap-0 lg:overflow-visible lg:border-t lg:hairline lg:px-0 lg:pb-0"
          >
            {items.map((item, i) => {
              const selected = i === index;
              return (
                <button
                  key={item.title}
                  ref={(el) => {
                    tabs.current[i] = el;
                  }}
                  type="button"
                  role="tab"
                  id={`interest-tab-${i}`}
                  aria-selected={selected}
                  aria-controls="interest-panel"
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setIndex(i)}
                  onMouseEnter={() => setIndex(i)}
                  className={cn(
                    "group relative flex shrink-0 snap-start items-baseline gap-4 text-left transition-colors duration-500",
                    "rounded-full px-4 py-2.5 ring-1 ring-silver/15 ring-inset lg:rounded-none lg:border-b lg:hairline lg:px-0 lg:py-5 lg:ring-0",
                    selected ? "bg-snow/[0.06] text-snow ring-ice/50 lg:bg-transparent" : "text-silver/50 hover:text-silver"
                  )}
                >
                  <span className={cn("text-[0.6875rem] font-semibold tracking-[0.2em] transition-colors", selected ? "text-ice" : "text-steel/70")}>
                    {pad(i + 1)}
                  </span>
                  <span className="font-display text-lg whitespace-nowrap sm:text-xl lg:text-[2.6rem] lg:leading-none lg:font-light">
                    {item.title}
                  </span>
                  {selected && (
                    <motion.span
                      layoutId="interest-marker"
                      aria-hidden="true"
                      className="absolute right-0 bottom-[-1px] left-0 hidden h-px bg-linear-to-r from-ice via-ice/50 to-transparent lg:block"
                      transition={{ type: "spring", stiffness: 300, damping: 32 }}
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Selected illustration */}
          <div
            id="interest-panel"
            role="tabpanel"
            aria-labelledby={`interest-tab-${index}`}
            className="lg:col-span-6"
          >
            <div className="relative mx-auto flex max-w-md flex-col items-center text-center lg:sticky lg:top-28">
              <div className="relative aspect-square w-full max-w-[22rem]">
                <div aria-hidden="true" className="absolute inset-0 rounded-full border border-silver/10" />
                <div aria-hidden="true" className="absolute inset-[9%] rounded-full border border-dashed border-silver/10 motion-safe:animate-spin-slow" />
                <div
                  aria-hidden="true"
                  className="absolute inset-[14%] rounded-full bg-[radial-gradient(closest-side,rgb(185_221_245/0.16),transparent)]"
                />
                <AnimatePresence mode="wait">
                  <motion.div
                    key={current.art}
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 1.03 }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute inset-[16%] text-frost drop-shadow-[0_0_18px_rgb(185_221_245/0.45)]"
                  >
                    <InterestArt name={current.art} className="h-full w-full" />
                  </motion.div>
                </AnimatePresence>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={current.title}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="mt-8"
                >
                  <h3 className="font-display text-4xl font-light text-snow">{current.title}</h3>
                  <p className="mt-4 text-base leading-relaxed text-silver/80 text-pretty">{current.caption}</p>
                  <ul className="mt-6 flex flex-wrap justify-center gap-2" aria-label="Tags">
                    {current.tags.map((tag) => (
                      <li key={tag} className="rounded-full px-3 py-1 text-xs tracking-wide text-ice ring-1 ring-ice/25 ring-inset">
                        {tag}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
