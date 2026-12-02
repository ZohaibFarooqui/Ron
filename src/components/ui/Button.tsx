import type { AnchorHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "ghost";

const base =
  "group relative inline-flex items-center justify-center gap-2.5 rounded-full px-6 py-3.5 text-[0.8125rem] font-semibold tracking-[0.08em] transition-all duration-500 ease-moon focus-visible:outline-offset-4";

const variants: Record<Variant, string> = {
  primary:
    "bg-ice text-midnight shadow-[0_0_0_1px_rgb(220_238_255/0.7),0_10px_40px_-10px_rgb(185_221_245/0.8)] hover:bg-frost hover:shadow-[0_0_0_1px_rgb(255_255_255/0.9),0_14px_60px_-8px_rgb(185_221_245/1)]",
  ghost:
    "text-snow ring-1 ring-inset ring-silver/25 backdrop-blur-sm hover:bg-snow/[0.06] hover:ring-ice/60 hover:shadow-[0_0_40px_-10px_rgb(185_221_245/0.6)]",
};

type Props = AnchorHTMLAttributes<HTMLAnchorElement> & {
  variant?: Variant;
  /** Opens in a new tab with safe rel attributes. */
  external?: boolean;
  children: ReactNode;
};

export function ButtonLink({ variant = "primary", external, className, children, ...props }: Props) {
  return (
    <a
      className={cn(base, variants[variant], className)}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      {...props}
    >
      {children}
      {external && <span className="sr-only"> (opens in a new tab)</span>}
    </a>
  );
}
