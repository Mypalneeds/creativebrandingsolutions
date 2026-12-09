"use client";
import Image from "next/image";
import { useCallback, useEffect, useMemo, useState } from "react";
import clsx from "clsx";
import { WORK, workSrc, type Occasion } from "@/data/work";
import { OCCASIONS, OCCASION_LABEL } from "@/lib/content";
import { useEnquiry } from "./Enquiry";
import { Icon } from "./Icon";
import { btn } from "./ui";

type Tab = "all" | Occasion;

export function WorkGallery() {
  const [tab, setTab] = useState<Tab>("all");
  const [lb, setLb] = useState<number | null>(null);
  const { has, toggle } = useEnquiry();

  // Deep links such as /work/#launch
  useEffect(() => {
    const read = () => {
      const h = window.location.hash.replace("#", "") as Tab;
      if (OCCASIONS.some((o) => o.key === h)) setTab(h);
      else if (!h) setTab("all");
    };
    read();
    window.addEventListener("hashchange", read);
    return () => window.removeEventListener("hashchange", read);
  }, []);

  const items = useMemo(() => (tab === "all" ? WORK : WORK.filter((w) => w.occasions.includes(tab))), [tab]);
  const pick = (t: Tab) => {
    setTab(t);
    history.replaceState(null, "", t === "all" ? window.location.pathname : `#${t}`);
  };

  const step = useCallback((d: number) => setLb((p) => (p === null ? p : (p + d + items.length) % items.length)), [items.length]);
  useEffect(() => {
    if (lb === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLb(null);
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => { window.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [lb, step]);

  const cur = lb !== null ? items[lb] : null;
  const counts = (k: Tab) => (k === "all" ? WORK.length : WORK.filter((w) => w.occasions.includes(k)).length);

  return (
    <>
      <div className="sticky top-[76px] z-30 mt-8 border-y border-line bg-white/90 backdrop-blur-xl">
        <div className="container-x">
          <div className="no-scrollbar flex gap-2 overflow-x-auto py-3" role="tablist" aria-label="Filter by occasion">
            {([["all", "All Work"], ...OCCASIONS.map((o) => [o.key, o.label])] as [Tab, string][]).map(([k, label]) => (
              <button key={k} role="tab" aria-selected={tab === k} onClick={() => pick(k)}
                className={clsx("flex shrink-0 items-center gap-2 rounded-full px-4 py-2 text-sm font-bold transition", tab === k ? "bg-navy text-white" : "bg-mist text-ink hover:bg-line")}>
                {label} <span className={clsx("rounded-full px-1.5 text-xs", tab === k ? "bg-white/20" : "bg-white")}>{counts(k)}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="container-x pt-10">
        <p className="mb-6 text-sm font-semibold text-ink-soft" aria-live="polite">{items.length} {items.length === 1 ? "item" : "items"}{tab !== "all" && <> for {OCCASION_LABEL[tab]}</>}</p>
        <div className="columns-2 gap-4 sm:gap-5 md:columns-3 xl:columns-4">
          {items.map((w, n) => (
            <figure key={w.slug} className="group mb-4 break-inside-avoid overflow-hidden rounded-2xl border border-line bg-white shadow-card transition hover:-translate-y-1 hover:shadow-lift sm:mb-5">
              <button className="relative block w-full bg-mist" onClick={() => setLb(n)} aria-label={`View ${w.title}`}>
                <Image src={workSrc(w.slug)} alt={w.title} width={w.w} height={w.h} loading={n < 8 ? "eager" : "lazy"} sizes="(min-width:1280px) 25vw, (min-width:768px) 33vw, 50vw" className="h-auto w-full" />
                <span className="absolute left-3 top-3 rounded-full bg-white/95 px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-navy shadow-sm">{OCCASION_LABEL[w.occasions[0]]}</span>
              </button>
              <figcaption className="flex items-center justify-between gap-2 p-3.5">
                <span className="text-sm font-bold leading-snug">{w.title}</span>
                <button onClick={() => toggle(w.slug)} aria-pressed={has(w.slug)}
                  className={clsx("flex shrink-0 items-center gap-1 rounded-full px-3 py-1.5 text-xs font-bold transition", has(w.slug) ? "bg-navy text-white" : "bg-flame/10 text-flame hover:bg-flame hover:text-white")}>
                  <Icon name={has(w.slug) ? "check" : "plus"} className="size-3.5" /> {has(w.slug) ? "Added" : "Enquire"}
                </button>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>

      {cur && (
        <div className="fixed inset-0 z-[80] flex flex-col bg-navy-deep/95 p-4 text-white backdrop-blur-sm sm:p-8" role="dialog" aria-modal="true" aria-label={cur.title} onClick={() => setLb(null)}>
          <div className="flex items-center justify-between" onClick={(e) => e.stopPropagation()}>
            <p className="text-sm font-semibold text-white/70">{lb! + 1} / {items.length}</p>
            <button onClick={() => setLb(null)} aria-label="Close" className="grid size-11 place-items-center rounded-full bg-white/10 hover:bg-white/20"><Icon name="close" className="size-5" /></button>
          </div>
          <div className="relative my-4 min-h-0 flex-1" onClick={(e) => e.stopPropagation()}>
            <Image src={workSrc(cur.slug)} alt={cur.title} fill sizes="100vw" className="object-contain" />
            <button onClick={() => step(-1)} aria-label="Previous" className="absolute left-0 top-1/2 grid size-12 -translate-y-1/2 place-items-center rounded-full bg-white/15 backdrop-blur hover:bg-white/30"><Icon name="left" className="size-6" /></button>
            <button onClick={() => step(1)} aria-label="Next" className="absolute right-0 top-1/2 grid size-12 -translate-y-1/2 place-items-center rounded-full bg-white/15 backdrop-blur hover:bg-white/30"><Icon name="right" className="size-6" /></button>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-3" onClick={(e) => e.stopPropagation()}>
            <div>
              <h3 className="text-xl font-extrabold">{cur.title}</h3>
              <p className="text-sm text-white/70">{cur.occasions.map((o) => OCCASION_LABEL[o]).join(" · ")}</p>
            </div>
            <button onClick={() => toggle(cur.slug)} className={btn(has(cur.slug) ? "light" : "primary", "sm")}>
              <Icon name={has(cur.slug) ? "check" : "plus"} className="size-4" /> {has(cur.slug) ? "Added to enquiry list" : "Add to enquiry list"}
            </button>
          </div>
        </div>
      )}
    </>
  );
}
