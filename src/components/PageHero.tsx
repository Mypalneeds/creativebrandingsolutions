import Link from "next/link";
import { abs } from "@/lib/site";
import { JsonLd } from "./JsonLd";

export function PageHero({ crumb, title, lead, path }: { crumb: string; title: string; lead: string; path: string }) {
  return (
    <header className="container-x pt-4 sm:pt-6">
      <JsonLd data={{ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: abs("/") }, { "@type": "ListItem", position: 2, name: crumb, item: abs(path) }] }} />
      <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-navy-deep via-navy to-navy-mid px-7 py-14 text-white sm:px-14 sm:py-20">
        <div className="pointer-events-none absolute -right-20 -top-28 size-80 rounded-full bg-flame" aria-hidden />
        <div className="pointer-events-none absolute -bottom-24 right-48 size-60 rounded-full bg-amber/90" aria-hidden />
        <div className="relative z-10 max-w-3xl">
          <nav aria-label="Breadcrumb" className="text-sm font-semibold text-white/70"><Link href="/" className="hover:text-white">Home</Link> <span className="mx-1.5">/</span> <span className="text-white">{crumb}</span></nav>
          <h1 className="mt-5 text-4xl font-extrabold leading-[1.05] sm:text-6xl">{title}</h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/80">{lead}</p>
        </div>
      </div>
    </header>
  );
}
