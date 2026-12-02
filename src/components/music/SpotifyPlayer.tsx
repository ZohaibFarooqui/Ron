"use client";

import { spotifyEmbedUrl } from "@/lib/utils";
import { useMusic } from "./MusicProvider";

/** The Spotify player for the music section (falls back to a plain embed). */
export function SpotifyPlayer({ trackId }: { trackId: string }) {
  const { status, attach } = useMusic();

  if (status === "failed") {
    return (
      <iframe
        src={spotifyEmbedUrl(trackId)}
        title="Spotify player — a song on repeat"
        width="100%"
        height="352"
        loading="lazy"
        allow="clipboard-write; encrypted-media; fullscreen; picture-in-picture"
        className="block w-full rounded-xl border-0"
      />
    );
  }

  return (
    <div className="relative h-[352px] overflow-hidden rounded-xl bg-charcoal [&_iframe]:block [&_iframe]:rounded-xl">
      {status === "loading" && (
        <div aria-hidden="true" className="absolute inset-0 flex animate-pulse items-center gap-6 p-6">
          <div className="aspect-square h-full max-h-60 rounded-lg bg-silver/5" />
          <div className="flex-1 space-y-3">
            <div className="h-5 w-2/3 rounded bg-silver/5" />
            <div className="h-4 w-1/3 rounded bg-silver/5" />
          </div>
        </div>
      )}
      <div ref={attach} className="relative" />
    </div>
  );
}
