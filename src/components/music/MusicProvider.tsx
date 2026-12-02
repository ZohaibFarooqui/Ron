"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";

/* Minimal types for Spotify's official iFrame API. */
type EmbedController = {
  togglePlay: () => void;
  addListener: (event: "playback_update" | "ready", cb: (e: { data: { isPaused: boolean } }) => void) => void;
};
type IFrameAPI = {
  createController: (
    el: HTMLElement,
    options: { uri: string; width?: string | number; height?: string | number },
    cb: (controller: EmbedController) => void
  ) => void;
};
declare global {
  interface Window {
    onSpotifyIframeApiReady?: (api: IFrameAPI) => void;
  }
}

type Status = "loading" | "ready" | "failed";

type MusicContext = {
  status: Status;
  playing: boolean;
  /** Plays or pauses. Never called automatically — only from a visitor's tap. */
  toggle: () => void;
  /** Attach the Spotify player inside this element. */
  attach: (host: HTMLElement | null) => void;
};

const Ctx = createContext<MusicContext | null>(null);

export const useMusic = () => {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useMusic must be used inside <MusicProvider>");
  return ctx;
};

/**
 * Loads Spotify's official embed through its iFrame API so the floating
 * "play" button anywhere on the page can control the same player.
 * The API script loads once the page is idle; if it can't load, the
 * section falls back to the plain Spotify iframe.
 */
export function MusicProvider({ trackId, children }: { trackId: string; children: ReactNode }) {
  const [status, setStatus] = useState<Status>("loading");
  const [playing, setPlaying] = useState(false);
  const [host, setHost] = useState<HTMLElement | null>(null);
  const controller = useRef<EmbedController | null>(null);

  useEffect(() => {
    if (!host) return;
    let cancelled = false;

    const timeout = window.setTimeout(() => !controller.current && setStatus("failed"), 10000);

    window.onSpotifyIframeApiReady = (api) => {
      if (cancelled) return;
      const target = document.createElement("div");
      host.replaceChildren(target);
      api.createController(target, { uri: `spotify:track:${trackId}`, width: "100%", height: 352 }, (c) => {
        controller.current = c;
        c.addListener("playback_update", (e) => setPlaying(!e.data.isPaused));
        setStatus("ready");
      });
    };

    const load = () => {
      if (document.querySelector("script[data-spotify-iframe-api]")) return;
      const script = document.createElement("script");
      script.src = "https://open.spotify.com/embed/iframe-api/v1";
      script.async = true;
      script.dataset.spotifyIframeApi = "";
      script.onerror = () => setStatus("failed");
      document.body.appendChild(script);
    };

    // Safari has no requestIdleCallback, so fall back to a short timeout.
    const onIdle = window.requestIdleCallback as typeof window.requestIdleCallback | undefined;
    const idle = onIdle ? onIdle(load, { timeout: 3000 }) : window.setTimeout(load, 1500);

    return () => {
      cancelled = true;
      window.clearTimeout(timeout);
      if (onIdle) window.cancelIdleCallback(idle);
      else window.clearTimeout(idle);
    };
  }, [host, trackId]);

  const toggle = useCallback(() => {
    if (controller.current) controller.current.togglePlay();
    else document.getElementById("music")?.scrollIntoView({ behavior: "smooth" });
  }, []);

  return <Ctx.Provider value={{ status, playing, toggle, attach: setHost }}>{children}</Ctx.Provider>;
}
