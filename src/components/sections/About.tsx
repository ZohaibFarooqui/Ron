import { about } from "@/config/site";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { PiscesConstellation } from "@/components/ui/PiscesConstellation";

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="starfield relative overflow-hidden py-28 sm:py-36">
      {/* soft moonlight wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 right-[-10%] size-[640px] rounded-full bg-[radial-gradient(closest-side,rgb(185_221_245/0.08),transparent)]"
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-16 lg:grid-cols-12 lg:gap-10">
          {/* Introduction */}
          <div className="lg:col-span-7">
            <SectionHeading index={1} eyebrow="About" id="about-title" title={about.heading} />

            <Reveal delay={0.1}>
              <p className="mt-10 max-w-xl font-display text-[clamp(1.5rem,2.6vw,2.1rem)] leading-[1.35] font-light text-snow/90 text-pretty">
                {about.intro}
              </p>
            </Reveal>

            {/* Fact sheet */}
            <Reveal delay={0.15}>
              <dl className="mt-14 grid max-w-xl grid-cols-2 border-t hairline">
                {about.facts.map(({ label, value }, i) => (
                  <div
                    key={label}
                    className={`border-b hairline py-5 ${i % 2 === 0 ? "border-r pr-5" : "pl-5 sm:pl-8"}`}
                  >
                    <dt className="eyebrow">{label}</dt>
                    <dd className="mt-2 font-display text-2xl text-snow sm:text-[1.75rem]">{value}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>

            <Reveal delay={0.2} className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
              <p className="eyebrow">Favourite colours</p>
              <ul className="flex flex-wrap gap-5">
                {about.favouriteColours.map(({ name, hex }) => (
                  <li key={name} className="flex items-center gap-2.5 text-sm text-silver">
                    <span
                      aria-hidden="true"
                      className="size-5 rounded-full ring-1 ring-silver/30 ring-offset-2 ring-offset-midnight"
                      style={{ background: hex }}
                    />
                    {name}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          {/* Constellation & season card */}
          <div className="relative lg:col-span-5">
            <Reveal className="relative mx-auto max-w-md lg:mt-24">
              <div className="relative aspect-[420/290] w-full">
                <PiscesConstellation className="absolute inset-0 h-full w-full" />
              </div>
              <figure className="relative mt-12 overflow-hidden border-l border-ice/30 pl-6">
                <blockquote className="font-display text-2xl leading-snug font-light text-snow/90 italic">
                  {about.seasonNote}
                </blockquote>
                <figcaption className="eyebrow mt-4">Favourite season</figcaption>
                <FallingLeaf />
              </figure>
            </Reveal>
          </div>
        </div>

        {/* Things I love — a flowing typographic run */}
        <Reveal className="mt-28 border-t hairline pt-14">
          <h3 className="eyebrow">Things I love</h3>
          <ul className="mt-8 flex flex-wrap items-baseline gap-x-2 gap-y-3 font-display text-[clamp(1.75rem,4vw,3.25rem)] leading-tight font-light">
            {about.loves.map((item, i) => (
              <li key={item} className="flex items-baseline gap-2">
                <span className="cursor-default text-silver/55 transition-colors duration-500 hover:text-snow hover:text-glow">
                  {item}
                </span>
                {i < about.loves.length - 1 && (
                  <span aria-hidden="true" className="text-[0.5em] text-ice/60">
                    ✦
                  </span>
                )}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

/** A single autumn leaf drifting down the season card. */
function FallingLeaf() {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className="absolute top-0 right-2 size-6 text-ice/60 motion-safe:animate-[leaf_9s_ease-in-out_infinite]"
    >
      <path
        d="M4 20C4 10 10 4 20 4c0 10-6 16-16 16Zm0 0L14 10"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
    </svg>
  );
}
