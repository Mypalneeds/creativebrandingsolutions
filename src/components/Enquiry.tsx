"use client";
import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import Image from "next/image";
import clsx from "clsx";
import { AnimatePresence, motion } from "motion/react";
import { WORK_BY_SLUG, workSrc } from "@/data/work";
import { waLink } from "@/lib/site";
import { Icon, WhatsAppIcon } from "./Icon";
import { btn } from "./ui";

type Ctx = { slugs: string[]; has: (s: string) => boolean; toggle: (s: string) => void; remove: (s: string) => void; clear: () => void; open: boolean; setOpen: (o: boolean) => void };
const EnquiryCtx = createContext<Ctx | null>(null);
const KEY = "cbs-enquiry-list";

export function useEnquiry() {
  const c = useContext(EnquiryCtx);
  if (!c) throw new Error("useEnquiry must be used inside EnquiryProvider");
  return c;
}

export function EnquiryProvider({ children }: { children: ReactNode }) {
  const [slugs, setSlugs] = useState<string[]>([]);
  const [open, setOpen] = useState(false);
  const [ready, setReady] = useState(false);

  // Restore the list (per browser only; storage can be unavailable, so everything is guarded).
  /* eslint-disable react-hooks/set-state-in-effect -- one-time hydration from localStorage; reading it during render would break static HTML hydration */
  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) setSlugs((JSON.parse(raw) as string[]).filter((s) => s in WORK_BY_SLUG));
    } catch {}
    setReady(true);
  }, []);
  /* eslint-enable react-hooks/set-state-in-effect */
  useEffect(() => {
    if (!ready) return;
    try {
      localStorage.setItem(KEY, JSON.stringify(slugs));
    } catch {}
  }, [slugs, ready]);

  const toggle = useCallback((s: string) => setSlugs((p) => (p.includes(s) ? p.filter((x) => x !== s) : [...p, s])), []);
  const remove = useCallback((s: string) => setSlugs((p) => p.filter((x) => x !== s)), []);
  const clear = useCallback(() => setSlugs([]), []);
  const value = useMemo(() => ({ slugs, has: (s: string) => slugs.includes(s), toggle, remove, clear, open, setOpen }), [slugs, toggle, remove, clear, open]);

  return (
    <EnquiryCtx.Provider value={value}>
      {children}
      <EnquiryDrawer />
    </EnquiryCtx.Provider>
  );
}

function EnquiryDrawer() {
  const { slugs, remove, clear, open, setOpen } = useEnquiry();
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, setOpen]);

  const message = `Hi CBS, I'd like a quote for these items from your website:\n${slugs.map((s) => `- ${WORK_BY_SLUG[s]?.title}`).join("\n")}\n\nMy logo and quantities:`;

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div key="bg" className="fixed inset-0 z-[70] bg-navy-deep/55 backdrop-blur-[2px]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(false)} />
          <motion.aside
            key="panel" role="dialog" aria-modal="true" aria-label="Your enquiry list"
            className="fixed inset-y-0 right-0 z-[71] flex w-full max-w-md flex-col bg-white shadow-2xl"
            initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }} transition={{ type: "spring", damping: 32, stiffness: 320 }}
          >
            <div className="flex items-center justify-between border-b border-line px-6 py-5">
              <div>
                <h2 className="text-lg font-extrabold">Your enquiry list</h2>
                <p className="text-sm text-ink-soft">{slugs.length} {slugs.length === 1 ? "item" : "items"} selected</p>
              </div>
              <button onClick={() => setOpen(false)} aria-label="Close" className="grid size-10 place-items-center rounded-full hover:bg-mist"><Icon name="close" className="size-5" /></button>
            </div>
            <ul className="flex-1 space-y-3 overflow-y-auto px-6 py-5">
              {slugs.length === 0 && <li className="rounded-2xl bg-mist p-6 text-center text-ink-soft">Nothing here yet. Tap Enquire on any item in Our Work and it will appear here.</li>}
              {slugs.map((s) => {
                const w = WORK_BY_SLUG[s];
                if (!w) return null;
                return (
                  <li key={s} className="flex items-center gap-4 rounded-2xl border border-line p-2.5">
                    <div className="relative size-16 shrink-0 overflow-hidden rounded-xl bg-mist"><Image src={workSrc(s)} alt="" fill sizes="64px" className="object-cover" /></div>
                    <span className="flex-1 text-[15px] font-semibold leading-snug">{w.title}</span>
                    <button onClick={() => remove(s)} aria-label={`Remove ${w.title}`} className="grid size-9 place-items-center rounded-full text-ink-soft hover:bg-mist hover:text-flame"><Icon name="close" className="size-4" /></button>
                  </li>
                );
              })}
            </ul>
            <div className="space-y-3 border-t border-line p-6">
              <a href={waLink(message)} target="_blank" rel="noopener" className={clsx(btn("primary"), "w-full !bg-[#1faa55] !shadow-none hover:!bg-[#178f47]", slugs.length === 0 && "pointer-events-none opacity-40")}>
                <WhatsAppIcon className="size-5" /> Send list on WhatsApp
              </a>
              <button onClick={clear} disabled={slugs.length === 0} className="w-full py-2 text-sm font-semibold text-ink-soft hover:text-flame disabled:opacity-40">Clear list</button>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
