"use client";

import { AnimatePresence, motion } from "motion/react";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { navigation, site, streaming } from "@/config/site";
import { BrandIcon } from "@/components/ui/BrandIcons";
import { cn, pad } from "@/lib/utils";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>(navigation[0].href);

  // Background once the visitor leaves the top of the hero.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Track which section is currently in view.
  useEffect(() => {
    const sections = navigation
      .map(({ href }) => document.querySelector<HTMLElement>(href))
      .filter((el): el is HTMLElement => Boolean(el));
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`);
        }
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  // Mobile menu: lock scroll and close on Escape.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.documentElement.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-700 ease-moon",
        scrolled && !open
          ? "border-b border-silver/10 bg-midnight/75 backdrop-blur-xl"
          : "border-b border-transparent"
      )}
    >
      <nav aria-label="Main" className="mx-auto flex h-[4.5rem] max-w-7xl items-center justify-between px-5 sm:px-8">
        <a href="#home" className="group relative z-10 flex items-baseline gap-2 font-display text-2xl tracking-wide text-snow">
          {site.name}
          <span aria-hidden="true" className="text-ice transition-transform duration-700 ease-moon group-hover:-rotate-12">
            ☾
          </span>
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {navigation.map(({ label, href }) => {
            const isActive = active === href;
            return (
              <li key={href}>
                <a
                  href={href}
                  aria-current={isActive ? "location" : undefined}
                  className={cn(
                    "relative block px-4 py-2 text-[0.8125rem] font-medium tracking-[0.06em] transition-colors duration-300",
                    isActive ? "text-snow" : "text-silver/70 hover:text-snow"
                  )}
                >
                  {label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-indicator"
                      className="absolute inset-x-4 -bottom-0.5 h-px bg-linear-to-r from-transparent via-ice to-transparent"
                      transition={{ type: "spring", stiffness: 380, damping: 34 }}
                    />
                  )}
                </a>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-3">
          <a
            href={streaming.url}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-2 rounded-full px-5 py-2.5 text-[0.8125rem] font-semibold tracking-[0.06em] text-snow ring-1 ring-ice/40 ring-inset transition-all duration-500 ease-moon hover:bg-ice/10 hover:ring-ice hover:shadow-[0_0_36px_-6px_rgb(185_221_245/0.7)] sm:inline-flex"
          >
            <BrandIcon platform="twitch" className="size-3.5 text-ice" />
            Watch on Twitch
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="relative z-10 grid size-11 place-items-center rounded-full text-snow ring-1 ring-silver/20 ring-inset transition-colors hover:ring-ice/60 lg:hidden"
          >
            <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
            {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="starfield fixed inset-0 -z-0 flex flex-col bg-midnight/97 px-6 pt-28 pb-10 backdrop-blur-xl lg:hidden"
          >
            <ul className="flex flex-col gap-1">
              {navigation.map(({ label, href }, i) => (
                <motion.li
                  key={href}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.06 * i + 0.1, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                >
                  <a
                    href={href}
                    onClick={() => setOpen(false)}
                    className="flex items-baseline gap-5 border-b border-silver/10 py-4 font-display text-4xl font-light text-snow"
                  >
                    <span className="font-sans text-xs tracking-[0.2em] text-steel">{pad(i + 1)}</span>
                    {label}
                  </a>
                </motion.li>
              ))}
            </ul>
            <a
              href={streaming.url}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="mt-auto inline-flex items-center justify-center gap-2.5 rounded-full bg-ice py-4 text-sm font-semibold tracking-[0.08em] text-midnight shadow-[0_10px_40px_-10px_rgb(185_221_245/0.8)]"
            >
              <BrandIcon platform="twitch" className="size-4" />
              Watch on Twitch
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
