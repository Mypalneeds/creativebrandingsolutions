import type { Occasion } from "@/data/work";
import { SITE } from "./site";

export const NAV = [
  { href: "/", label: "Home" },
  {
    href: "/services/",
    label: "Services",
    children: [
      { href: "/services/#print", label: "Print & Marketing Materials" },
      { href: "/services/#packaging", label: "Packaging & Labels" },
      { href: "/services/#visual", label: "Visual Graphics & Displays" },
      { href: "/services/#gifts", label: "Gifts & Promotional Items" },
      { href: "/services/#office", label: "Office & Workspace Branding" },
    ],
  },
  { href: "/work/", label: "Our Work" },
  { href: "/blog/", label: "Blog" },
  { href: "/about/", label: "About" },
  { href: "/contact/", label: "Contact" },
];

export const OCCASIONS: { key: Occasion; label: string; blurb: string; image: string }[] = [
  { key: "launch", label: "Product Launch", blurb: "Umbrellas, caps, tees and bags that get a new product noticed.", image: "branded-umbrella" },
  { key: "dealer", label: "Dealer Activation", blurb: "Display boards, standees and shelf signs that sell at the point of purchase.", image: "standee-cut-outs" },
  { key: "gifting", label: "End-Of-Year Gifting", blurb: "Notebooks, planners, cushions and pen sets your clients keep using.", image: "notebook-gift-set" },
  { key: "agm", label: "AGMs & Conferences", blurb: "Document bags, trolley cases and stationery, branded for the room.", image: "document-bag-hand" },
  { key: "welcome", label: "Staff Welcome Kits", blurb: "Uniforms, backpacks and branded basics for every new hire.", image: "staff-uniform-display" },
  { key: "festive", label: "Festive Sampling", blurb: "Aprons, totes, cooler bags and kids' items for sampling stands.", image: "branded-apron" },
];

export const OCCASION_LABEL: Record<Occasion, string> = Object.fromEntries(OCCASIONS.map((o) => [o.key, o.label])) as Record<Occasion, string>;

export const PILLARS = [
  { icon: "factory", title: "Made In-House", text: "Paper-based packaging and promotional products are produced in our own manufacturing facilities, so we control quality and timing instead of marking up someone else's work." },
  { icon: "ruler", title: "Made To Your Design", text: "Beyond catalogue items, we can have custom products made at the factory to your own specification: your shape, your size, your print." },
  { icon: "network", title: "One Partner, One Brief", text: "Gifting, POSM, packaging and apparel planned and delivered together. One conversation, not four separate quotes from four suppliers." },
] as const;

export const STEPS = [
  { title: "Consult", text: "Tell us about your brand, budget and timeline. We recommend the right mix of products." },
  { title: "Design", text: "Our creative team develops concepts and mock-ups for your approval, with revisions until it's right." },
  { title: "Produce", text: "We print, fabricate or manufacture using quality materials, with checks at every stage." },
  { title: "Deliver", text: "Nationwide delivery, so your branding is ready where and when you need it." },
];

export const HOME_FAQ = [
  { q: "What's your typical turnaround time?", a: "Most print and promotional orders take 3–7 business days after artwork approval. Larger or custom-made items can take longer depending on size and quantity. Just ask about timelines when you request your quote." },
  { q: "Is there a minimum order quantity?", a: "It depends on the product. Some items like signage are naturally single units, while promotional merchandise (mugs, pens, notebooks) usually has a minimum order quantity to keep unit costs reasonable. We'll confirm exact minimums and pricing tiers when you send us your requirements." },
  { q: "Do you deliver outside Lagos?", a: "Yes. We're based in Lagos and deliver nationwide. For large jobs outside Lagos, we plan logistics in advance so timelines stay on track." },
  { q: "Can I see a sample or mockup before committing?", a: "Absolutely. Our design team provides digital mockups for your approval before any production begins, and physical samples can be arranged for larger orders on request. We won't move to full production until you're happy with the design." },
  { q: "What information do you need to give me a quote?", a: "A rough idea of the product or service you need, quantity, size or format, and your target timeline is enough to get started. If you already have brand guidelines or artwork, share those too, otherwise our design team can help create something from scratch." },
];

export const CONTACT_FAQ = [
  { q: "How fast is turnaround?", a: "You'll typically get a quotation back within 48 hours of sending your requirements. Standard print jobs then ship in 3–7 business days after artwork approval." },
  { q: "Do you deliver outside Lagos?", a: "Yes. We're based in Lagos and deliver nationwide. For large jobs outside Lagos, we plan logistics in advance so timelines stay on track." },
  { q: "Can you design from scratch?", a: "Absolutely. Our in-house creative team can build your artwork from a brief, or work from your existing brand files." },
];

