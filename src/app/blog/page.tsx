import { POSTS } from "@/lib/content";
import { meta } from "@/lib/seo";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { Icon } from "@/components/Icon";
import { CtaBand } from "@/components/CtaBand";
import { PhotoBand } from "@/components/PhotoBand";
import { JsonLd } from "@/components/JsonLd";
import { abs } from "@/lib/site";

export const metadata = meta("Blog", "Branding tips and industry insight from Creative Branding Solutions: print production, retail display, vehicle branding and campaign strategy for Nigerian brands.", "/blog/");

export default function Blog() {
  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Blog", name: "Creative Branding Solutions Blog", url: abs("/blog/"), blogPost: POSTS.map((p) => ({ "@type": "BlogPosting", headline: p.title, description: p.text, datePublished: p.iso, author: { "@type": "Organization", name: "Creative Branding Solutions" } })) }} />
      <PageHero photos={["leather-planner", "spiral-notebooks", "printed-hardcover-notebook"]} path="/blog/" crumb="Blog" title="Branding Tips & Campaign Insight" lead="Practical guidance on print production, retail display, vehicle branding and campaign strategy from our team's day-to-day work." />
      <div className="container-x grid gap-6 py-14 md:grid-cols-2 lg:grid-cols-3">
        {POSTS.map((p, n) => (
          <Reveal key={p.title} delay={(n % 3) * 0.06}>
            <article className="flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-white shadow-card transition hover:-translate-y-1 hover:shadow-lift">
              <div className="relative flex h-40 items-end justify-between overflow-hidden bg-gradient-to-br from-navy-deep to-navy-mid p-5 text-white">
                <div className="absolute -right-8 -top-10 size-36 rounded-full bg-flame/90" aria-hidden />
                <span className="relative z-10 rounded-full bg-white/15 px-3 py-1 text-xs font-bold uppercase tracking-wide backdrop-blur">{p.tag}</span>
                <Icon name={p.icon} className="relative z-10 size-8 text-white" />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <p className="text-xs font-bold text-ink-soft"><time dateTime={p.iso}>{p.date}</time> · {p.read}</p>
                <h2 className="mt-3 text-xl font-extrabold leading-snug">{p.title}</h2>
                <p className="mt-3 leading-relaxed text-ink-soft">{p.text}</p>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
      <PhotoBand rows={[["leather-planner","spiral-notebooks","printed-hardcover-notebook","pen-gift-box","notebook-gift-set","gift-paper-bag","pen-set","branded-caps"], ["branded-umbrella","scatter-cushion","cooler-bag-teal","printed-tote-bag","serving-tray","promo-paddles","laptop-bag","branded-apron"]]} />
      <CtaBand title="Have A Project In Mind?" text="Tell us what you need and we'll come back with a quote and a mock-up." />
    </>
  );
}
