/** Joins class names, skipping falsy values. */
export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

/** Official Spotify embed URL for a track (dark theme, never autoplays). */
export function spotifyEmbedUrl(trackId: string) {
  return `https://open.spotify.com/embed/track/${encodeURIComponent(trackId)}?utm_source=generator&theme=0`;
}

export function spotifyTrackUrl(trackId: string) {
  return `https://open.spotify.com/track/${encodeURIComponent(trackId)}`;
}

/**
 * Official Twitch player URL. Twitch requires a `parent` parameter matching
 * the domain the player is embedded on, so it is passed in at runtime.
 */
export function twitchPlayerUrl(channel: string, parent: string) {
  const params = new URLSearchParams({
    channel,
    parent,
    autoplay: "false",
  });
  return `https://player.twitch.tv/?${params.toString()}`;
}

/** Two-digit index label: 1 → "01". */
export const pad = (n: number) => String(n).padStart(2, "0");