export type Service = {
  id: string;
  short: string;
  icon: "file" | "box" | "layers" | "gift" | "building";
  title: string;
  text: string;
  chips: string[];
  cta: string;
  hero: string;
  strip: string[];
};

export const SERVICES: Service[] = [
  {
    id: "print", short: "Print", icon: "file", title: "Commercial & Marketing Materials",
    text: "Premium offset and digital printing for all your business communications: sharp, consistent and ready for reprint whenever you need more.",
    chips: ["Business Cards & Stationery", "Letterheads & Envelopes", "Brochures & Flyers", "Annual Reports & Manuals", "Catalogues & Magazines", "Calendars & Posters", "Invitations & Greeting Cards", "Books & Booklets"],
    cta: "Request A Print Quote", hero: "printed-hardcover-notebook", strip: ["spiral-notebooks", "leather-planner", "margarine-poster", "pack-poster"],
  },
  {
    id: "packaging", short: "Packaging", icon: "box", title: "Packaging & Labels",
    text: "Custom packaging designed to protect your product and sell it at the same time, built for the shelf, the courier bag, and everything in between.",
    chips: ["Boxes & Cartons", "Adhesive Stickers & Labels", "Sleeve Wraps & Banding", "Folding Cartons & Inserts", "Product Tags", "Gift Hamper Packaging"],
    cta: "Request A Packaging Quote", hero: "gift-paper-bag", strip: ["notebook-gift-set", "pen-gift-box", "sachet-hanger", "counter-display-unit"],
  },
  {
    id: "visual", short: "Visual Graphics", icon: "layers", title: "Visual Graphics & Displays",
    text: "Vehicle wraps, window graphics and large-format point-of-sale pieces that turn fleets, stores and shelves into brand experiences customers can't ignore.",
    chips: ["Vehicle Wraps (Cars, Buses, Trucks)", "Window Graphics & Decals", "Standees & Cut-Outs", "Shelf Signs & Pennants", "Trade Show Backdrops", "Pop-Up Stands"],
    cta: "Request A Quote", hero: "bottle-cut-out", strip: ["standee-cut-outs", "shelf-pennants", "can-cut-out", "market-umbrella"],
  },
  {
    id: "gifts", short: "Gifts & Promo", icon: "gift", title: "Gift & Promotional Branding",
    text: "Custom branding across a wide range of gift items, from everyday desk essentials to executive gift sets, for events, launches and corporate gifting.",
    chips: ["Notebooks & Planners", "Pens & Gift Boxes", "Cushions & Home Items", "Bags & Backpacks", "Caps & Apparel", "Umbrellas"],
    cta: "Request A Merch Quote", hero: "scatter-cushion", strip: ["pen-set", "cushion-pair", "printed-tote-bag", "branded-caps"],
  },
  {
    id: "office", short: "Office Branding", icon: "building", title: "Office & Workspace Branding",
    text: "Transform your workspace with wall graphics, signage and displays that reinforce identity every time a client or employee walks through the door.",
    chips: ["Wall Graphics", "3D Signage", "Glass Frosting", "Wayfinding Signs", "Acrylic Displays", "Reception Branding"],
    cta: "Request An Office Branding Quote", hero: "wall-poster-board", strip: ["wall-poster-board-2", "poster-board-oil", "poster-board-food", "serving-tray"],
  },
];

export const SUPPORT = [
  { icon: "chess", title: "Brand Strategy & Consultation", text: "We help develop a brand strategy that aligns with your goals: identity development, market research and brand guidelines." },
  { icon: "cube", title: "Custom Product Design", text: "Our creative team designs unique products with mock-ups, material selection and colour matching before you commit to print." },
  { icon: "boxes", title: "Bulk Order Management", text: "Inventory management, quality control and nationwide logistics for large-scale orders and corporate gifting rollouts." },
] as const;

export const VALUES = [
  { icon: "bolt", title: "Speed With Precision", text: "We move fast without cutting corners on colour, cut or finish." },
  { icon: "handshake", title: "Honest Partnership", text: "Clear pricing, realistic timelines, and no surprises at delivery." },
  { icon: "bulb", title: "Creative Ambition", text: "We push for the idea that gets noticed, not just the safe option." },
  { icon: "globe", title: "Made For Nigeria", text: "Materials built to hold up in Lagos heat, dust and rain." },
] as const;

