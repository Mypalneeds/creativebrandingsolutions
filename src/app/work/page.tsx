import { meta } from "@/lib/seo";
import { PageHero } from "@/components/PageHero";
import { WorkGallery } from "@/components/WorkGallery";
import { CtaBand } from "@/components/CtaBand";

export const metadata = meta("Our Work", "Real branded merchandise produced by Creative Branding Solutions, organised by occasion: product launches, dealer activations, end-of-year gifting, AGMs, staff welcome kits and festive sampling.", "/work/");

export default function Work() {
  return (
    <>
      <PageHero photos={["scatter-cushion", "branded-umbrella", "cooler-bag-orange"]} path="/work/" crumb="Our Work" title="Our Work" lead="Real items from our workshop, photographed up close. Browse by occasion, then add anything you like to your enquiry list." />
      <WorkGallery />
      <div className="mt-16"><CtaBand title="Like What You See?" text="Every item here can be made with your logo and colours. Send us your logo on WhatsApp and we'll come back with a mock-up." /></div>
    </>
  );
}
