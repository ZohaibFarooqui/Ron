import { Suspense } from "react";
import { ArrowUpRight, CalendarDays, Gamepad2 } from "lucide-react";
import { streaming } from "@/config/site";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { BrandIcon } from "@/components/ui/BrandIcons";
import { TwitchPlayer } from "./TwitchPlayer";
import { RiotId } from "./RiotId";
import { LatestClips } from "./LatestClips";

export function Streaming() {
  const { favouriteGames, schedule, riotId } = streaming;

  return (
    <section
      id="streaming"
      aria-labelledby="streaming-title"
      className="relative overflow-hidden border-t hairline bg-linear-to-b from-charcoal/60 to-midnight py-28 sm:py-36"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/4 -left-40 size-140 rounded-full bg-[radial-gradient(closest-side,rgb(185_221_245/0.10),transparent)]"
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-10 lg:flex-row lg:items-end">
          <SectionHeading index={2} eyebrow="Streaming" id="streaming-title" title={streaming.heading} text={streaming.text} />
          <Reveal delay={0.1} className="flex flex-wrap gap-3">
            <ButtonLink href={streaming.url} external>
              <BrandIcon platform="twitch" className="size-4" />
              Follow on Twitch
            </ButtonLink>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Player */}
          <Reveal className="min-w-0 lg:col-span-8">
            <div className="relative">
              <div aria-hidden="true" className="absolute -inset-px bg-linear-to-br from-ice/60 via-ice/10 to-transparent" />
              <div aria-hidden="true" className="absolute -inset-8 -z-10 bg-[radial-gradient(closest-side,rgb(185_221_245/0.12),transparent)] blur-2xl" />
              <div className="relative bg-midnight p-1.5">
                {streaming.embed ? (
                  <TwitchPlayer channel={streaming.channel} url={streaming.url} />
                ) : (
                  <a
                    href={streaming.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex aspect-video flex-col items-center justify-center gap-4 bg-charcoal font-display text-3xl text-snow transition-colors hover:text-ice"
                  >
                    <BrandIcon platform="twitch" className="size-10 text-ice" />
                    Watch on Twitch
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                )}
              </div>
            </div>
            <p className="mt-4 text-sm text-silver/60">
              Can&apos;t see the player?{" "}
              <a
                href={streaming.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-ice underline decoration-ice/30 underline-offset-4 transition-colors hover:decoration-ice"
              >
                Watch directly on Twitch<span className="sr-only"> (opens in a new tab)</span>
              </a>
              .
            </p>
          </Reveal>

          {/* Side panel: schedule, games, Riot ID */}
          <div className="flex min-w-0 flex-col gap-12 lg:col-span-4">
            <Reveal delay={0.1}>
              <h3 className="eyebrow flex items-center gap-2.5">
                <CalendarDays aria-hidden="true" className="size-4 text-ice" />
                Upcoming streams
              </h3>
              {schedule.length > 0 ? (
                <ol className="mt-5 border-t hairline">
                  {schedule.map(({ day, time, title }) => (
                    <li key={`${day}-${time}`} className="grid grid-cols-[6.5rem_1fr] gap-4 border-b hairline py-4">
                      <span>
                        <span className="block font-display text-xl text-snow">{day}</span>
                        <span className="text-xs text-steel">{time}</span>
                      </span>
                      <span className="self-center text-sm text-silver">{title}</span>
                    </li>
                  ))}
                </ol>
              ) : (
                <div className="mt-5 border-t hairline pt-5">
                  <p className="font-display text-2xl leading-snug font-light text-snow">
                    The latest schedule lives on Twitch.
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-silver/70">
                    Follow the channel to get a notification whenever a stream starts.
                  </p>
                  <a
                    href={streaming.scheduleUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group mt-5 inline-flex items-center gap-2 text-sm font-semibold text-ice"
                  >
                    See the schedule
                    <ArrowUpRight aria-hidden="true" className="size-4 transition-transform duration-500 ease-moon group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </div>
              )}
            </Reveal>

            {favouriteGames.length > 0 && (
              <Reveal delay={0.15}>
                <h3 className="eyebrow flex items-center gap-2.5">
                  <Gamepad2 aria-hidden="true" className="size-4 text-ice" />
                  Favourite games
                </h3>
                <ul className="mt-5 border-t hairline">
                  {favouriteGames.map((game) => (
                    <li key={game} className="border-b hairline py-3.5 font-display text-xl text-snow">
                      {game}
                    </li>
                  ))}
                </ul>
              </Reveal>
            )}

            {riotId && (
              <Reveal delay={0.2}>
                <RiotId id={riotId} />
              </Reveal>
            )}
          </div>
        </div>

        {streaming.clips.count > 0 && (
          <Suspense fallback={null}>
            <LatestClips />
          </Suspense>
        )}
      </div>
    </section>
  );
}
