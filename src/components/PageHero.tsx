import Link from "next/link";
import { abs } from "@/lib/site";
import Image from "next/image";
import { workSrc } from "@/data/work";
import { JsonLd } from "./JsonLd";
import { Rays } from "./Rays";

export function PageHero({ crumb, title, lead, path, photos }: { crumb: string; title: string; lead: string; path: string; photos?: [string, string, string] }) {
  return (
    <header className="container-x pt-4 sm:pt-6">
      <JsonLd data={{ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: abs("/") }, { "@type": "ListItem", position: 2, name: crumb, item: abs(path) }] }} />
      <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-navy-deep via-navy to-navy-mid px-7 py-14 text-white sm:px-14 sm:py-20">
        <div className="pointer-events-none absolute -right-40 -top-40 size-[34rem] opacity-30 md:opacity-80" aria-hidden><Rays id="ph-ray" /></div>
        {photos && (
          <div className="pointer-events-none absolute inset-y-0 right-6 hidden w-[34%] md:block lg:right-14" aria-hidden>
            {photos.map((s, i) => (
              <div key={s} className={["absolute right-[34%] top-[12%] w-[44%] rotate-[-7deg]", "absolute right-[6%] top-[4%] w-[44%] rotate-[5deg]", "absolute right-[20%] bottom-[6%] w-[40%] rotate-[-2deg]"][i]}>
                <div className="animate-float" style={{ animationDelay: `${i * 1.3}s`, animationDuration: `${6 + i}s` }}>
                  <div className="relative aspect-[3/4] overflow-hidden rounded-2xl shadow-[0_24px_50px_-18px_rgba(0,0,0,.7)] ring-1 ring-white/25">
                    <Image src={workSrc(s)} alt="" fill sizes="220px" className="object-cover" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
        <div className="relative z-10 max-w-3xl md:max-w-[58%]">
          <nav aria-label="Breadcrumb" className="text-sm font-semibold text-white/70"><Link href="/" className="hover:text-white">Home</Link> <span className="mx-1.5">/</span> <span className="text-white">{crumb}</span></nav>
          <h1 className="mt-5 text-4xl font-extrabold leading-[1.05] sm:text-6xl">{title}</h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/80">{lead}</p>
        </div>
      </div>
    </header>
  );
}
