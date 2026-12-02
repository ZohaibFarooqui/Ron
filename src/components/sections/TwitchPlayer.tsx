"use client";

import Image from "next/image";
import { Play } from "lucide-react";
import { useState } from "react";
import { BrandIcon } from "@/components/ui/BrandIcons";
import { twitchPlayerUrl } from "@/lib/utils";
import nightSky from "../../../public/images/night-sky.webp";

type Props = { channel: string; url: string };

/**
 * Click-to-load Twitch player. Nothing from Twitch loads until the visitor
 * asks for it, which keeps the page fast. Twitch requires the embedding
 * domain as `parent`; it is read from the current hostname, so the player
 * works on localhost, Vercel preview URLs and any custom domain.
 */
export function TwitchPlayer({ channel, url }: Props) {
  const [src, setSrc] = useState<string | null>(null);

  return (
    <div className="relative aspect-video w-full overflow-hidden bg-charcoal">
      {src ? (
        <iframe
          src={src}
          title={`${channel} live on Twitch`}
          allowFullScreen
          className="absolute inset-0 h-full w-full"
        />
      ) : (
        <button
          type="button"
          onClick={() => setSrc(twitchPlayerUrl(channel, window.location.hostname))}
          className="group absolute inset-0 flex flex-col items-center justify-center gap-3 text-snow sm:gap-5"
        >
          <Image
            src={nightSky}
            alt=""
            fill
            sizes="(min-width: 1024px) 60vw, 100vw"
            placeholder="blur"
            className="object-cover opacity-70 transition-transform duration-[1.6s] ease-moon group-hover:scale-[1.04]"
          />
          <span className="absolute inset-0 bg-linear-to-t from-midnight via-midnight/40 to-transparent" />
          <span className="relative grid size-14 place-items-center rounded-full bg-ice sm:size-20 text-midnight shadow-[0_0_0_10px_rgb(185_221_245/0.15),0_20px_60px_-10px_rgb(185_221_245/0.8)] transition-transform duration-500 ease-moon group-hover:scale-110">
            <Play aria-hidden="true" className="ml-1 size-5 fill-midnight sm:size-7" />
          </span>
          <span className="relative text-center">
            <span className="block font-display text-xl sm:text-3xl">Load the stream player</span>
            <span className="mt-2 hidden text-xs tracking-[0.2em] text-silver/70 uppercase sm:block">
              Plays only when you press play · loads content from Twitch
            </span>
          </span>
        </button>
      )}
      <noscript>
        <a href={url} className="absolute inset-0 grid place-items-center text-snow underline">
          Watch {channel} on Twitch
        </a>
      </noscript>
      {!src && (
        <span className="pointer-events-none absolute top-4 left-4 hidden items-center sm:flex gap-2 rounded-full bg-midnight/70 px-3 py-1.5 text-[0.6875rem] font-semibold tracking-[0.15em] text-snow uppercase backdrop-blur">
          <BrandIcon platform="twitch" className="size-3 text-ice" />
          twitch.tv/{channel}
        </span>
      )}
    </div>
  );
}
