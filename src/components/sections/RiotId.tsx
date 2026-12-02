"use client";

import { Check, Copy, Gamepad2 } from "lucide-react";
import { useState } from "react";

/** Riot ID with a one-tap copy button so friends can add her in game. */
export function RiotId({ id }: { id: string }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(id);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard unavailable (e.g. insecure context) — the ID stays visible to copy by hand.
    }
  };

  return (
    <div>
      <h3 className="eyebrow flex items-center gap-2.5">
        <Gamepad2 aria-hidden="true" className="size-4 text-ice" />
        Play with me · Riot ID
      </h3>
      <div className="mt-5 flex items-center justify-between gap-4 border-y hairline py-4">
        <p className="min-w-0 truncate font-display text-xl text-snow select-all sm:text-2xl">{id}</p>
        <button
          type="button"
          onClick={copy}
          className="inline-flex shrink-0 items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold tracking-[0.08em] text-ice ring-1 ring-ice/30 transition-all duration-500 ring-inset hover:bg-ice/10 hover:ring-ice"
        >
          {copied ? <Check aria-hidden="true" className="size-3.5" /> : <Copy aria-hidden="true" className="size-3.5" />}
          {copied ? "Copied" : "Copy"}
        </button>
        <span role="status" className="sr-only">
          {copied ? "Riot ID copied to clipboard" : ""}
        </span>
      </div>
    </div>
  );
}
