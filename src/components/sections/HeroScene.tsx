"use client";

import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { NightSky } from "@/components/ui/NightSky";
import nightSky from "../../../public/images/night-sky.webp";
import moon from "../../../public/images/moon.webp";
import forest from "../../../public/images/snowy-forest.webp";

/**
 * The layered, parallax backdrop of the hero:
 * sky → moon → giant wordmark → snowy forest → snowfall.
 */
export function HeroScene({ wordmark }: { wordmark: string }) {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const range = [0, 900];
  const skyY = useTransform(scrollY, range, [0, reduce ? 0 : 120]);
  const moonY = useTransform(scrollY, range, [0, reduce ? 0 : 260]);
  const wordY = useTransform(scrollY, range, [0, reduce ? 0 : 180]);
  const wordOpacity = useTransform(scrollY, [0, 600], [1, 0.2]);
  const forestY = useTransform(scrollY, range, [0, reduce ? 0 : 40]);

  return (
    <div aria-hidden="true" className="absolute inset-0 overflow-hidden">
      <motion.div style={{ y: skyY }} className="absolute inset-x-0 -top-[6%] bottom-0">
        <Image
          src={nightSky}
          alt=""
          fill
          preload
          sizes="100vw"
          placeholder="blur"
          className="object-cover object-[60%_center]"
        />
      </motion.div>

      <NightSky snow={false} density={0.6} />

      {/* Moon with soft icy halo */}
      <motion.div
        style={{ y: moonY }}
        className="absolute top-[9%] right-[-16vw] w-[62vw] sm:top-[12%] sm:right-[-4vw] sm:w-[46vw] lg:top-[11%] lg:right-[7vw] lg:w-[min(34vw,520px)]"
      >
        <div className="animate-float">
          <div className="absolute inset-[-35%] rounded-full bg-[radial-gradient(closest-side,rgb(185_221_245/0.28),rgb(120_157_189/0.08)_55%,transparent)]" />
          <div className="absolute inset-[-6%] rounded-full bg-[radial-gradient(closest-side,rgb(244_247_252/0.35),transparent)] blur-xl" />
          <Image
            src={moon}
            alt=""
            sizes="(min-width: 1024px) 34vw, (min-width: 640px) 46vw, 68vw"
            className="relative h-auto w-full brightness-[1.06] drop-shadow-[0_0_60px_rgb(185_221_245/0.45)]"
            preload
          />
        </div>
      </motion.div>

      {/* Giant wordmark tucked behind the trees */}
      <motion.p
        style={{ y: wordY, opacity: wordOpacity }}
        className="absolute inset-x-0 bottom-[11%] text-center font-display text-[13.5vw] leading-none font-light tracking-[0.02em] whitespace-nowrap select-none sm:bottom-[9%]"
      >
        <span className="bg-linear-to-b from-snow/55 via-frost/25 to-transparent bg-clip-text text-transparent">
          {wordmark}
        </span>
      </motion.p>

      <motion.div style={{ y: forestY }} className="absolute inset-x-0 bottom-0 h-[34%] min-h-[220px] sm:h-[40%]">
        <Image src={forest} alt="" fill sizes="100vw" className="object-cover object-bottom" />
      </motion.div>

      <NightSky stars={false} density={0.9} />

      <div className="absolute inset-x-0 bottom-0 h-40 bg-linear-to-b from-transparent to-midnight" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_20%_45%,rgb(8_12_20/0.75),transparent_60%)]" />
    </div>
  );
}
