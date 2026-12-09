"use client";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import clsx from "clsx";
import { WORK_BY_SLUG, workSrc } from "@/data/work";
import { OCCASION_LABEL } from "@/lib/content";

const INTERVAL = 3800;
// Each card sits at a "rank" in the fan. Rank 0 is the one in front.
const pose = (r: number) => ({ x: `${r * 17}%`, y: `${r * 2.2}%`, rotate: r * 4.2 - 2.5, scale: 1 - r * 0.055 });

/**
 * Interactive deck of product photos: the front card is thrown to the back on a timer,
 * any card can be pulled to the front, and the whole stack tilts toward the pointer.
 */
export function ProductDeck({ slugs, className }: { slugs: string[]; className?: string }) {
  const reduce = useReducedMotion();
  const [order, setOrder] = useState(slugs);
  const [leaving, setLeaving] = useState<string | null>(null);
  const [paused, setPaused] = useState(false);

  const throwToBack = useCallback(() => {
    setOrder((o) => {
      setLeaving(o[0]);
      return [...o.slice(1), o[0]];
    });
    setTimeout(() => setLeaving(null), 1000);
  }, []);

  useEffect(() => {
    if (reduce || paused) return;
    const t = setInterval(() => { if (!document.hidden) throwToBack(); }, INTERVAL);
    return () => clearInterval(t);
  }, [reduce, paused, throwToBack]);

  // Pointer tilt
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const srx = useSpring(rx, { stiffness: 120, damping: 18 });
  const sry = useSpring(ry, { stiffness: 120, damping: 18 });
  const stage = useRef<HTMLDivElement>(null);
  const onMove = (e: React.PointerEvent) => {
    if (reduce || e.pointerType === "touch" || !stage.current) return;
    const b = stage.current.getBoundingClientRect();
    ry.set(((e.clientX - b.left) / b.width - 0.5) * 12);
    rx.set(-((e.clientY - b.top) / b.height - 0.5) * 10);
  };
  const reset = () => { rx.set(0); ry.set(0); setPaused(false); };

  const bring = (s: string) => setOrder((o) => [s, ...o.filter((x) => x !== s)]);
  const front = WORK_BY_SLUG[order[0]];

  return (
    <div className={clsx("relative", className)} onPointerEnter={() => setPaused(true)} onPointerLeave={reset} onPointerMove={onMove} ref={stage}>
      <motion.div className="relative mx-auto aspect-[1/1.02] w-full max-w-[560px]" style={{ rotateX: srx, rotateY: sry, transformPerspective: 1300 }}
        initial={reduce ? false : { y: 36, scale: 0.94 }} animate={{ y: 0, scale: 1 }} transition={{ type: "spring", stiffness: 70, damping: 16, delay: 0.25 }}>
        {order.map((s, rank) => {
          const w = WORK_BY_SLUG[s];
          const p = pose(rank);
          const isLeaving = leaving === s;
          return (
            <motion.button
              key={s} type="button" onClick={() => rank > 0 && bring(s)} aria-label={rank === 0 ? w.title : `Show ${w.title}`} aria-current={rank === 0}
              className={clsx("absolute left-[3%] top-[6%] aspect-[3/4] w-[58%] origin-bottom-left overflow-hidden rounded-[1.6rem] bg-navy-mid shadow-[0_30px_60px_-20px_rgba(0,0,0,.7)] ring-1 ring-white/25", rank === 0 ? "cursor-default" : "cursor-pointer")}
              style={{ zIndex: 10 - rank }}
              initial={false}
              animate={isLeaving && !reduce ? { x: [`${pose(order.length - 1 - 0).x}`, "-62%", p.x], y: [p.y, "-4%", p.y], rotate: [-2.5, -16, p.rotate], scale: [1, 1, p.scale] } : { x: p.x, y: p.y, rotate: p.rotate, scale: p.scale }}
              transition={isLeaving && !reduce ? { duration: 0.95, times: [0, 0.45, 1], ease: "easeInOut" } : { type: "spring", stiffness: 140, damping: 20 }}
            >
              <Image src={workSrc(s)} alt="" fill sizes="(min-width:1024px) 320px, 55vw" priority={rank < 2} className="object-cover" />
              <span className="absolute inset-0 bg-navy-deep transition-opacity duration-700" style={{ opacity: Math.min(rank * 0.16, 0.6) }} aria-hidden />
            </motion.button>
          );
        })}
      </motion.div>

      <div className="mt-5 flex items-center justify-center gap-5" aria-live="polite">
        <AnimatePresence mode="wait">
          <motion.p key={front.slug} initial={reduce ? false : { y: 10 }} animate={{ y: 0 }} exit={{ y: -10, opacity: 0 }} transition={{ duration: 0.28 }} className="text-center text-sm font-bold text-white">
            {front.title}
            <span className="ml-2 font-semibold text-amber">{OCCASION_LABEL[front.occasions[0]]}</span>
          </motion.p>
        </AnimatePresence>
        <div className="flex gap-1.5" role="group" aria-label="Choose a product">
          {slugs.map((s) => (
            <button key={s} onClick={() => bring(s)} aria-label={`Show ${WORK_BY_SLUG[s].title}`} className={clsx("h-1.5 rounded-full transition-all duration-300", order[0] === s ? "w-6 bg-flame" : "w-1.5 bg-white/40 hover:bg-white/70")} />
          ))}
        </div>
      </div>
    </div>
  );
}
