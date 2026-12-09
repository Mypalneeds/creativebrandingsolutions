"use client";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import clsx from "clsx";
import { NAV } from "@/lib/content";
import { SITE } from "@/lib/site";
import { Icon } from "./Icon";
import { btn } from "./ui";

export function Header() {
  const path = usePathname().replace(/\/$/, "") || "/";
  const [openAt, setOpenAt] = useState<string | null>(null);
  const open = openAt === path; // closes itself on route change, no effect needed
  const setOpen = (v: boolean) => setOpenAt(v ? path : null);
  const [sub, setSub] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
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
          {NAV.map((n) =>
            n.children ? (
              <div key={n.href} className="group relative">
                <Link href={n.href} className={clsx("flex items-center gap-1 rounded-full px-4 py-2 text-[15px] font-semibold transition hover:bg-mist", isActive(n.href) ? "text-flame" : "text-ink")}>
                  {n.label} <Icon name="down" className="size-4 transition group-hover:rotate-180" />
                </Link>
                <div className="invisible absolute left-0 top-full z-10 w-72 pt-2 opacity-0 transition duration-200 group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                  <ul className="rounded-2xl border border-line bg-white p-2 shadow-lift">
                    {n.children.map((c) => (
                      <li key={c.href}><Link href={c.href} className="block rounded-xl px-4 py-2.5 text-sm font-semibold text-ink hover:bg-mist hover:text-flame">{c.label}</Link></li>
                    ))}
                  </ul>
                </div>
              </div>
            ) : (
              <Link key={n.href} href={n.href} className={clsx("rounded-full px-4 py-2 text-[15px] font-semibold transition hover:bg-mist", isActive(n.href) ? "text-flame" : "text-ink")}>{n.label}</Link>
            ),
          )}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a href={`tel:${SITE.phoneTel}`} className="flex items-center gap-2 text-sm font-bold text-navy hover:text-flame"><Icon name="phone" className="size-4" /> {SITE.phoneDisplay}</a>
          <Link href="/contact/" className={btn("primary", "sm")}>Get a Quote</Link>
        </div>

        <button className="grid size-11 place-items-center rounded-full border border-line lg:hidden" onClick={() => setOpen(true)} aria-label="Open menu" aria-expanded={open}>
          <Icon name="menu" className="size-5" />
        </button>
      </div>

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
