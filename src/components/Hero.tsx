import Link from "next/link";
import { waLink } from "@/lib/site";
import { Icon, WhatsAppIcon } from "./Icon";
import { ProductDeck } from "./ProductDeck";
import { btn } from "./ui";

const DECK = ["scatter-cushion", "cooler-bag-orange", "branded-umbrella", "notebook-gift-set", "branded-apron"];
const ROLL = ["product launches", "dealer activations", "end-of-year gifting", "AGMs & conferences", "staff welcome kits", "festive sampling"];
const HEADLINE = ["Branded", "Merchandise,", "Made In Our", "Own Factory"];

function Rays() {
  const n = 18;
  return (
    <svg viewBox="-500 -500 1000 1000" className="absolute inset-0 size-full animate-spin-rays" aria-hidden>
      <defs>
        <radialGradient id="ray" r="1">
          <stop offset="0" stopColor="#FD8201" stopOpacity=".55" />
          <stop offset="1" stopColor="#F84520" stopOpacity="0" />
        </radialGradient>
      </defs>
      {Array.from({ length: n }, (_, i) => {
        const a = (i / n) * Math.PI * 2, w = 0.09;
        const pt = (t: number) => `${Math.cos(t) * 520},${Math.sin(t) * 520}`;
        return <path key={i} d={`M0,0 L${pt(a - w)} L${pt(a + w)} Z`} fill="url(#ray)" />;
      })}
    </svg>
  );
}

function Badge() {
  return (
    <div className="absolute bottom-[13%] left-0 z-20 size-28 sm:-left-3 sm:size-36" aria-hidden>
      <svg viewBox="0 0 120 120" className="size-full animate-spin-slow">
        <defs><path id="circ" d="M60,60 m-44,0 a44,44 0 1,1 88,0 a44,44 0 1,1 -88,0" /></defs>
        <circle cx="60" cy="60" r="58" fill="#FD8201" />
        <circle cx="60" cy="60" r="31" fill="#001A30" />
        <text fontSize="10.4" fontWeight="800" letterSpacing="2.1" fill="#001A30"><textPath href="#circ">MADE IN-HOUSE • MADE IN LAGOS • MADE TO ORDER •</textPath></text>
      </svg>
      <span className="absolute inset-0 grid place-items-center text-white"><Icon name="factory" className="size-7" /></span>
    </div>
  );
}

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden rounded-b-[2.5rem] bg-navy-deep text-white sm:rounded-b-[3.5rem]">
      {/* backdrop: grid, glow */}
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(rgba(255,255,255,.045)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.045)_1px,transparent_1px)] bg-[size:56px_56px] [mask-image:radial-gradient(ellipse_80%_70%_at_70%_40%,#000,transparent)]" aria-hidden />
      <div className="absolute -left-40 top-1/3 -z-10 size-[34rem] rounded-full bg-navy-mid/50 blur-[120px]" aria-hidden />

      <div className="container-x grid items-center gap-14 pb-10 pt-12 lg:grid-cols-[1.05fr_.95fr] lg:gap-8 lg:pb-12 lg:pt-16">
        <div>
          <p className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-[.14em] text-white backdrop-blur">
            <span className="relative flex size-2"><span className="absolute inline-flex size-full animate-ping rounded-full bg-flame opacity-75" /><span className="relative inline-flex size-2 rounded-full bg-flame" /></span>
            Part of the ECS Group · Lagos
          </p>

          <h1 className="mt-7 text-[2.7rem] font-extrabold leading-[.98] tracking-tight sm:text-6xl xl:text-[5.2rem]" aria-label={HEADLINE.join(" ")}>
            {HEADLINE.map((line, li) => (
              <span key={line} className="block overflow-hidden pb-[.12em]" aria-hidden>
                <span className="block animate-word" style={{ animationDelay: `${li * 110}ms` }}>
                  {li === 3 ? <><span className="text-white">Own </span><span className="relative inline-block text-amber">Factory<svg viewBox="0 0 300 14" preserveAspectRatio="none" className="absolute -bottom-1 left-0 h-3 w-full text-flame" aria-hidden><path d="M2 9 C 60 2, 140 2, 298 8" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" pathLength="1" strokeDasharray="1" className="[animation:draw_1s_.9s_ease-out_both]" /></svg></span></> : line}
                </span>
              </span>
            ))}
          </h1>

          <p className="mt-7 max-w-xl text-lg leading-relaxed text-white/75">
            We manufacture paper packaging and promo products in-house, and have custom items made at the factory to your design, not picked from a catalogue. One partner instead of four vendors.
          </p>

          <div className="mt-9 flex flex-wrap gap-3">
            <a href={waLink()} target="_blank" rel="noopener" className={btn("primary")}><WhatsAppIcon className="size-5" /> Send Your Logo On WhatsApp</a>
            <Link href="/work/" className={btn("ghost-light")}>See Our Work <Icon name="arrow" className="size-4" /></Link>
          </div>
          <p className="mt-4 text-sm font-semibold text-white/60">Send us your logo and we’ll come back with a mock-up.</p>

          <p className="mt-10 flex items-baseline gap-3 text-xl font-bold sm:text-2xl">
            <span className="text-white/60">Made for</span>
            <span className="h-[1lh] overflow-hidden leading-tight text-white" aria-hidden>
              <span className="block animate-roll leading-tight">
                {[...ROLL, ROLL[0]].map((r, i) => <span key={i} className="block h-[1lh] whitespace-nowrap">{r}</span>)}
              </span>
            </span>
            <span className="sr-only">{ROLL.join(", ")}</span>
          </p>
        </div>

        <div className="relative">
          <div className="pointer-events-none absolute left-[18%] top-[2%] aspect-square w-[88%]" aria-hidden>
            <div className="absolute inset-[8%] rounded-full bg-gradient-to-br from-flame to-amber opacity-95" />
            <Rays />
          </div>
          <ProductDeck slugs={DECK} className="relative z-10" />
          <Badge />
          <div className="absolute right-0 top-4 z-20 hidden animate-float items-center gap-2 rounded-full bg-white px-4 py-2.5 text-sm font-bold text-navy shadow-lift sm:flex" aria-hidden>
            <Icon name="truck" className="size-4 text-flame" /> Nationwide delivery
          </div>
        </div>
      </div>

      <GiantMarquee />
    </section>
  );
}

const WORDS = ["Make", "Print", "Pack", "Brand", "Deliver"];
function GiantMarquee() {
  const row = [...WORDS, ...WORDS, ...WORDS, ...WORDS];
  return (
    <div className="overflow-hidden border-t border-white/10 py-6" aria-hidden>
      <div className="flex w-max animate-marquee items-center gap-8">
        {row.map((w, i) => (
          <span key={i} className="flex items-center gap-8 whitespace-nowrap text-[4.5rem] font-black uppercase leading-none tracking-tight sm:text-[6.5rem]">
            <span className={i % 2 ? "text-white/90" : "text-transparent [-webkit-text-stroke:1.5px_rgba(255,255,255,.4)]"}>{w}</span>
            <span className="size-4 rotate-45 bg-flame" />
          </span>
        ))}
      </div>
    </div>
  );
}
