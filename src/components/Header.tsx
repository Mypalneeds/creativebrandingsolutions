"use client";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import clsx from "clsx";
import { motion, useScroll, useSpring } from "motion/react";
import { NAV, SERVICES } from "@/lib/content";
import { workSrc } from "@/data/work";
import { SITE, waLink } from "@/lib/site";
import { Icon, WhatsAppIcon } from "./Icon";
import { btn } from "./ui";

export function Header() {
  const path = usePathname().replace(/\/$/, "") || "/";
  const [openAt, setOpenAt] = useState<string | null>(null);
  const open = openAt === path; // closes itself on route change, no effect needed
  const setOpen = (v: boolean) => setOpenAt(v ? path : null);
  const [sub, setSub] = useState(false);
  // The photo menu opens on hover/focus via CSS. After a click it is forced shut until the pointer leaves, so it never lingers over the new page.
  const [menuShut, setMenuShut] = useState(false);
  const shutMenu = () => { setMenuShut(true); (document.activeElement as HTMLElement | null)?.blur(); };
  const [scrolled, setScrolled] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 28, mass: 0.4 });

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => {
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setMenuShut(true);
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, []);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  const isActive = (href: string) => (href === "/" ? path === "/" : path === href.replace(/\/$/, ""));

  return (
    <header className={clsx("sticky top-0 z-50 transition-all duration-300", scrolled ? "bg-white/90 shadow-[0_1px_0_var(--color-line)] backdrop-blur-xl" : "bg-white")}>
      <div className="container-x flex h-[76px] items-center justify-between gap-6">
        <Link href="/" aria-label={`${SITE.name}, home`} className="shrink-0">
          <Image src="/images/brand/logo-nav.png" alt={SITE.name} width={700} height={336} priority className="h-11 w-auto" />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          {NAV.map((n) => {
            const active = isActive(n.href);
            const link = (
              <Link href={n.href} onClick={n.children ? shutMenu : undefined} className={clsx("relative flex h-10 items-center gap-1 rounded-full px-4 text-[15px] font-semibold transition-colors", active ? "text-flame" : "text-ink hover:text-flame")}>
                {active && <motion.span layoutId="nav-pill" className="absolute inset-0 -z-10 rounded-full bg-flame/10" transition={{ type: "spring", stiffness: 380, damping: 32 }} />}
                {n.label}
                {n.children && <Icon name="down" className="size-4 transition group-hover:rotate-180 group-focus-within:rotate-180" />}
              </Link>
            );
            if (!n.children) return <div key={n.href}>{link}</div>;
            return (
              <div key={n.href} className="group flex h-[76px] items-center" data-shut={menuShut || undefined} onMouseLeave={() => setMenuShut(false)}>
                {link}
                {/* Full-width photo menu: hangs from the header, no gap so hover never drops */}
                <div className="invisible absolute inset-x-0 top-full z-10 opacity-0 transition duration-200 group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100 group-data-[shut]:!invisible group-data-[shut]:!opacity-0">
                  <div className="border-t border-line bg-white shadow-[0_30px_60px_-30px_rgba(0,26,48,.35)]">
                    <div className="container-x grid grid-cols-6 gap-4 py-6">
                      {SERVICES.map((sv) => (
                        <Link key={sv.id} href={`/services/#${sv.id}`} onClick={shutMenu} className="group/card relative block aspect-[4/5] overflow-hidden rounded-2xl bg-mist">
                          <Image src={workSrc(sv.hero)} alt="" fill sizes="190px" className="object-cover transition duration-700 group-hover/card:scale-110" />
                          <span className="absolute inset-0 bg-gradient-to-t from-navy-deep via-navy-deep/30 to-transparent" aria-hidden />
                          <span className="absolute inset-x-0 bottom-0 p-4 text-white">
                            <span className="block text-[17px] font-extrabold leading-tight">{sv.short}</span>
                            <span className="mt-1 flex items-center gap-1.5 text-xs font-bold text-amber">Explore <Icon name="arrow" className="size-3.5 transition group-hover/card:translate-x-1" /></span>
                          </span>
                        </Link>
                      ))}
                      <div className="relative flex aspect-[4/5] flex-col justify-between overflow-hidden rounded-2xl bg-navy-deep p-5 text-white">
                        <div className="pointer-events-none absolute -bottom-8 -right-8 size-28 rounded-full bg-amber" aria-hidden />
                        <p className="relative text-lg font-extrabold leading-tight">Have a brief in mind?</p>
                        <div className="relative">
                          <p className="text-[13px] leading-snug text-white/75">Send your logo and get a mock-up.</p>
                          <a href={waLink()} target="_blank" rel="noopener" onClick={shutMenu} className="mt-3 inline-flex items-center gap-2 rounded-full bg-flame px-4 py-2 text-[13px] font-bold"><WhatsAppIcon className="size-4" /> WhatsApp</a>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a href={`tel:${SITE.phoneTel}`} className="flex items-center gap-2 text-sm font-bold text-navy hover:text-flame"><Icon name="phone" className="size-4" /> {SITE.phoneDisplay}</a>
          <Link href="/contact/" className={btn("primary", "sm")}>Get a Quote</Link>
        </div>

        <button className="grid size-11 place-items-center rounded-full border border-line lg:hidden" onClick={() => setOpen(true)} aria-label="Open menu" aria-expanded={open}>
          <Icon name="menu" className="size-5" />
        </button>
      </div>

      <motion.div className="pointer-events-none absolute inset-x-0 bottom-0 h-[3px] origin-left bg-gradient-to-r from-flame to-amber" style={{ scaleX: progress }} aria-hidden />

      {open && (
        <div className="fixed inset-0 z-[60] flex flex-col bg-white lg:hidden" role="dialog" aria-modal="true" aria-label="Menu">
          <div className="container-x flex h-[76px] shrink-0 items-center justify-between">
            <Image src="/images/brand/logo-nav.png" alt={SITE.name} width={700} height={336} className="h-11 w-auto" />
            <button className="grid size-11 place-items-center rounded-full border border-line" onClick={() => setOpen(false)} aria-label="Close menu"><Icon name="close" className="size-5" /></button>
          </div>
          <nav className="container-x flex-1 overflow-y-auto pb-10 pt-4" aria-label="Mobile">
            <ul className="divide-y divide-line">
              {NAV.map((n) => (
                <li key={n.href}>
                  {n.children ? (
                    <>
                      <button className="flex w-full items-center justify-between py-4 text-xl font-extrabold" onClick={() => setSub(!sub)} aria-expanded={sub}>
                        {n.label} <Icon name="down" className={clsx("size-5 transition", sub && "rotate-180")} />
                      </button>
                      {sub && (
                        <ul className="mb-3 space-y-1 rounded-2xl bg-mist p-3">
                          <li><Link href={n.href} className="block rounded-lg px-3 py-2.5 font-semibold text-navy">All services</Link></li>
                          {n.children.map((c) => <li key={c.href}><Link href={c.href} className="block rounded-lg px-3 py-2.5 font-semibold text-ink-soft" onClick={() => setOpen(false)}>{c.label}</Link></li>)}
                        </ul>
                      )}
                    </>
                  ) : (
                    <Link href={n.href} className={clsx("block py-4 text-xl font-extrabold", isActive(n.href) && "text-flame")}>{n.label}</Link>
                  )}
                </li>
              ))}
            </ul>
            <div className="mt-8 grid gap-3">
              <Link href="/contact/" className={btn("primary")}>Get a Quote</Link>
              <a href={`tel:${SITE.phoneTel}`} className={btn("outline")}><Icon name="phone" className="size-4" /> {SITE.phoneDisplay}</a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
