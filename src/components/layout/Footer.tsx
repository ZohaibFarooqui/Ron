import { ArrowUp } from "lucide-react";
import { footer, site, socials } from "@/config/site";
import { BrandIcon } from "@/components/ui/BrandIcons";
import { CrescentMoon } from "@/components/ui/CrescentMoon";

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t hairline bg-midnight pt-24 pb-10">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-64 left-1/2 size-[44rem] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(185_221_245/0.10),transparent)]"
      />
      <div className="relative mx-auto flex max-w-7xl flex-col items-center px-5 text-center sm:px-8">
        <CrescentMoon className="size-16" />
        <p className="mt-8 font-display text-[clamp(1.75rem,8.5vw,6.5rem)] leading-none font-light tracking-[0.08em] whitespace-nowrap text-snow">
          {site.wordmark} <span className="text-ice">☾</span>
        </p>
        <p className="mt-5 font-display text-xl text-silver/80 italic sm:text-2xl">{footer.sendoff}</p>

        <ul className="mt-10 flex max-w-sm flex-wrap items-center justify-center gap-2.5 sm:max-w-none sm:gap-3" aria-label="Social links">
          {socials.map((link) => (
            <li key={link.url}>
              <a
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="grid size-11 place-items-center rounded-full sm:size-12 text-silver ring-1 ring-silver/15 transition-all duration-500 ring-inset hover:-translate-y-0.5 hover:text-snow hover:ring-ice/60 hover:shadow-[0_0_30px_-6px_rgb(185_221_245/0.7)]"
              >
                <BrandIcon platform={link.platform} className="size-4.5" />
                <span className="sr-only">
                  {link.label} (opens in a new tab)
                </span>
              </a>
            </li>
          ))}
        </ul>

        <div className="mt-20 flex w-full flex-col items-center justify-between gap-4 border-t hairline pt-8 pb-16 text-center text-xs leading-relaxed text-silver/50 sm:flex-row sm:pb-0 sm:text-left">
          <p>
            {site.name} · Made with moonlight · Website by{" "}
            <a
              href={footer.credit.url}
              target="_blank"
              rel="noopener"
              className="text-silver/80 underline decoration-silver/30 underline-offset-4 transition-colors hover:text-ice hover:decoration-ice"
            >
              {footer.credit.label}
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </p>
          <a href="#home" className="group inline-flex items-center gap-2 transition-colors hover:text-snow">
            Back to the top
            <ArrowUp aria-hidden="true" className="size-3.5 transition-transform duration-500 group-hover:-translate-y-0.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
