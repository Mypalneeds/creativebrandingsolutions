import Link from "next/link";
import Image from "next/image";
import { PILLARS, OCCASIONS, STEPS, HOME_FAQ } from "@/lib/content";
import { waLink } from "@/lib/site";
import { faqLd } from "@/lib/seo";
import { workSrc } from "@/data/work";
import { Hero } from "@/components/Hero";
import { Reveal } from "@/components/Reveal";
import { Icon, WhatsAppIcon } from "@/components/Icon";
import { Photo } from "@/components/Photo";
import { Faq } from "@/components/Faq";
import { CtaBand } from "@/components/CtaBand";
import { JsonLd } from "@/components/JsonLd";
import { Section, SectionHead, btn } from "@/components/ui";


const FEATURED: { slug: string; cls: string }[] = [
  { slug: "scatter-cushion", cls: "row-span-2" },
  { slug: "leather-planner", cls: "" },
  { slug: "branded-caps", cls: "" },
  { slug: "branded-umbrella", cls: "row-span-2" },
  { slug: "pen-set", cls: "" },
  { slug: "cooler-bag-teal", cls: "" },
];

export default function Home() {
  return (
    <>
      <JsonLd data={faqLd(HOME_FAQ)} />

      <Hero />

      {/* PILLARS */}
      <Section>
        <div className="grid gap-5 md:grid-cols-3">
          {PILLARS.map((p, n) => (
            <Reveal key={p.title} delay={n * 0.08}>
              <div className="h-full rounded-3xl bg-mist p-8 transition hover:-translate-y-1 hover:shadow-card">
                <span className="grid size-14 place-items-center rounded-2xl bg-flame text-white shadow-[0_12px_24px_-10px_rgba(248,69,32,.7)]"><Icon name={p.icon} className="size-7" /></span>
                <h3 className="mt-6 text-xl font-extrabold">{p.title}</h3>
                <p className="mt-3 leading-relaxed text-ink-soft">{p.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* OCCASIONS */}
      <section className="pb-20 sm:pb-24">
        <div className="container-x">
          <SectionHead eyebrow="Start From The Occasion" title="What Are You Planning?" text="Tell us the occasion and we'll put together the right mix of products, made in-house or to your design at the factory." />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {OCCASIONS.map((o, n) => (
              <Reveal key={o.key} delay={(n % 3) * 0.07}>
                <Link href={`/work/#${o.key}`} className="group relative block h-[380px] overflow-hidden rounded-3xl bg-mist">
                  <Image src={workSrc(o.image)} alt={`${o.label} examples`} fill sizes="(min-width:1024px) 33vw, 50vw" className="object-cover transition duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-deep via-navy-deep/40 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                    <h3 className="text-2xl font-extrabold">{o.label}</h3>
                    <p className="mt-2 text-[15px] leading-snug text-white/80">{o.blurb}</p>
                    <span className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-amber">See examples <Icon name="arrow" className="size-4 transition group-hover:translate-x-1" /></span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* WHATSAPP BAND */}
      <section className="pb-20 sm:pb-24">
        <div className="container-x">
          <Reveal>
            <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-r from-flame to-amber px-7 py-12 text-white sm:px-14">
              <div className="pointer-events-none absolute -right-16 -top-16 size-64 rounded-full bg-white/15" aria-hidden />
              <div className="relative flex flex-col items-start justify-between gap-7 md:flex-row md:items-center">
                <div className="max-w-2xl">
                  <h2 className="text-3xl font-extrabold sm:text-4xl">Send us your logo on WhatsApp</h2>
                  <p className="mt-3 text-lg text-white/90">Tell us what you need and attach your logo. We’ll come back with a mock-up so you can see it before you commit to anything.</p>
                </div>
                <a href={waLink()} target="_blank" rel="noopener" className={btn("navy")}><WhatsAppIcon className="size-5" /> Start On WhatsApp</a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* WORK */}
      <Section tone="mist">
        <SectionHead center eyebrow="From Our Studio" title="Real Items, Photographed Up Close" text="A few of the things we've produced and delivered." />
        <div className="grid auto-rows-[200px] grid-cols-2 gap-4 sm:auto-rows-[240px] md:grid-cols-4">
          {FEATURED.map((f) => (
            <Reveal key={f.slug} className={f.cls}>
              <Photo slug={f.slug} caption className="h-full" sizes="(min-width:768px) 25vw, 50vw" />
            </Reveal>
          ))}
        </div>
        <div className="mt-10 flex justify-center"><Link href="/work/" className={btn("primary")}>View Full Portfolio <Icon name="arrow" className="size-4" /></Link></div>
      </Section>

      {/* PROCESS */}
      <Section>
        <SectionHead center eyebrow="How We Work" title="From Brief To Delivered, In Four Steps" text="A straightforward process that keeps you informed from the first message to the final delivery." />
        <ol className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((s, n) => (
            <Reveal key={s.title} delay={n * 0.07}>
              <li className="relative h-full rounded-3xl border border-line bg-white p-7 shadow-card">
                <span className="grid size-11 place-items-center rounded-full bg-navy text-lg font-extrabold text-white">{n + 1}</span>
                <h3 className="mt-5 text-xl font-extrabold">{s.title}</h3>
                <p className="mt-2 leading-relaxed text-ink-soft">{s.text}</p>
              </li>
            </Reveal>
          ))}
        </ol>
      </Section>

      {/* ENTERPRISE */}
      <section className="pb-20 sm:pb-24">
        <div className="container-x">
          <div className="grid gap-10 rounded-[2rem] bg-navy-deep p-8 text-white sm:p-14 lg:grid-cols-2 lg:gap-16">
            <div>
              <span className="eyebrow !text-amber"><span className="h-0.5 w-6 rounded bg-current" aria-hidden /> A Different Track</span>
              <h2 className="mt-3 text-3xl font-extrabold leading-tight sm:text-4xl">An Executive Tier For Enterprise Accounts</h2>
              <p className="mt-4 text-lg text-white/75">Banks, oil &amp; gas majors and professional-services firms don’t buy the way an SME does. We run those accounts on a distinct track.</p>
              <ul className="mt-8 space-y-4">
                {([["user", "A dedicated account lead, not a rotating sales contact"], ["bolt", "Priority turnaround for time-sensitive rollouts"], ["swatch", "Bespoke materials and finishes reserved for premium briefs"], ["contract", "Procurement-ready documentation on request"]] as const).map(([i, t]) => (
                  <li key={t} className="flex items-center gap-4 text-white/90"><span className="grid size-10 shrink-0 place-items-center rounded-full bg-flame"><Icon name={i} className="size-5" /></span>{t}</li>
                ))}
              </ul>
            </div>
            <div className="rounded-3xl bg-white p-8 text-ink">
              <span className="eyebrow">Who It’s Built For</span>
              <h3 className="mt-3 text-2xl font-extrabold">Banking, Oil &amp; Gas, and Professional Services</h3>
              <p className="mt-3 leading-relaxed text-ink-soft">If your team is scoping a national activation, a multi-branch rebrand or a recurring corporate gifting programme, this is the conversation to start with.</p>
              <div className="mt-6 flex flex-wrap gap-2">
                {([["bank", "Banking & Finance"], ["oil", "Oil & Gas"], ["scale", "Professional Services"], ["food", "FMCG"]] as const).map(([i, t]) => (
                  <span key={t} className="inline-flex items-center gap-2 rounded-full bg-mist px-4 py-2 text-sm font-bold text-navy"><Icon name={i} className="size-4 text-flame" />{t}</span>
                ))}
              </div>
              <Link href="/contact/" className={`${btn("primary")} mt-8`}>Talk To A Strategist <Icon name="arrow" className="size-4" /></Link>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="pb-4">
        <div className="container-x grid gap-12 lg:grid-cols-[.8fr_1.2fr]">
          <SectionHead eyebrow="Common Questions" title="Before You Ask" text="Answers to what most clients want to know before placing a first order.">
            <Link href="/contact/" className="mt-6 inline-flex items-center gap-2 font-bold text-flame">Still have a question? Talk to us <Icon name="arrow" className="size-4" /></Link>
          </SectionHead>
          <Faq items={HOME_FAQ} />
        </div>
      </section>

      <CtaBand title="Ready To Elevate Your Brand?" text="Tell us what you need and get a free, no-obligation quote." />
    </>
  );
}
