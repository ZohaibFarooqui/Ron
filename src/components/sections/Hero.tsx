import { ArrowRight } from "lucide-react";
import { hero, site, streaming } from "@/config/site";
import { ButtonLink } from "@/components/ui/Button";
import { BrandIcon } from "@/components/ui/BrandIcons";
import { HeroScene } from "./HeroScene";

export function Hero() {
  const [lead, rest] = splitEmphasis(hero.heading, hero.emphasis);

  return (
    <section id="home" aria-labelledby="hero-title" className="relative h-svh min-h-[640px] overflow-hidden">
      <HeroScene wordmark={site.wordmark} />

      <div className="relative z-10 mx-auto flex h-full max-w-7xl flex-col justify-end px-5 pt-24 pb-[27vh] sm:justify-center sm:px-8 sm:pb-[26vh]">
        <p className="eyebrow flex items-center gap-3 text-ice/80 motion-safe:animate-[fade-up_1.2s_var(--ease-moon)_0.1s_both]">
          <span aria-hidden="true" className="text-base tracking-normal text-ice">☾</span>
          {hero.eyebrow}
        </p>

        <h1
          id="hero-title"
          className="mt-6 max-w-[13ch] font-display text-[clamp(3rem,8.4vw,7rem)] leading-[0.92] font-light tracking-[-0.015em] text-snow text-glow motion-safe:animate-[fade-up_1.4s_var(--ease-moon)_0.25s_both]"
        >
          <span className="sr-only">{site.name} — </span>
          {lead}
          {rest && <em className="font-normal text-frost italic">{rest}</em>}
        </h1>

        <p className="mt-7 max-w-md text-base leading-relaxed text-silver/85 sm:text-lg motion-safe:animate-[fade-up_1.4s_var(--ease-moon)_0.45s_both]">
          {hero.text}
        </p>

        <div className="mt-10 flex flex-wrap items-center gap-3 motion-safe:animate-[fade-up_1.4s_var(--ease-moon)_0.6s_both]">
          <ButtonLink href={hero.primaryCta.href}>
            {hero.primaryCta.label}
            <ArrowRight aria-hidden="true" className="size-4 transition-transform duration-500 ease-moon group-hover:translate-x-1" />
          </ButtonLink>
          <ButtonLink href={streaming.url} variant="ghost" external>
            <BrandIcon platform="twitch" className="size-4 text-ice" />
            {hero.secondaryCta.label}
          </ButtonLink>
        </div>
      </div>

      <a
        href="#about"
        className="group absolute bottom-7 left-1/2 z-10 hidden -translate-x-1/2 sm:flex flex-col items-center gap-3 text-[0.625rem] font-semibold tracking-[0.35em] text-silver/60 uppercase transition-colors hover:text-snow"
      >
        Scroll
        <span aria-hidden="true" className="relative h-12 w-px overflow-hidden bg-silver/20">
          <span className="absolute -top-1 left-0 h-3 w-px animate-scroll-dot bg-ice" />
        </span>
      </a>
    </section>
  );
}

/** Splits the heading so the emphasised words can be styled differently. */
function splitEmphasis(text: string, emphasis: string): [string, string] {
  const i = emphasis ? text.lastIndexOf(emphasis) : -1;
  return i === -1 ? [text, ""] : [text.slice(0, i), text.slice(i)];
}
