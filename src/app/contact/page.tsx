import { CONTACT_FAQ } from "@/lib/content";
import { SITE, waLink } from "@/lib/site";
import { faqLd, meta } from "@/lib/seo";
import { PageHero } from "@/components/PageHero";
import { ContactForm } from "@/components/ContactForm";
import { Faq } from "@/components/Faq";
import { Photo } from "@/components/Photo";
import { JsonLd } from "@/components/JsonLd";
import { Icon, WhatsAppIcon } from "@/components/Icon";
import { Section, SectionHead } from "@/components/ui";

export const metadata = meta("Contact Us", "Get in touch with Creative Branding Solutions for a free quote on printing, packaging, displays or promotional merchandise.", "/contact/");

export default function Contact() {
  const rows = [
    { icon: <Icon name="pin" className="size-5" />, t: "Visit Us", v: SITE.city, href: undefined },
    { icon: <Icon name="phone" className="size-5" />, t: "Call Us", v: SITE.phoneDisplay, href: `tel:${SITE.phoneTel}` },
    { icon: <Icon name="mail" className="size-5" />, t: "Email Us", v: SITE.email, href: `mailto:${SITE.email}` },
    { icon: <WhatsAppIcon className="size-5" />, t: "WhatsApp", v: "Send your logo and get a mock-up", href: waLink() },
  ];
  return (
    <>
      <JsonLd data={faqLd(CONTACT_FAQ)} />
      <PageHero photos={["notebook-gift-set", "branded-apron", "pen-set"]} path="/contact/" crumb="Contact" title="Let's Talk Branding" lead="Tell us about your project and we'll get back to you with a free quote within one business day." />
      <div className="container-x grid grid-cols-[minmax(0,1fr)] gap-8 pt-12 lg:grid-cols-[1.4fr_1fr]">
        <ContactForm />
        <div className="min-w-0 space-y-4">
          {rows.map((r) => {
            const inner = (
              <>
                <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-flame/10 text-flame">{r.icon}</span>
                <span className="min-w-0"><span className="block text-sm font-bold text-ink-soft">{r.t}</span><span className="block break-words text-[17px] font-extrabold text-ink">{r.v}</span></span>
              </>
            );
            const cls = "flex items-center gap-4 rounded-3xl border border-line bg-white p-5 shadow-card transition";
            return r.href ? <a key={r.t} href={r.href} target={r.href.startsWith("http") ? "_blank" : undefined} rel="noopener" className={`${cls} hover:-translate-y-0.5 hover:shadow-lift`}>{inner}</a> : <div key={r.t} className={cls}>{inner}</div>;
          })}
          <div className="grid grid-cols-2 gap-4 pt-2">
            <Photo slug="gift-paper-bag" className="aspect-square rounded-3xl" sizes="(min-width:1024px) 15vw, 45vw" />
            <Photo slug="pen-gift-box" className="aspect-square rounded-3xl" sizes="(min-width:1024px) 15vw, 45vw" />
          </div>
        </div>
      </div>

      <Section>
        <SectionHead center eyebrow="Need Ideas?" title="Recent Items To Point At" text="Not sure what to ask for? Screenshot anything here and send it with your logo." />
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {["cooler-bag-orange", "scatter-cushion", "branded-umbrella", "branded-caps"].map((p) => <Photo key={p} slug={p} caption className="aspect-[4/5]" sizes="(min-width:768px) 25vw, 50vw" />)}
        </div>
      </Section>

      <Section tone="mist">
        <div className="grid gap-12 lg:grid-cols-[.8fr_1.2fr]">
          <SectionHead eyebrow="FAQ" title="Common Questions" text="Quick answers before you get in touch." />
          <Faq items={CONTACT_FAQ} />
        </div>
      </Section>
    </>
  );
}
