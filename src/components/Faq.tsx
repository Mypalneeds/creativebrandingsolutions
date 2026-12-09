"use client";
import { useState } from "react";
import clsx from "clsx";
import { Icon } from "./Icon";

export function Faq({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="space-y-3">
      {items.map((it, n) => {
        const o = open === n;
        return (
          <div key={it.q} className={clsx("rounded-2xl border bg-white transition", o ? "border-navy/20 shadow-card" : "border-line")}>
            <h3>
              <button className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left text-[17px] font-bold" aria-expanded={o} onClick={() => setOpen(o ? null : n)}>
                {it.q}
                <span className={clsx("grid size-8 shrink-0 place-items-center rounded-full transition", o ? "rotate-180 bg-flame text-white" : "bg-mist text-navy")}><Icon name="down" className="size-4" /></span>
              </button>
            </h3>
            <div className={clsx("grid transition-all duration-300", o ? "grid-rows-[1fr]" : "grid-rows-[0fr]")}>
              <div className="overflow-hidden"><p className="px-6 pb-6 leading-relaxed text-ink-soft">{it.a}</p></div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
