"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense, useState } from "react";
import { Menu } from "lucide-react";
import { navLinks } from "@/config/site";
import { useDictionary } from "@/i18n/locale-store";
import { useScrolledPast } from "@/lib/hooks";
import { generalInquiryUrl } from "@/lib/whatsapp";
import { Container } from "@/components/ui/Container";
import { Wordmark } from "@/components/ui/Wordmark";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";
import { cn } from "@/components/ui/cn";
import { LanguageToggle } from "./LanguageToggle";
import { MobileMenu } from "./MobileMenu";

export function isActivePath(pathname: string | null, href: string) {
  if (!pathname) return false;
  return href === "/" ? pathname === "/" : pathname.startsWith(href);
}

function DesktopLinks({ pathname }: { pathname: string | null }) {
  const t = useDictionary();
  return (
    <ul className="flex items-center gap-10">
      {navLinks.map((link) => {
        const active = isActivePath(pathname, link.href);
        return (
          <li key={link.href}>
            <Link
              href={link.href}
              aria-current={active ? "page" : undefined}
              className={cn(
                "relative py-2 text-[0.72rem] font-medium uppercase tracking-[0.24em] transition-colors duration-300",
                "after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:scale-x-0 after:bg-gold after:transition-transform after:duration-500 after:ease-luxe hover:after:scale-x-100",
                active ? "text-ivory after:scale-x-100" : "text-ivory/60 hover:text-ivory",
              )}
            >
              {t.nav[link.key]}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

/** Reads the URL, so it sits in its own Suspense boundary (prerender friendly). */
function ActiveDesktopLinks() {
  return <DesktopLinks pathname={usePathname()} />;
}

export function Navbar() {
  const t = useDictionary();
  const scrolled = useScrolledPast(24);
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-700 ease-luxe",
        scrolled
          ? "border-b border-line bg-obsidian/85 backdrop-blur-md"
          : "border-b border-transparent bg-gradient-to-b from-obsidian/60 to-transparent",
      )}
    >
      <Container className="flex h-[var(--nav-height)] items-center justify-between gap-6">
        <Link href="/" aria-label="KaEL Motors, home" className="text-sm">
          <Wordmark />
        </Link>

        <nav aria-label={t.nav.primary} className="hidden md:block">
          <Suspense fallback={<DesktopLinks pathname={null} />}>
            <ActiveDesktopLinks />
          </Suspense>
        </nav>

        <div className="flex items-center gap-5">
          <LanguageToggle className="hidden sm:flex" />
          <a
            href={generalInquiryUrl(t.whatsapp)}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden h-10 items-center gap-2.5 border border-gold/50 px-4 text-[0.65rem] font-semibold uppercase tracking-[0.22em] text-gold transition-colors duration-500 hover:bg-gold hover:text-obsidian md:inline-flex"
          >
            <WhatsAppIcon className="size-4" />
            {t.nav.whatsapp}
          </a>
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label={t.nav.openMenu}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            className="-mr-2 inline-flex size-11 items-center justify-center text-ivory md:hidden"
          >
            <Menu className="size-6" strokeWidth={1.4} />
          </button>
        </div>
      </Container>

      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </header>
  );
}
