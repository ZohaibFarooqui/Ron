import { ArrowUpRight } from "lucide-react";
import { music } from "@/config/site";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { spotifyTrackUrl } from "@/lib/utils";
import { SpotifyPlayer } from "@/components/music/SpotifyPlayer";

const bars = [0.35, 0.7, 0.5, 0.9, 0.6, 0.4, 0.8, 0.55, 0.3, 0.65, 0.95, 0.5, 0.75, 0.4, 0.6, 0.85, 0.45, 0.7, 0.35, 0.6];

export function Music() {
  return (
    <section
      id="music"
      aria-labelledby="music-title"
      className="grain relative overflow-hidden border-t hairline bg-ink/60 py-28 sm:py-36"
    >
      {/* Vinyl record — slowly turning, partly hidden behind the player */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 right-[-22rem] hidden size-[46rem] -translate-y-1/2 lg:block"
      >
        <div className="size-full animate-spin-slow rounded-full bg-[repeating-radial-gradient(circle,rgb(255_255_255/0.035)_0_1px,transparent_1px_6px)] ring-1 ring-silver/10">
          <div className="absolute inset-[38%] rounded-full bg-[conic-gradient(from_40deg,#b9ddf5,#789dbd,#dceeff,#b9ddf5)] opacity-60" />
          <div className="absolute inset-[48.5%] rounded-full bg-midnight" />
        </div>
      </div>

      <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-5 sm:px-8 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <SectionHeading index={3} eyebrow={music.eyebrow} id="music-title" title={music.heading} text={music.text} />

          {/* Decorative equaliser */}
          <Reveal delay={0.15} className="mt-12 flex h-14 items-end gap-[5px]">
            {bars.map((h, i) => (
              <span
                key={i}
                aria-hidden="true"
                className="w-[3px] origin-bottom rounded-full bg-linear-to-t from-steel/40 to-ice motion-safe:animate-[eq_1.6s_ease-in-out_infinite_alternate]"
                style={{ height: `${h * 100}%`, animationDelay: `${(i % 7) * -0.23}s` }}
              />
            ))}
          </Reveal>

          <Reveal delay={0.2}>
            <a
              href={spotifyTrackUrl(music.spotifyTrackId)}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-10 inline-flex items-center gap-2 text-sm font-semibold text-ice"
            >
              Open in Spotify
              <ArrowUpRight aria-hidden="true" className="size-4 transition-transform duration-500 ease-moon group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </Reveal>
        </div>

        <Reveal delay={0.1} className="lg:col-span-7">
          <div className="relative mx-auto max-w-2xl">
            {/* glow + corner ticks frame the embed like a little stage */}
            <div
              aria-hidden="true"
              className="absolute -inset-10 rounded-[2rem] bg-[radial-gradient(closest-side,rgb(185_221_245/0.16),transparent)] blur-2xl"
            />
            <Corners />
            <div className="relative rounded-[14px] bg-midnight/80 p-2 shadow-[0_40px_120px_-30px_rgb(0_0_0/0.9)] ring-1 ring-silver/10">
              <SpotifyPlayer trackId={music.spotifyTrackId} />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Corners() {
  const tick = "absolute size-5 border-ice/60";
  return (
    <div aria-hidden="true" className="pointer-events-none absolute -inset-4">
      <span className={`${tick} top-0 left-0 border-t border-l`} />
      <span className={`${tick} top-0 right-0 border-t border-r`} />
      <span className={`${tick} bottom-0 left-0 border-b border-l`} />
      <span className={`${tick} right-0 bottom-0 border-r border-b`} />
    </div>
  );
}
