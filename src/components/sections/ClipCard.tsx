"use client";

import Image from "next/image";
import { Play } from "lucide-react";
import { useState } from "react";
import type { YouTubeVideo } from "@/lib/youtube";
import { cn } from "@/lib/utils";

type Props = { video: YouTubeVideo; title: string; date: string };

/**
 * A clip card that only loads YouTube's (privacy-enhanced) player once the
 * visitor presses play — until then it's just a thumbnail.
 */
export function ClipCard({ video, title, date }: Props) {
  const [playing, setPlaying] = useState(false);

  return (
    <figure className="group">
      <div
        className={cn(
          "relative overflow-hidden bg-charcoal ring-1 ring-silver/10 transition-shadow duration-700 ring-inset",
          video.isShort ? "aspect-[9/16]" : "aspect-video",
          !playing && "hover:shadow-[0_30px_80px_-30px_rgb(185_221_245/0.45)]"
        )}
      >
        {playing ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1&playsinline=1&rel=0`}
            title={title}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
            className="absolute inset-0 h-full w-full"
          />
        ) : (
          <button type="button" onClick={() => setPlaying(true)} className="absolute inset-0 block w-full text-left">
            <Image
              src={video.thumbnail}
              alt=""
              fill
              sizes="(min-width: 1024px) 22vw, (min-width: 640px) 33vw, 80vw"
              className="object-cover transition-transform duration-[1.4s] ease-moon group-hover:scale-[1.04]"
            />
            <span className="absolute inset-0 bg-linear-to-t from-midnight/95 via-midnight/10 to-transparent" />
            <span className="absolute top-1/2 left-1/2 grid size-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-snow/15 text-snow ring-1 ring-snow/40 backdrop-blur-md transition-all duration-500 ease-moon ring-inset group-hover:scale-110 group-hover:bg-snow group-hover:text-midnight">
              <Play aria-hidden="true" className="ml-0.5 size-5 fill-current" />
            </span>
            <span className="sr-only">Play clip: {title}</span>
          </button>
        )}
      </div>
      <figcaption className="mt-4">
        <p className="line-clamp-2 font-display text-xl leading-snug text-snow">{title}</p>
        <p className="mt-1 text-xs tracking-[0.15em] text-steel uppercase">
          <time dateTime={video.published}>{date}</time>
        </p>
      </figcaption>
    </figure>
  );
}
