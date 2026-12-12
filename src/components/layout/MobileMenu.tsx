"use client";

import Link from "@/components/ui/LocaleLink";
import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "motion/react";
import { X } from "lucide-react";
import { usePathname } from "next/navigation";
import { navLinks, siteConfig } from "@/config/site";
import { useDictionary } from "@/i18n/locale-store";
import { generalInquiryUrl } from "@/lib/whatsapp";
import { useScrollLock } from "@/lib/useScrollLock";
import { Wordmark } from "@/components/ui/Wordmark";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";
import { cn } from "@/components/ui/cn";
import { LanguageToggle } from "./LanguageToggle";
import { isActivePath } from "@/i18n/paths";

type Props = {
  open: boolean;
  onClose: () => void;
};

export function MobileMenu({ open, onClose }: Props) {
  const t = useDictionary();
  const closeRef = useRef<HTMLButtonElement>(null);
  useScrollLock(open);

  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label={t.nav.primary}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[60] flex flex-col bg-obsidian md:hidden"
        >
          <div className="flex h-[var(--nav-height)] items-center justify-between px-5 sm:px-8">
            <Link href="/" onNavigate={onClose} className="text-sm" aria-label="KaEL Motors, home">
              <Wordmark />
            </Link>
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              aria-label={t.nav.closeMenu}
              className="-mr-2 inline-flex size-11 items-center justify-center text-ivory"
            >
              <X className="size-6" strokeWidth={1.4} />
            </button>
          </div>

          <nav className="flex flex-1 flex-col justify-center px-5 sm:px-8">
            <MenuLinks onClose={onClose} />
          </nav>

          <div className="flex flex-col gap-6 border-t border-line px-5 py-8 sm:px-8">
            <a
              href={generalInquiryUrl(t.whatsapp)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-14 items-center justify-center gap-3 bg-gold text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-obsidian"
            >
              <WhatsAppIcon className="size-5" />
              {siteConfig.contact.whatsappDisplay}
            </a>
            <LanguageToggle />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/** Only rendered while the menu is open, so reading the URL never blocks prerendering. */
function MenuLinks({ onClose }: { onClose: () => void }) {
  const t = useDictionary();
  const pathname = usePathname();
  return (
    <ul className="flex flex-col gap-2">
      {navLinks.map((link, i) => {
        const active = isActivePath(pathname, link.href);
        return (
          <motion.li
            key={link.href}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08 + i * 0.06, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <Link
              href={link.href}
              onNavigate={onClose}
              aria-current={active ? "page" : undefined}
              className={cn("headline block py-2 text-5xl", active ? "text-gold" : "text-ivory")}
            >
              {t.nav[link.key]}
            </Link>
          </motion.li>
        );
      })}
    </ul>
  );
}
