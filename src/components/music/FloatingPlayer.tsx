"use client";

import { AnimatePresence, motion } from "motion/react";
import { Pause, Play } from "lucide-react";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { useMusic } from "./MusicProvider";

/**
 * A small floating button that plays or pauses Ronina's song from anywhere
 * on the page. It appears once the visitor scrolls past the hero. Music
 * only ever starts when it's tapped — browsers block sound that plays on
 * its own, and visitors deserve the choice.
 */
export function FloatingPlayer({ label }: { label: string }) {
  const { playing, toggle, status } = useMusic();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > window.innerHeight * 0.6);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (status === "failed") return null;

  return (
    <AnimatePresence>
      {(visible || playing) && (
        <motion.button
          type="button"
          onClick={toggle}
          aria-pressed={playing}
          initial={{ opacity: 0, y: 24, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 24, scale: 0.9 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="group fixed right-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-40 flex items-center gap-3 rounded-full bg-midnight/85 py-2 pr-2 pl-2 text-snow shadow-[0_20px_60px_-15px_rgb(0_0_0/0.9),0_0_40px_-12px_rgb(185_221_245/0.6)] ring-1 ring-ice/30 backdrop-blur-xl transition-colors ring-inset hover:ring-ice/70 sm:right-6 sm:bottom-6 sm:pl-5"
        >
          <span className="hidden text-left sm:block">
            <span className="block text-[0.625rem] font-semibold tracking-[0.25em] text-steel uppercase">
              {playing ? "Now playing" : "On repeat"}
            </span>
            <span className="block text-sm font-medium">{playing ? "Pause the song" : label}</span>
          </span>
          {/* little equaliser while playing */}
          <span aria-hidden="true" className={cn("hidden h-4 items-end gap-[3px] sm:flex", !playing && "opacity-40")}>
            {[0.5, 1, 0.7, 0.9].map((h, i) => (
              <span
                key={i}
                className={cn("w-[3px] origin-bottom rounded-full bg-ice", playing && "motion-safe:animate-[eq_0.9s_ease-in-out_infinite_alternate]")}
                style={{ height: `${h * 100}%`, animationDelay: `${i * -0.2}s` }}
              />
            ))}
          </span>
          <span className="grid size-11 place-items-center rounded-full bg-ice text-midnight transition-transform duration-500 ease-moon group-hover:scale-105">
            {playing ? (
              <Pause aria-hidden="true" className="size-4 fill-current" />
            ) : (
              <Play aria-hidden="true" className="ml-0.5 size-4 fill-current" />
            )}
          </span>
          <span className="sr-only sm:hidden">{playing ? "Pause the song" : label}</span>
        </motion.button>
      )}
    </AnimatePresence>
  );
}
