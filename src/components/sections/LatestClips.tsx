import { ArrowUpRight } from "lucide-react";
import { streaming } from "@/config/site";
import { cleanTitle, getLatestVideos } from "@/lib/youtube";
import { Reveal } from "@/components/ui/Reveal";
import { BrandIcon } from "@/components/ui/BrandIcons";
import { ClipCard } from "./ClipCard";

const dateFormat = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });

/** Newest clips from the clips channel. Hidden entirely if none can be loaded. */
export async function LatestClips() {
  const { clips } = streaming;
  const videos = await getLatestVideos(clips.youtubeChannelId, clips.count);
  if (videos.length === 0) return null;

  return (
    <div className="mt-24">
      <Reveal className="flex flex-wrap items-end justify-between gap-6 border-b hairline pb-6">
        <h3 className="font-display text-[clamp(2rem,4vw,3rem)] leading-none font-light text-snow">{clips.heading}</h3>
        <a
          href={clips.channelUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center gap-2 text-sm font-semibold text-ice"
        >
          <BrandIcon platform="youtube" className="size-4" />
          More clips on YouTube
          <ArrowUpRight aria-hidden="true" className="size-4 transition-transform duration-500 ease-moon group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      </Reveal>

      <ul className="-mx-5 mt-10 flex snap-x snap-mandatory scroll-px-5 gap-5 overflow-x-auto px-5 pb-4 [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-3 sm:gap-6 sm:overflow-visible sm:px-0 lg:gap-10">
        {videos.map((video, i) => (
          <Reveal as="li" key={video.id} delay={0.08 * i} className="w-[72vw] shrink-0 snap-start sm:w-auto">
            <ClipCard
              video={video}
              title={cleanTitle(video.title)}
              date={video.published ? dateFormat.format(new Date(video.published)) : ""}
            />
          </Reveal>
        ))}
      </ul>
    </div>
  );
}
