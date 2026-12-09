// One place for the details that change. Replace the phone number below with the real CBS line.
export const SITE = {
  name: "Creative Branding Solutions",
  short: "CBS",
  url: "https://creativebrandingsolutions.ng",
  email: "hello@creativebrandingsolutions.com.ng",
  phoneDisplay: "+234 806 000 1122", // placeholder, replace with the real number
  phoneTel: "+2348060001122", // placeholder, replace with the real number
  whatsapp: "2348060001122", // placeholder, digits only with country code
  city: "Lagos, Nigeria",
  tagline: "Enhancing Visibility, Empowering Brands",
} as const;

export const waLink = (text = "Hi CBS, I'd like a mock-up. Here is my logo:") =>
  `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`;

export const abs = (path: string) => `${SITE.url}${path}`;
