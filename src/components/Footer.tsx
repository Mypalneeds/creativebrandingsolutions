import Link from "next/link";
import Image from "next/image";
import { SITE } from "@/lib/site";
import { Icon } from "./Icon";

const COLS = [
  { title: "Company", links: [["/about/", "About Us"], ["/work/", "Our Work"], ["/blog/", "Blog"], ["/contact/", "Contact"]] },
  { title: "Capabilities", links: [["/services/#print", "Commercial Printing"], ["/services/#packaging", "Packaging & Labels"], ["/services/#gifts", "Promotional Gifts"], ["/services/#office", "Office Branding"]] },
];

export function Footer() {
  return (
    <footer className="relative mt-24 bg-navy-deep text-white">
      <div className="h-1 w-full bg-gradient-to-r from-flame via-amber to-navy-mid" aria-hidden />
      <div className="container-x grid gap-12 py-16 md:grid-cols-[1.4fr_1fr_1fr_1.3fr]">
        <div>
          <div className="inline-block rounded-2xl bg-white p-3"><Image src="/images/brand/logo-nav.png" alt={SITE.name} width={700} height={336} className="h-12 w-auto" /></div>
          <p className="mt-5 max-w-xs text-[15px] leading-relaxed text-white/70">Branded merchandise, packaging and print, made in our own factory or to your design. One partner instead of four vendors.</p>
        </div>
        {COLS.map((c) => (
          <div key={c.title}>
            <h3 className="text-xs font-bold uppercase tracking-[.16em] text-amber">{c.title}</h3>
            <ul className="mt-5 space-y-3">
              {c.links.map(([href, label]) => <li key={href}><Link href={href} className="text-[15px] text-white/75 transition hover:text-white">{label}</Link></li>)}
            </ul>
          </div>
        ))}
        <div>
          <h3 className="text-xs font-bold uppercase tracking-[.16em] text-amber">Get In Touch</h3>
          <ul className="mt-5 space-y-4 text-[15px] text-white/75">
            <li className="flex gap-3"><Icon name="pin" className="mt-0.5 size-4 shrink-0 text-amber" /> {SITE.city}</li>
            <li><a className="flex gap-3 hover:text-white" href={`tel:${SITE.phoneTel}`}><Icon name="phone" className="mt-0.5 size-4 shrink-0 text-amber" /> {SITE.phoneDisplay}</a></li>
            <li><a className="flex gap-3 break-words text-[14px] hover:text-white" href={`mailto:${SITE.email}`}><Icon name="mail" className="mt-0.5 size-4 shrink-0 text-amber" /> {SITE.email}</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-x flex flex-col items-start justify-between gap-3 py-6 text-sm text-white/60 sm:flex-row sm:items-center">
          <p className="flex flex-wrap items-center gap-3">© {new Date().getFullYear()} {SITE.name}. <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-white">Part of the ECS Group</span></p>
          <p className="flex gap-4"><Link href="/privacy/" className="hover:text-white">Privacy Policy</Link><Link href="/terms/" className="hover:text-white">Terms of Service</Link></p>
        </div>
      </div>
    </footer>
  );
}
