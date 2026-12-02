import { ArrowUpRight } from "lucide-react";
import { socials } from "@/config/site";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { BrandIcon } from "@/components/ui/BrandIcons";
import { cn } from "@/lib/utils";

/** Column spans for the links after the first three, so the last row always fills. */
const tailSpan: Record<number, string> = { 1: "lg:col-span-12", 2: "lg:col-span-6", 3: "lg:col-span-4" };

export function Socials() {
  const [featured, ...others] = socials;
  const side = others.slice(0, 3);
  const tail = others.slice(3);

  return (
    <section id="socials" aria-labelledby="socials-title" className="starfield relative overflow-hidden border-t hairline py-28 sm:py-36">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          index={5}
          eyebrow="Socials"
          id="socials-title"
          title={
            <>
              Find me <em className="text-frost italic">around the moon</em>
            </>
          }
        />

        <ul className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-12 lg:gap-5">
          {featured && (
            <Reveal as="li" className="sm:col-span-2 lg:col-span-7 lg:row-span-3">
              <a
                href={featured.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative flex h-full min-h-[22rem] flex-col justify-between overflow-hidden bg-charcoal p-8 ring-1 ring-ice/15 transition-shadow duration-700 ring-inset hover:ring-ice/50 sm:p-10"
              >
                <span
                  aria-hidden="true"
                  className="absolute -right-24 -bottom-24 size-[28rem] rounded-full bg-[radial-gradient(closest-side,rgb(185_221_245/0.28),transparent)] opacity-60 transition-all duration-1000 ease-moon group-hover:scale-125 group-hover:opacity-100"
                />
                <span className="relative flex items-start justify-between">
                  <span className="grid size-16 place-items-center rounded-full bg-ice text-midnight shadow-[0_0_50px_-6px_rgb(185_221_245/0.85)]">
                    <BrandIcon platform={featured.platform} className="size-7" />
                  </span>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="size-8 text-silver/60 transition-all duration-500 ease-moon group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-ice"
                  />
                </span>
                <span className="relative">
                  <span className="eyebrow">{featured.blurb}</span>
                  <span className="mt-3 block font-display text-[clamp(3rem,7vw,5.5rem)] leading-none font-light text-snow">
                    {featured.label}
                  </span>
                  <span className="mt-3 block text-lg text-ice/80">{featured.handle}</span>
                </span>
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </Reveal>
          )}

          {side.map((link, i) => (
            <SocialRow key={link.url} link={link} delay={0.08 * (i + 1)} className="lg:col-span-5" />
          ))}
          {tail.map((link, i) => (
            <SocialRow
              key={link.url}
              link={link}
              delay={0.08 * (i + 1)}
              className={tailSpan[tail.length] ?? "lg:col-span-4"}
            />
          ))}
        </ul>
      </div>
    </section>
  );
}

function SocialRow({ link, delay, className }: { link: (typeof socials)[number]; delay: number; className?: string }) {
  return (
    <Reveal as="li" delay={delay} className={cn(className)}>
      <a
        href={link.url}
        target="_blank"
        rel="noopener noreferrer"
        className="group relative flex h-full items-center gap-5 overflow-hidden bg-charcoal/60 p-6 ring-1 ring-silver/10 transition-all duration-500 ring-inset hover:bg-charcoal hover:ring-ice/40 sm:p-7"
      >
        <span className="grid size-12 shrink-0 place-items-center rounded-full text-ice ring-1 ring-ice/25 transition-all duration-500 ring-inset group-hover:bg-ice group-hover:text-midnight group-hover:shadow-[0_0_40px_-6px_rgb(185_221_245/0.8)]">
          <BrandIcon platform={link.platform} className="size-5" />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block font-display text-2xl text-snow sm:text-3xl">{link.label}</span>
          <span className="mt-1 block truncate text-sm text-silver/60">{link.handle}</span>
        </span>
        <ArrowUpRight
          aria-hidden="true"
          className="size-5 shrink-0 text-silver/50 transition-all duration-500 ease-moon group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-ice"
        />
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    </Reveal>
  );
}
