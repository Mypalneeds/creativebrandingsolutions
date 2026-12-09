import type { Metadata } from "next";
import { SITE, abs } from "./site";

export function meta(title: string, description: string, path: string): Metadata {
  return {
    title,
    description,
    alternates: { canonical: abs(path) },
    openGraph: { title: `${title} | ${SITE.name}`, description, url: abs(path), siteName: SITE.name, locale: "en_NG", type: "website", images: [{ url: abs("/images/brand/logo-full.png"), width: 900, height: 560, alt: SITE.name }] },
    twitter: { card: "summary_large_image", title: `${title} | ${SITE.name}`, description, images: [abs("/images/brand/logo-full.png")] },
  };
}

export const faqLd = (items: { q: string; a: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: items.map((i) => ({ "@type": "Question", name: i.q, acceptedAnswer: { "@type": "Answer", text: i.a } })),
});
