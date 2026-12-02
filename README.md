# RoninaMoon ☾

Ronina's personal website and streaming hub, a little universe of games, music, creativity and moonlight.

Built with **Next.js 16** (App Router), **TypeScript**, **Tailwind CSS 4**, **Motion** and **Lucide** icons. It's a single, fully static page, so it's fast, free to host on Vercel, and has no database or backend.

---

## Run it locally

You need [Node.js](https://nodejs.org) 20.9 or newer.

```bash
npm install        # first time only
npm run dev        # http://localhost:3000
```

Other commands:

| Command          | What it does                              |
| ---------------- | ----------------------------------------- |
| `npm run build`  | Production build (what Vercel runs)       |
| `npm run start`  | Serve the production build locally        |
| `npm run lint`   | Check the code with ESLint                |

---

## Updating content (no coding needed)

**Almost everything lives in one file: [`src/config/site.ts`](src/config/site.ts).**

Open it, change the text between the quotes, save, and the page updates. Each part is labelled:

| Want to change…                         | Look for          |
| --------------------------------------- | ----------------- |
| Hero heading, subtitle, buttons         | `hero`            |
| Bio, facts, favourite colours, loves    | `about`           |
| Twitch channel, schedule, favourite games, Riot ID | `streaming` |
| Latest clips (YouTube channel, how many) | `streaming.clips` |
| The Spotify song                        | `music.spotifyTrackId` |
| The "little things" interests           | `interests.items` |
| Social links (add/remove/reorder)       | `socials`         |
| Footer sign-off and website credit      | `footer`          |
| Page title & description for Google     | `seo`             |

### Common edits

**Add an upcoming stream.** These appear as a schedule list in the Streaming section:

```ts
schedule: [
  { day: "Friday", time: "8:00 PM GMT", title: "Cozy games & chatting" },
],
```

While the list is empty, visitors are sent to the schedule on Twitch instead. That page always stays up to date, and the Twitch player itself also shows upcoming streams when the channel is offline.

**Add favourite games.** A "Favourite games" list appears as soon as there's at least one:

```ts
favouriteGames: ["Game one", "Game two"],
```

**Latest clips.** The newest uploads from the `roninamoonclips` YouTube channel appear automatically under the Twitch player and refresh about once an hour, with no API key. To use a different channel, change `streaming.clips.youtubeChannelId` (the `UC…` part of a channel link). Set `count` to `0` to hide the row.

**Riot ID.** Shown with a copy button. Change `streaming.riotId`, or set it to `""` to hide it.

**Change the song.** Copy a Spotify track link, e.g. `https://open.spotify.com/track/08Pvcb7tO6Ac2TRB9zr4Wa`, and paste the part after `/track/` into `music.spotifyTrackId`.

**Add a social link.** Add an entry to `socials`. Supported icons are `"twitch"`, `"discord"`, `"youtube"`, `"tiktok"`, `"instagram"` and `"x"`. To support another platform, add its icon path to [`src/components/ui/BrandIcons.tsx`](src/components/ui/BrandIcons.tsx). The **first** link in the list is shown as the large featured one.

### Images

All artwork (moon, night sky, snowy forest, favicon, link-preview image) is original and was generated specifically for this site, so there are no licensing worries. Files:

- `public/images/moon.webp`, `night-sky.webp`, `snowy-forest.webp`: hero layers
- `src/app/opengraph-image.png` / `twitter-image.png`: the preview shown when the link is shared (1200×630)
- `src/app/icon.svg`, `apple-icon.png`, `favicon.ico`: browser and phone icons

To use your own picture, replace a file with one of the same name and similar proportions.

---

## Deploying to Vercel

1. Push this folder to your GitHub repository:
   ```bash
   git add .
   git commit -m "RoninaMoon website"
   git push -u origin main
   ```
2. Go to [vercel.com/new](https://vercel.com/new) and **import** the GitHub repository.
3. Vercel detects Next.js automatically. Keep the default settings and click **Deploy**.
4. Done. Every push to `main` now redeploys the site automatically, and pull requests get preview links.

### Environment variables

None are required.

| Name                   | Required | Purpose |
| ---------------------- | -------- | ------- |
| `NEXT_PUBLIC_SITE_URL` | No       | Your public URL (e.g. `https://roninamoon.com`). Used for SEO tags, the sitemap and link previews. If unset, Vercel's production URL is used automatically. Set it when you add a custom domain (Vercel → Project → Settings → Environment Variables), then redeploy. |

See [`.env.example`](.env.example).

### Custom domain

Vercel → Project → **Settings → Domains** → add your domain and follow the DNS instructions. Then set `NEXT_PUBLIC_SITE_URL` as above.

---

## Embeds

### Twitch

The player uses Twitch's official embed (`player.twitch.tv`). Twitch requires a **`parent`** parameter that matches the domain the player is shown on, otherwise the player refuses to load.

**This is handled automatically.** The site reads the current hostname in the browser and passes it as `parent`, so the player works on `localhost`, every Vercel preview URL, and any custom domain, with nothing to configure. (Twitch only allows embeds on HTTPS sites, which Vercel provides; `localhost` is the exception for development.)

To keep the page fast and private, the player loads only when a visitor clicks **Load the stream player**. It never autoplays. A direct "Watch on Twitch" link is always shown beneath it as a fallback. To hide the player completely, set `streaming.embed` to `false`.

The site never claims the channel is live. The Twitch player itself shows the real live or offline status.

### Spotify

The music section uses Spotify's official embed, loaded through Spotify's iFrame API. It needs no keys or configuration and works on any domain. A small floating **"Play my song"** button appears once visitors scroll past the hero, so they can start or pause the song from anywhere on the page.

The song never starts by itself. Browsers block sound that plays before a visitor interacts with the page, so one tap is always needed. Visitors who aren't logged in to Spotify hear Spotify's 30-second preview, and logged-in visitors hear the full song. The track is streamed by Spotify, never downloaded or hosted here. If the API can't load, the section falls back to the plain Spotify embed.

### YouTube clips

Read from the channel's public RSS feed on the server and cached for an hour. Each clip plays only when tapped, using YouTube's privacy-enhanced player (`youtube-nocookie.com`). If YouTube can't be reached, the row simply hides.

---

## Project structure

```text
src/
  app/
    layout.tsx            fonts, SEO metadata, skip link
    page.tsx              assembles the sections + structured data
    globals.css           design tokens (colours, fonts, animations)
    icon.svg, apple-icon.png, favicon.ico, opengraph-image.png, twitter-image.png
    robots.ts, sitemap.ts, manifest.ts
  components/
    layout/   Navbar, Footer
    sections/ Hero (+HeroScene), About, Streaming (+TwitchPlayer, RiotId, LatestClips, ClipCard),
              Music, Interests, Socials
    music/    MusicProvider, SpotifyPlayer, FloatingPlayer
    ui/       Button, SectionHeading, Reveal, NightSky, PiscesConstellation,
              InterestArt, CrescentMoon, BrandIcons, MotionProvider
  config/
    site.ts               ← all editable content
  lib/
    utils.ts              small helpers (class names, embed URLs)
    youtube.ts            latest-videos feed (cached hourly)
public/
  images/                 hero artwork
```

## Design notes

- **Palette:** midnight `#080C14`, charcoal `#111722`, snow `#F4F7FC`, icy blue `#B9DDF5` (signature accent), muted blue `#789DBD`, silver `#C8D2DE`. The site uses only Ronina's favourite colours (black, white and icy blue), including on the Twitch buttons and player.
- **Type:** Cormorant Garamond (editorial serif display) + Manrope (clean sans for body and labels), self-hosted through `next/font`.
- **Motion:** stars twinkle and snow falls on a single lightweight canvas that pauses offscreen. Sections fade in as you scroll, and the hero layers move with gentle parallax. Everything respects the visitor's **reduce motion** setting.
- **Accessibility:** semantic landmarks and headings, skip link, keyboard-navigable menu and interest tabs, visible focus rings, and labelled external links.
