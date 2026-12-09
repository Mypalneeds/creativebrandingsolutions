import Link from "next/link";
import { waLink } from "@/lib/site";
import { WhatsAppIcon } from "./Icon";
import { btn } from "./ui";

export function CtaBand({ title, text }: { title: string; text: string }) {
  return (
    <section className="pt-8 sm:pt-12">
      <div className="container-x">
        <div className="relative overflow-hidden rounded-[2rem] bg-navy-deep px-7 py-14 text-white sm:px-14 sm:py-16">
          <div className="pointer-events-none absolute -right-24 -top-24 size-72 rounded-full bg-flame/90 blur-sm" aria-hidden />
          <div className="pointer-events-none absolute -bottom-32 right-40 size-72 rounded-full bg-amber/80" aria-hidden />
          <div className="relative z-10 flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-xl">
              <h2 className="text-3xl font-extrabold leading-tight sm:text-4xl">{title}</h2>
              <p className="mt-3 text-lg text-white/80">{text}</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link href="/contact/" className={btn("light")}>Get A Quote</Link>
              <a href={waLink()} target="_blank" rel="noopener" className={btn("primary")}><WhatsAppIcon className="size-5" /> Send Your Logo</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
