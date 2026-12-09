import clsx from "clsx";
import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

type Variant = "primary" | "navy" | "outline" | "light" | "ghost-light";
export function btn(variant: Variant = "primary", size: "md" | "sm" = "md") {
  return clsx(
    "inline-flex items-center justify-center gap-2 rounded-full font-bold whitespace-nowrap transition duration-200 active:scale-[.98]",
    size === "md" ? "px-6 py-3.5 text-[15px]" : "px-4 py-2.5 text-sm",
    variant === "primary" && "bg-flame text-white shadow-[0_12px_28px_-10px_rgba(248,69,32,.7)] hover:bg-[#e03a17] hover:-translate-y-0.5",
    variant === "navy" && "bg-navy text-white hover:bg-navy-deep hover:-translate-y-0.5",
    variant === "outline" && "border-2 border-navy/15 text-navy hover:border-navy hover:bg-navy hover:text-white",
    variant === "light" && "bg-white text-navy hover:bg-mist hover:-translate-y-0.5",
    variant === "ghost-light" && "border-2 border-white/30 text-white hover:bg-white hover:text-navy",
  );
}

export function SectionHead({ eyebrow, title, text, center = false, light = false, children }: { eyebrow: string; title: string; text?: string; center?: boolean; light?: boolean; children?: ReactNode }) {
  return (
    <Reveal className={clsx("mb-12 max-w-2xl", center && "mx-auto text-center")}>
      <span className={clsx("eyebrow", center && "justify-center", light && "!text-amber")}>
        <span className="h-0.5 w-6 rounded bg-current" aria-hidden />
        {eyebrow}
      </span>
      <h2 className={clsx("mt-3 text-3xl font-extrabold leading-[1.1] sm:text-4xl lg:text-[2.75rem]", light ? "text-white" : "text-ink")}>{title}</h2>
      {text && <p className={clsx("mt-4 text-[17px] leading-relaxed", light ? "text-white/75" : "text-ink-soft")}>{text}</p>}
      {children}
    </Reveal>
  );
}

export function Section({ children, className, id, tone = "white" }: { children: ReactNode; className?: string; id?: string; tone?: "white" | "mist" }) {
  return (
    <section id={id} className={clsx("py-20 sm:py-24", tone === "mist" && "bg-mist", className)}>
      <div className="container-x">{children}</div>
    </section>
  );
}
