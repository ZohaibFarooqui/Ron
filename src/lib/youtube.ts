import { cacheLife } from "next/cache";

export type YouTubeVideo = {
  id: string;
  title: string;
  url: string;
  published: string;
  isShort: boolean;
  thumbnail: string;
};

const decode = (s: string) =>
  s
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&#(\d+);/g, (_, n: string) => String.fromCodePoint(Number(n)))
    .replace(/&amp;/g, "&");

const pick = (xml: string, tag: string) => xml.match(new RegExp(`<${tag}[^>]*>([^<]*)</${tag}>`))?.[1] ?? "";

/** Drops the "| #roninamoon on #Twitch" style suffix clip titles often carry. */
export const cleanTitle = (title: string) =>
  title.replace(/\s*\|\s*#\S+\s+on\s+#\S+\s*$/i, "").trim() || title;

/**
 * Latest uploads from a YouTube channel, read from its public RSS feed
 * (no API key required). Cached and refreshed roughly every hour; returns
 * an empty list if YouTube can't be reached so the section simply hides.
 */
export async function getLatestVideos(channelId: string, count: number): Promise<YouTubeVideo[]> {
  "use cache";
  cacheLife("hours");

  if (!channelId || count <= 0) return [];

  try {
    const res = await fetch(
      `https://www.youtube.com/feeds/videos.xml?channel_id=${encodeURIComponent(channelId)}`,
      { signal: AbortSignal.timeout(8000) }
    );
    if (!res.ok) return [];
    const xml = await res.text();

    const entries = xml.split("<entry>").slice(1, count + 1);
    const videos = entries
      .map((entry) => {
        const id = pick(entry, "yt:videoId");
        const url = entry.match(/<link rel="alternate" href="([^"]+)"/)?.[1] ?? `https://www.youtube.com/watch?v=${id}`;
        return {
          id,
          title: decode(pick(entry, "title")),
          url,
          published: pick(entry, "published"),
          isShort: url.includes("/shorts/"),
        };
      })
      .filter((v) => /^[\w-]{11}$/.test(v.id));

    return Promise.all(videos.map(async (v) => ({ ...v, thumbnail: await thumbnailFor(v.id, v.isShort) })));
  } catch {
    return [];
  }
}

/**
 * Shorts usually have a sharp, tall 9:16 thumbnail ("oar2"), but not always.
 * Check it exists, otherwise use the standard one (the card crops it to fit).
 */
async function thumbnailFor(id: string, isShort: boolean) {
  const standard = `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
  if (!isShort) return standard;
  const tall = `https://i.ytimg.com/vi/${id}/oar2.jpg`;
  try {
    const res = await fetch(tall, { method: "HEAD", signal: AbortSignal.timeout(4000) });
    return res.ok ? tall : standard;
  } catch {
    return standard;
  }
}
