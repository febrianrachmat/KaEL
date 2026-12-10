"use client";

import { useDictionary } from "@/i18n/locale-store";
import { useScrolledPast } from "@/lib/hooks";
import { generalInquiryUrl } from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";
import { cn } from "@/components/ui/cn";

/** Persistent, unobtrusive WhatsApp shortcut that appears once the visitor scrolls. */
export function FloatingWhatsApp() {
  const t = useDictionary();
  const visible = useScrolledPast(480);
  return (
    <a
      href={generalInquiryUrl(t.whatsapp)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t.cta.primary}
      tabIndex={visible ? 0 : -1}
      className={cn(
        "fab-whatsapp fixed bottom-5 right-5 z-40 inline-flex size-14 items-center justify-center border border-gold/60 bg-obsidian/90 text-gold shadow-[0_10px_40px_rgba(0,0,0,0.5)] backdrop-blur transition-all duration-500 ease-luxe hover:bg-gold hover:text-obsidian sm:bottom-8 sm:right-8",
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0",
      )}
    >
      <WhatsAppIcon className="size-6" />
    </a>
  );
}
