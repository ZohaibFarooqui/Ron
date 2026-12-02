/**
 * ────────────────────────────────────────────────────────────────────────────
 *  RoninaMoon — site content
 * ────────────────────────────────────────────────────────────────────────────
 *  This is the ONE file to edit when you want to change what the website says.
 *  Every section reads its text, links and lists from here.
 *
 *  Tips
 *  • Keep the quotes around text: "like this".
 *  • Lists are written as [ "one", "two" ] — add or remove items freely.
 *  • Leave a list empty ( [] ) to hide that part of the page gracefully.
 *  • After saving, run `npm run dev` to preview, then push to GitHub —
 *    Vercel redeploys automatically.
 * ────────────────────────────────────────────────────────────────────────────
 */

import type { SocialPlatform } from "@/components/ui/BrandIcons";

/* ──────────────────────────────────────────────────────────────── Basics ── */

export const site = {
  name: "RoninaMoon",
  /** Short wordmark used in the hero, nav and footer. */
  wordmark: "RONINAMOON",
  firstName: "Ronina",
  /**
   * Your live URL. Set NEXT_PUBLIC_SITE_URL in Vercel once you have a custom
   * domain; Vercel's own URL is used automatically otherwise.
   */
  url:
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "http://localhost:3000"),
  locale: "en_GB",
} as const;

/* ────────────────────────────────────────────────────────────── Metadata ── */

export const seo = {
  title: "RoninaMoon ☾ | A Little Universe of Gaming, Music & Creativity",
  description:
    "Step into RoninaMoon's little universe — gaming, music, creativity, and a little moonlight.",
  keywords: [
    "RoninaMoon",
    "Twitch streamer",
    "content creator",
    "gaming",
    "music",
    "singing",
  ],
  /** Your X handle, used for link previews on X. */
  xHandle: "@roninamoon",
} as const;

/* ────────────────────────────────────────────────────────────── Navigation */

export const navigation = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Streaming", href: "#streaming" },
  { label: "Interests", href: "#interests" },
  { label: "Socials", href: "#socials" },
] as const;

/* ────────────────────────────────────────────────────────────────── Hero ── */

export const hero = {
  eyebrow: "Streamer · Creator · Moon lover",
  heading: "Welcome to my little universe.",
  /** The words in the heading that get the soft italic treatment. */
  emphasis: "little universe.",
  text: "A little corner of the internet filled with games, music, creativity, and moonlight.",
  primaryCta: { label: "Explore my world", href: "#about" },
  secondaryCta: { label: "Watch me on Twitch" },
} as const;

/* ───────────────────────────────────────────────────────────────── About ── */

export const about = {
  heading: "A little about me",
  intro:
    "Hi, I'm Ronina — a Pisces, an INFP-T and a moon lover. I love learning new things, I love singing, and I stream on Twitch.",
  /** Shown as a small editorial fact sheet. */
  facts: [
    { label: "Name", value: "Ronina" },
    { label: "Star sign", value: "Pisces ♓︎" },
    { label: "Personality", value: "INFP-T" },
    { label: "Favourite season", value: "Fall" },
  ],
  /** A short line shown beside the Pisces constellation. */
  seasonNote: "Fall is my favourite season — drifting leaves and all.",
  favouriteColours: [
    { name: "Black", hex: "#080C14" },
    { name: "White", hex: "#FFFFFF" },
    { name: "Icy blue", hex: "#B9DDF5" },
  ],
  /** Things I love — rendered as a flowing typographic list. */
  loves: [
    "Matcha",
    "Sushi",
    "Learning new things",
    "Singing",
    "Rewatching movies",
    "Long walks",
    "Gaming",
    "Yoga & meditation",
    "Streaming",
    "Video editing",
    "Vocal arranging",
  ],
} as const;

/* ───────────────────────────────────────────────────────────── Streaming ── */

export type ScheduleEntry = {
  /** e.g. "Friday" */
  day: string;
  /** e.g. "8:00 PM" — include a timezone so viewers aren't confused. */
  time: string;
  /** e.g. "Cozy games & chatting" */
  title: string;
};

export const streaming = {
  heading: "Come hang out",
  text: "Games, music and good company. Pull up a blanket and say hi in chat.",
  channel: "roninamoon",
  url: "https://www.twitch.tv/roninamoon",
  scheduleUrl: "https://www.twitch.tv/roninamoon/schedule",
  /**
   * Show the Twitch player on the page. Visitors load it with one click,
   * which keeps the page fast and private until they choose to watch.
   */
  embed: true,
  /**
   * Favourite games. Add names here and a "Favourite games" list appears:
   *   favouriteGames: ["Game one", "Game two"],
   */
  favouriteGames: [] as string[],
  /**
   * Upcoming streams. Add entries and they appear as a schedule:
   *   schedule: [{ day: "Friday", time: "8:00 PM GMT", title: "Cozy games" }],
   * When empty, visitors are pointed to the schedule on Twitch instead.
   */
  schedule: [] as ScheduleEntry[],
  /**
   * Riot ID, shown with a copy button so friends can add you in game.
   * Set to "" to hide it.
   */
  riotId: "ttv roninamoon#kris",
  /**
   * Latest clips, pulled automatically from a YouTube channel's public feed
   * (no API key needed). The newest uploads appear on the page and refresh
   * about once an hour. Set `count` to 0 to hide them.
   */
  clips: {
    heading: "Latest clips",
    youtubeChannelId: "UCQUYqjwEBF2Ab3xiuPvjaSA",
    channelUrl: "https://www.youtube.com/channel/UCQUYqjwEBF2Ab3xiuPvjaSA",
    count: 3,
  },
} as const;

