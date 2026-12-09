import Link from "next/link";
import { VALUES } from "@/lib/content";
import { meta } from "@/lib/seo";
import { PageHero } from "@/components/PageHero";
import { Photo } from "@/components/Photo";
import { Reveal } from "@/components/Reveal";
import { Icon } from "@/components/Icon";
import { CtaBand } from "@/components/CtaBand";
import { PhotoBand } from "@/components/PhotoBand";
import { Section, SectionHead, btn } from "@/components/ui";

export const metadata = meta("About Us", "Creative Branding Solutions is part of the ECS Group, with in-house manufacturing and the ability to have custom items made at the factory. One partner for POSM, print, packaging, apparel and gifting.", "/about/");

const DIFF = [
  { icon: "factory", title: "Manufactured In-House", text: "Paper-based packaging and promotional products are made in our own facilities, not just sourced and marked up." },
  { icon: "ruler", title: "Made To Your Design", text: "Custom items can be produced at the factory to your own specification, beyond what a catalogue offers." },
  { icon: "network", title: "One Partner, One Brief", text: "Gifting, POSM, packaging and apparel planned together instead of across four separate suppliers." },
  { icon: "bank", title: "An Enterprise Track", text: "Banks, oil & gas and professional-services firms get a dedicated lead and procurement-ready documentation." },
] as const;

export default function About() {
  return (
    <>
      <PageHero photos={["document-bag-hand", "cabin-trolley-bags", "laptop-bag"]} path="/about/" crumb="About" title="Made In-House. Planned As One Campaign." lead="Part of the ECS Group, with in-house manufacturing and the ability to have custom items made at the factory. Not just a print vendor with a bigger catalogue." />

      <Section>
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <span className="eyebrow"><span className="h-0.5 w-6 rounded bg-current" aria-hidden /> Our Story</span>
            <h2 className="mt-3 text-3xl font-extrabold leading-tight sm:text-4xl">Built To Run Campaigns, Not Just Fill Orders</h2>
            <p className="mt-5 text-[17px] leading-relaxed text-ink-soft">Creative Branding Solutions started with a simple frustration: too many great Nigerian businesses were being let down by vendors who could execute one piece of a campaign, a mug, a wrap, a banner, but couldn’t own the whole brief.</p>
            <p className="mt-4 text-[17px] leading-relaxed text-ink-soft">Today we plan POSM, print, packaging, apparel and corporate gifting as one commercial conversation, not four separate RFQs. Paper-based products are manufactured in-house, and custom items can be made at the factory to your own design.</p>
            <div className="mt-8 flex flex-wrap gap-3"><Link href="/contact/" className={btn("primary")}>Work With Us</Link><Link href="/services/" className={btn("outline")}>Our Capabilities</Link></div>
          </Reveal>
          <div className="grid grid-cols-2 gap-4">
            <Photo slug="promo-tee-display" className="row-span-2 aspect-[3/5] rounded-3xl shadow-lift" sizes="(min-width:1024px) 22vw, 45vw" />
            <Photo slug="staff-uniform-display" className="aspect-square rounded-3xl" sizes="(min-width:1024px) 22vw, 45vw" />
            <Photo slug="branded-backpack" className="aspect-square rounded-3xl" sizes="(min-width:1024px) 22vw, 45vw" />
          </div>
        </div>
      </Section>

      <section className="pb-20 sm:pb-24">
        <div className="container-x">
          <div className="rounded-[2rem] bg-navy-deep p-8 sm:p-14">
            <SectionHead light center eyebrow="How We Are Different" title="What You Get Working With CBS" />
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {DIFF.map((d) => (
                <div key={d.title} className="rounded-3xl bg-white/[.06] p-7 ring-1 ring-white/10">
                  <span className="grid size-12 place-items-center rounded-2xl bg-flame text-white"><Icon name={d.icon} className="size-6" /></span>
                  <h3 className="mt-5 text-lg font-extrabold text-white">{d.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-white/70">{d.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Section tone="mist">
        <SectionHead center eyebrow="What Drives Us" title="Our Core Values" text="The principles behind every job that leaves our workshop." />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {VALUES.map((v) => (
            <Reveal key={v.title}>
              <div className="h-full rounded-3xl bg-white p-7 shadow-card">
                <span className="grid size-12 place-items-center rounded-2xl bg-flame/10 text-flame"><Icon name={v.icon} className="size-6" /></span>
                <h3 className="mt-5 text-lg font-extrabold">{v.title}</h3>
                <p className="mt-2 leading-relaxed text-ink-soft">{v.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section>
        <SectionHead center eyebrow="On The Shelf" title="Made For Brands You Know" text="Bags, notebooks, cushions and display pieces from recent jobs." />
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {["cabin-trolley-bags", "leather-planner", "cushion-pair", "cooler-bag-orange", "document-bag-hand", "notebook-gift-set", "market-umbrella", "sachet-hanger"].map((p) => <Photo key={p} slug={p} caption className="aspect-[4/5]" sizes="(min-width:768px) 25vw, 50vw" />)}
        </div>
      </Section>

      <PhotoBand rows={[["staff-uniform-display","promo-tee-display","branded-backpack","laptop-bag","cooler-bag-orange","branded-caps","document-bag-hand","pen-set"], ["scatter-cushion","branded-apron","cabin-trolley-bags","spiral-notebooks","branded-umbrella","gift-paper-bag","drawstring-bag","leather-planner"]]} />
      <CtaBand title="Let's Build Something Remarkable" text="Tell us what you're working on and we'll show you what's possible." />
    </>
  );
}
