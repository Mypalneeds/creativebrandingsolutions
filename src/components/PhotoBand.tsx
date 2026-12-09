import Image from "next/image";
import clsx from "clsx";
import { WORK_BY_SLUG, workSrc } from "@/data/work";

/** Two slow rows of product photos drifting in opposite directions. Pure CSS, no JS. */
export function PhotoBand({ rows, className }: { rows: [string[], string[]]; className?: string }) {
  return (
    <section className={clsx("overflow-hidden py-10 sm:py-14", className)} aria-label="Photos of recent work">
      {rows.map((slugs, r) => {
        const items = [...slugs, ...slugs];
        return (
          <div key={r} className={clsx("flex w-max gap-4", r === 0 ? "animate-marquee" : "animate-marquee [animation-direction:reverse]", r === 1 && "mt-4")}>
            {items.map((s, i) => (
              <div key={i} className="relative h-40 w-56 shrink-0 overflow-hidden rounded-2xl bg-mist sm:h-52 sm:w-72" aria-hidden={i >= slugs.length}>
                <Image src={workSrc(s)} alt={i < slugs.length ? WORK_BY_SLUG[s].title : ""} fill sizes="288px" className="object-cover" />
              </div>
            ))}
          </div>
        );
      })}
    </section>
  );
}
