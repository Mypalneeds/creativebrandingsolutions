import Link from "next/link";
import clsx from "clsx";
import { SERVICES, SUPPORT } from "@/lib/content";
import { meta } from "@/lib/seo";
import { PageHero } from "@/components/PageHero";
import { Photo } from "@/components/Photo";
import { Reveal } from "@/components/Reveal";
import { Icon } from "@/components/Icon";
import { CtaBand } from "@/components/CtaBand";
import { PhotoBand } from "@/components/PhotoBand";
import { Section, SectionHead, btn } from "@/components/ui";

export const metadata = meta("Services: Campaign Strategy, Print & Gifting", "Creative Branding Solutions runs campaign strategy, commercial print, packaging, displays and corporate gifting as one integrated commercial programme, not separate vendors.", "/services/");

export default function Services() {
  return (
    <>
      <PageHero photos={["gift-paper-bag", "branded-caps", "pen-gift-box"]} path="/services/" crumb="Services" title="One Campaign Strategy, Five Capabilities" lead="Print, packaging, visual graphics, gifting and office branding, planned together so your brand looks like one brand everywhere it shows up, not five vendors stitched together." />

      <div className="container-x mt-8 flex flex-wrap gap-2">
        {SERVICES.map((s) => <a key={s.id} href={`#${s.id}`} className="rounded-full bg-mist px-4 py-2 text-sm font-bold text-navy transition hover:bg-navy hover:text-white">{s.short}</a>)}
      </div>

      <div className="container-x">
        {SERVICES.map((s, n) => (
          <section key={s.id} id={s.id} className="border-b border-line py-16 last:border-0 sm:py-20">
            <div className={clsx("grid items-center gap-10 lg:grid-cols-2 lg:gap-16")}>
              <Reveal className={clsx(n % 2 === 1 && "lg:order-2")}>
                <Photo slug={s.hero} className="aspect-[4/3] rounded-3xl shadow-lift" sizes="(min-width:1024px) 45vw, 100vw" />
              </Reveal>
              <Reveal>
                <span className="grid size-14 place-items-center rounded-2xl bg-navy text-white"><Icon name={s.icon} className="size-7" /></span>
                <h2 className="mt-5 text-3xl font-extrabold sm:text-4xl">{s.title}</h2>
                <p className="mt-4 text-[17px] leading-relaxed text-ink-soft">{s.text}</p>
                <div className="mt-6 flex flex-wrap gap-2">{s.chips.map((c) => <span key={c} className="rounded-full border border-line bg-white px-3.5 py-1.5 text-[13px] font-bold text-navy">{c}</span>)}</div>
                <Link href="/contact/" className={`${btn("outline", "sm")} mt-8`}>{s.cta} <Icon name="arrow" className="size-4" /></Link>
              </Reveal>
            </div>
            <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4">
              {s.strip.map((p) => <Photo key={p} slug={p} caption className="aspect-square" sizes="(min-width:768px) 22vw, 45vw" />)}
            </div>
          </section>
        ))}
      </div>

      <Section tone="mist">
        <SectionHead center eyebrow="Apparel & Uniforms" title="Worn By Your Team, Seen By Your Customers" text="Tees, uniforms, aprons and caps, printed or sewn to your brief." />
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {["promo-tee-display", "staff-uniform-display", "branded-apron", "branded-caps"].map((p) => <Photo key={p} slug={p} caption className="aspect-[4/5]" sizes="(min-width:768px) 25vw, 50vw" />)}
        </div>
      </Section>

      <Section>
        <SectionHead center eyebrow="Beyond Production" title="Additional Support Services" text="Support that helps your branding succeed long after production is done." />
        <div className="grid gap-5 md:grid-cols-3">
          {SUPPORT.map((s) => (
            <Reveal key={s.title}>
              <div className="h-full rounded-3xl border border-line bg-white p-8 shadow-card">
                <span className="grid size-12 place-items-center rounded-2xl bg-flame/10 text-flame"><Icon name={s.icon} className="size-6" /></span>
                <h3 className="mt-5 text-xl font-extrabold">{s.title}</h3>
                <p className="mt-3 leading-relaxed text-ink-soft">{s.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <PhotoBand rows={[["pen-set","gift-paper-bag","branded-caps","notebook-gift-set","cooler-bag-teal","branded-apron","spiral-notebooks","leather-planner"], ["branded-umbrella","scatter-cushion","pen-gift-box","printed-tote-bag","promo-paddles","drawstring-bag","kids-backpack","serving-tray"]]} />
      <CtaBand title="Not Sure Which Service You Need?" text="Tell us about your brand and your budget and we'll recommend the right mix of products." />
    </>
  );
}
