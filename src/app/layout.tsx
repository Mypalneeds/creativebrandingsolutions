import type { Metadata, Viewport } from "next";
import "@fontsource-variable/montserrat";
import "./globals.css";
import { SITE, abs } from "@/lib/site";
import { Providers } from "@/components/Providers";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { FloatingActions } from "@/components/FloatingActions";
import { JsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: `${SITE.name} | Branded Merchandise Made In-House, Lagos`, template: `%s | ${SITE.name}` },
  description: "Creative Branding Solutions makes branded merchandise, packaging and print in-house, and has custom items made at the factory to your design. One partner for product launches, dealer activations, gifting and staff kits.",
  alternates: { canonical: abs("/") },
  robots: { index: true, follow: true, "max-image-preview": "large" },
  icons: { icon: [{ url: "/images/brand/favicon-32.png", sizes: "32x32" }, { url: "/images/brand/favicon.png" }], apple: "/images/brand/favicon.png" },
  openGraph: { type: "website", siteName: SITE.name, locale: "en_NG", url: abs("/"), images: [{ url: abs("/images/brand/logo-full.png"), width: 900, height: 560 }] },
  twitter: { card: "summary_large_image" },
};
export const viewport: Viewport = { themeColor: "#001A30", width: "device-width", initialScale: 1 };

const orgLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": abs("/#organization"),
  name: SITE.name,
  alternateName: SITE.short,
  url: abs("/"),
  logo: abs("/images/brand/logo-icon.png"),
  image: abs("/images/brand/logo-icon.png"),
  description: "Branded merchandise, packaging and print made in-house, plus custom items made at the factory to your design, with POSM, gifting and apparel planned as one campaign across Nigeria.",
  email: SITE.email,
  telephone: SITE.phoneTel,
  areaServed: { "@type": "Country", name: "Nigeria" },
  address: { "@type": "PostalAddress", addressLocality: "Lagos", addressCountry: "NG" },
  parentOrganization: { "@type": "Organization", name: "ECS Group" },
  makesOffer: ["Commercial & Marketing Materials Printing", "Packaging & Labels", "Visual Graphics & Displays", "Gift & Promotional Branding", "Office & Workspace Branding"].map((n) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: n } })),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <JsonLd data={orgLd} />
        <a href="#main" className="sr-only z-[100] rounded-full bg-navy px-5 py-3 font-bold text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4">Skip to content</a>
        <Providers>
          <Header />
          <main id="main">{children}</main>
          <Footer />
          <FloatingActions />
        </Providers>
      </body>
    </html>
  );
}
