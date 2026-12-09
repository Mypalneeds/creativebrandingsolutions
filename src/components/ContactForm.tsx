"use client";
import { useState } from "react";
import { SITE, waLink } from "@/lib/site";
import { Icon, WhatsAppIcon } from "./Icon";
import { btn } from "./ui";

const SERVICES = ["Campaign Strategy (Multi-Service)", "Commercial Printing", "Packaging & Labels", "Apparel & Uniforms", "Gifts & Promotional Items", "Displays & Visual Graphics", "Office Branding", "Enterprise / Executive Tier Enquiry", "Not Sure Yet"];
const field = "w-full rounded-xl border border-line bg-white px-4 py-3.5 text-[15px] outline-none transition placeholder:text-ink-soft/60 focus:border-navy focus:ring-4 focus:ring-navy/10";

export function ContactForm() {
  const [note, setNote] = useState("");
  const [mail, setMail] = useState("");

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const text = `Hi CBS, I'd like a quote.\nName: ${f.get("name")}\nPhone: ${f.get("phone")}\nEmail: ${f.get("email")}\nNeed: ${f.get("service")}\n\n${f.get("message") || ""}`;
    setMail(`mailto:${SITE.email}?subject=${encodeURIComponent("Quote request")}&body=${encodeURIComponent(text)}`);
    window.open(waLink(text), "_blank", "noopener");
    setNote("Your request is ready in WhatsApp. Just press send there. You can also email it instead.");
  }

  return (
    <form onSubmit={onSubmit} className="rounded-[1.75rem] border border-line bg-white p-6 shadow-card sm:p-10">
      <h2 className="text-2xl font-extrabold">Request A Free Quote</h2>
      <p className="mt-1 text-ink-soft">Tell us what you need. We reply within one business day.</p>
      <div className="mt-8 grid gap-5 sm:grid-cols-2">
        <label className="grid gap-2 text-sm font-bold">Full Name<input name="name" required placeholder="Your name" className={field} /></label>
        <label className="grid gap-2 text-sm font-bold">Phone Number<input name="phone" type="tel" required placeholder="+234 800 000 0000" className={field} /></label>
        <label className="grid gap-2 text-sm font-bold">Email Address<input name="email" type="email" required placeholder="you@company.com" className={field} /></label>
        <label className="grid gap-2 text-sm font-bold">What do you need?
          <select name="service" className={field}>{SERVICES.map((s) => <option key={s}>{s}</option>)}</select>
        </label>
        <label className="grid gap-2 text-sm font-bold sm:col-span-2">Tell Us About Your Project
          <textarea name="message" rows={5} placeholder="Share your brand, quantities, timeline and any reference images..." className={field} />
        </label>
      </div>
      <button type="submit" className={`${btn("primary")} mt-7 w-full`}><WhatsAppIcon className="size-5" /> Send Request On WhatsApp</button>
      {note && (
        <p className="mt-4 rounded-xl bg-mist p-4 text-sm font-semibold text-navy" role="status">
          {note} <a href={mail} className="underline">Email it instead <Icon name="arrow" className="inline size-3.5" /></a>
        </p>
      )}
    </form>
  );
}