export const POSTS = [
  { tag: "Campaign Strategy", date: "November 4, 2026", iso: "2026-11-04", read: "6 min read", title: "Why POSM, OOH And Gifting Should Never Be Separate RFQs", text: "What gets lost, in cost, timeline and brand consistency, when a single campaign is split across three unrelated vendors.", icon: "network" },
  { tag: "Outdoor Advertising", date: "October 21, 2026", iso: "2026-10-21", read: "4 min read", title: "Choosing The Right Billboard Location In Lagos", text: "What to weigh beyond traffic count: sightlines, dwell time and audience match, before booking your next site.", icon: "road" },
  { tag: "Vehicle Branding", date: "October 7, 2026", iso: "2026-10-07", read: "5 min read", title: "How Long Does A Vehicle Wrap Really Last?", text: "A look at vinyl grades, lamination and the maintenance habits that determine how long your fleet wrap holds its colour.", icon: "truck" },
  { tag: "Retail & POS", date: "September 23, 2026", iso: "2026-09-23", read: "3 min read", title: "5 Retail Display Mistakes That Kill Shelf Impact", text: "Common POS and standee errors we see on store visits, and simple fixes that make products stand out.", icon: "store" },
  { tag: "Manufacturing", date: "September 9, 2026", iso: "2026-09-09", read: "4 min read", title: 'Why "In-House Manufacturing" Actually Matters For POSM', text: "The difference between a supplier who sources your packaging and a partner who makes it, and what that means for lead time and cost.", icon: "factory" },
  { tag: "Corporate Gifting", date: "August 26, 2026", iso: "2026-08-26", read: "3 min read", title: "Corporate Gifting As Strategy, Not A Year-End Afterthought", text: "How a planned gifting programme tied to key accounts outperforms a one-off holiday hamper run.", icon: "gift" },
] as const;

export const MARQUEE = ["Executive Notebooks", "Display Boards", "Branded Umbrellas", "Cooler Bags", "Standees & Cut-Outs", "Uniforms & Tees", "Document Bags", "Scatter Cushions", "Branded Caps", "Backpacks", "Shelf Signs", "Gift Sets"];

export const POLICIES = {
  privacy: {
    title: "Privacy Policy",
    lead: "How Creative Branding Solutions collects, uses and protects information submitted through this website.",
    updated: "Last updated: August 2026. Placeholder draft, pending legal review.",
    sections: [
      { h: "1. Information We Collect", p: ["When you submit a quote request, contact form or WhatsApp enquiry through this site, we may collect your name, company, email address, phone number, project details and any files (such as logos or artwork) you choose to share with us."] },
      { h: "2. How We Use Your Information", list: ["To respond to quote requests and enquiries", "To prepare mockups, proposals and invoices", "To coordinate production, delivery and installation", "To send updates about your order or project"], p: ["We do not sell or rent your personal information to third parties."] },
      { h: "3. WhatsApp & Third-Party Tools", p: ["Enquiries sent via the WhatsApp button or enquiry list on this site are transmitted through WhatsApp's platform, which has its own privacy practices. Files you share are used solely to prepare your quote."] },
      { h: "4. Data Retention", p: ["We retain enquiry and project information for as long as reasonably necessary to service your account and meet our legal and accounting obligations."] },
      { h: "5. Your Rights", p: ["You may request access to, correction of, or deletion of the personal information we hold about you by contacting us at " + SITE.email + "."] },
      { h: "6. Contact", p: ["Questions about this policy can be sent to " + SITE.email + " or " + SITE.phoneDisplay + "."] },
    ],
  },
  terms: {
    title: "Terms of Service",
    lead: "The terms that apply when you request quotes or place orders with Creative Branding Solutions.",
    updated: "Last updated: August 2026. Placeholder draft, pending legal review.",
    sections: [
      { h: "1. Quotes & Orders", p: ["Quotes provided via this website or WhatsApp are estimates and are confirmed only once a formal order (verbal or written PO) and any required deposit are received. Pricing may vary based on final specifications, quantity and artwork."] },
      { h: "2. Artwork & Approval", p: ["Production begins only after the client approves a digital mockup or proof. Once artwork is approved, the client is responsible for its accuracy; reprints due to client-approved errors may be chargeable."] },
      { h: "3. Turnaround & Delivery", p: ["Turnaround times quoted are estimates from the point of artwork approval and full specification, not from initial enquiry. Delivery timelines outside Lagos are coordinated in advance and may vary with logistics conditions."] },
      { h: "4. Payment Terms", p: ["Standard orders require a deposit before production begins, with balance due on or before delivery unless otherwise agreed in writing for enterprise and executive-tier accounts."] },
      { h: "5. Cancellations", p: ["Orders cancelled after production has started may be subject to charges for materials and work already completed."] },
      { h: "6. Contact", p: ["Questions about these terms can be sent to " + SITE.email + " or " + SITE.phoneDisplay + "."] },
    ],
  },
} as const;