/* ───────────────────────────────────────────────────────────────── Music ── */

export const music = {
  eyebrow: "On repeat",
  heading: "A little piece of my playlist",
  text: "A song I love right now. Press play whenever you're ready — it never starts on its own.",
  /** Paste any Spotify track ID (the part after /track/ in a Spotify link). */
  spotifyTrackId: "08Pvcb7tO6Ac2TRB9zr4Wa",
  /** Text on the floating play button that follows visitors down the page. */
  floatingLabel: "Play my song",
} as const;

/* ───────────────────────────────────────────────────────────── Interests ── */

export type InterestArt =
  | "moon"
  | "matcha"
  | "gaming"
  | "music"
  | "walks"
  | "movies"
  | "flowers";

export const interests = {
  heading: "The little things",
  text: "Small joys, big feelings. A few of the things that make up my little universe.",
  items: [
    {
      title: "Moon Lover",
      art: "moon",
      caption: "The moon is the heart of this whole little universe — it's even in the name.",
      tags: ["Moon lover", "Pisces"],
    },
    {
      title: "Matcha Moments",
      art: "matcha",
      caption: "Matcha, always. And sushi, too.",
      tags: ["Matcha", "Sushi"],
    },
    {
      title: "Gaming Nights",
      art: "gaming",
      caption: "Gaming and streaming, then video editing the moments worth keeping.",
      tags: ["Gaming", "Streaming", "Video editing"],
    },
    {
      title: "Music & Singing",
      art: "music",
      caption: "Singing, vocal arranging and a song or two on repeat.",
      tags: ["Singing", "Vocal arranging"],
    },
    {
      title: "Long Walks",
      art: "walks",
      caption: "Long walks, yoga and meditation — slow, quiet time to breathe.",
      tags: ["Long walks", "Yoga", "Meditation"],
    },
    {
      title: "Movie Rewatcher",
      art: "movies",
      caption: "Rewatching movies. Some stories are worth seeing again and again.",
      tags: ["Rewatching movies"],
    },
    {
      title: "Flowers & Seasons",
      art: "flowers",
      caption: "Delicate flowers, snowy nights, and fall — the favourite season of all.",
      tags: ["Flowers", "Fall"],
    },
  ] satisfies {
    title: string;
    art: InterestArt;
    caption: string;
    tags: string[];
  }[],
};

/* ─────────────────────────────────────────────────────────────── Socials ── */

export type SocialLink = {
  platform: SocialPlatform;
  label: string;
  handle: string;
  url: string;
  /** A short line under the platform name. */
  blurb: string;
};

/** The first link is shown as the featured (largest) one. */
export const socials: SocialLink[] = [
  {
    platform: "twitch",
    label: "Twitch",
    handle: "twitch.tv/roninamoon",
    url: "https://www.twitch.tv/roninamoon",
    blurb: "Live streams, games and cozy chats",
  },
  {
    platform: "discord",
    label: "Discord",
    handle: "Join the community",
    url: "https://discord.gg/sutqJRfq7",
    blurb: "Join the community",
  },
  {
    platform: "youtube",
    label: "YouTube",
    handle: "roninamoon",
    url: "https://www.youtube.com/channel/UCOVKCBi2IGpxmadlp_WJNlA",
    blurb: "Videos",
  },
  {
    platform: "youtube",
    label: "YouTube Clips",
    handle: "roninamoonclips",
    url: "https://www.youtube.com/channel/UCQUYqjwEBF2Ab3xiuPvjaSA",
    blurb: "Stream highlights",
  },
  {
    platform: "tiktok",
    label: "TikTok",
    handle: "@roninamoon",
    url: "https://www.tiktok.com/@roninamoon",
    blurb: "Clips and little moments",
  },
  {
    platform: "instagram",
    label: "Instagram",
    handle: "@roninamoon",
    url: "https://www.instagram.com/roninamoon/",
    blurb: "Photos and moments",
  },
  {
    platform: "x",
    label: "X",
    handle: "@roninamoon",
    url: "https://x.com/roninamoon",
    blurb: "Updates and thoughts",
  },
];

/* ──────────────────────────────────────────────────────────────── Footer ── */

export const footer = {
  sendoff: "See you under the moonlight.",
  /** Website credit shown at the very bottom of the page. */
  credit: { label: "Devs And Visuals", url: "https://www.devsandvisuals.com/" },
} as const;
