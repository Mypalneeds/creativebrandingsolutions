"use client";
import { SITE, waLink } from "@/lib/site";
import { useEnquiry } from "./Enquiry";
import { Icon, WhatsAppIcon } from "./Icon";

export function FloatingActions() {
  const { slugs, setOpen } = useEnquiry();
  return (
    <div className="fixed bottom-5 right-4 z-40 flex flex-col items-end gap-3 sm:right-6">
      {slugs.length > 0 && (
        <button onClick={() => setOpen(true)} className="flex items-center gap-2 rounded-full bg-navy px-5 py-3 text-sm font-bold text-white shadow-lift transition hover:bg-navy-deep">
          <Icon name="box" className="size-4" /> Enquiry list
          <span className="grid min-w-6 place-items-center rounded-full bg-flame px-1.5 text-xs">{slugs.length}</span>
        </button>
      )}
      <a href={waLink()} target="_blank" rel="noopener" aria-label={`Chat with ${SITE.short} on WhatsApp`} className="flex items-center gap-2.5 rounded-full bg-[#1faa55] px-4 py-3.5 text-sm font-bold text-white shadow-lift transition hover:-translate-y-0.5 hover:bg-[#178f47] sm:px-5">
        <WhatsAppIcon className="size-6" /> <span className="hidden sm:inline">Chat on WhatsApp</span>
      </a>
    </div>
  );
}
