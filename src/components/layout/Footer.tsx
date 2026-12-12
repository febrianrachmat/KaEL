"use client";

import Link from "@/components/ui/LocaleLink";
import { MapPin, Phone, Clock } from "lucide-react";
import { navLinks, siteConfig } from "@/config/site";
import { useDictionary, useLocale } from "@/i18n/locale-store";
import { generalInquiryUrl } from "@/lib/whatsapp";
import { Container } from "@/components/ui/Container";
import { Wordmark } from "@/components/ui/Wordmark";
import { InstagramIcon, WhatsAppIcon } from "@/components/ui/BrandIcons";

export function Footer() {
  const t = useDictionary();
  const locale = useLocale();
  const { contact } = siteConfig;
  const year = 2026;

  return (
    <footer className="relative border-t border-line bg-obsidian">
      <Container className="grid gap-14 py-20 md:grid-cols-12 md:gap-8">
        <div className="md:col-span-5">
          <Link href="/" aria-label="KaEL Motors, home" className="text-lg">
            <Wordmark />
          </Link>
          <p className="mt-6 font-display text-3xl italic text-ivory/80">
            {siteConfig.tagline}
          </p>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-ivory/45">
            {siteConfig.positioning}
          </p>
        </div>

        <nav aria-label={t.footer.explore} className="md:col-span-2">
          <h2 className="eyebrow mb-6">{t.footer.explore}</h2>
          <ul className="flex flex-col gap-3">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-sm text-ivory/65 transition-colors hover:text-gold"
                >
                  {t.nav[link.key]}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/trade-in" className="text-sm text-ivory/65 transition-colors hover:text-gold">
                {t.footer.tradeIn}
              </Link>
            </li>
            <li>
              <Link href="/compare" className="text-sm text-ivory/65 transition-colors hover:text-gold">
                {t.footer.compare}
              </Link>
            </li>
          </ul>
        </nav>

        <div className="md:col-span-3">
          <h2 className="eyebrow mb-6">{t.footer.contact}</h2>
          <ul className="flex flex-col gap-4 text-sm text-ivory/65">
            <li>
              <a
                href={generalInquiryUrl(t.whatsapp)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 transition-colors hover:text-gold"
              >
                <WhatsAppIcon className="size-4 shrink-0 text-gold" />
                {contact.whatsappDisplay}
              </a>
            </li>
            <li>
              <a
                href={`tel:${contact.phone}`}
                className="inline-flex items-center gap-3 transition-colors hover:text-gold"
              >
                <Phone className="size-4 shrink-0 text-gold" strokeWidth={1.6} />
                {contact.phoneDisplay}
              </a>
            </li>
            <li>
              <a
                href={contact.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 transition-colors hover:text-gold"
              >
                <InstagramIcon className="size-4 shrink-0 text-gold" />
                {contact.instagramHandle}
              </a>
            </li>
          </ul>
        </div>

        <div className="md:col-span-2">
          <h2 className="eyebrow mb-6">{t.footer.visit}</h2>
          <ul className="flex flex-col gap-4 text-sm text-ivory/65">
            <li className="flex gap-3">
              <MapPin className="mt-0.5 size-4 shrink-0 text-gold" strokeWidth={1.6} />
              {contact.address ? (
                contact.mapsUrl ? (
                  <a href={contact.mapsUrl} target="_blank" rel="noopener noreferrer" className="hover:text-gold">
                    {contact.address}
                  </a>
                ) : (
                  <span>{contact.address}</span>
                )
              ) : (
                <span className="italic text-ivory/40">{t.footer.addressPlaceholder}</span>
              )}
            </li>
            <li className="flex gap-3">
              <Clock className="mt-0.5 size-4 shrink-0 text-gold" strokeWidth={1.6} />
              {contact.businessHours ? (
                <span>{contact.businessHours[locale]}</span>
              ) : (
                <span className="italic text-ivory/40">{t.footer.hoursPlaceholder}</span>
              )}
            </li>
          </ul>
        </div>
      </Container>

      <Container className="flex flex-col gap-3 border-t border-line py-8 text-xs text-ivory/40 md:flex-row md:items-center md:justify-between">
        <p>
          © {year} {siteConfig.name}. {t.footer.rights}
        </p>
        <p className="max-w-xl md:text-right">
          {t.footer.demoNote}{" "}
          <Link href="/credits" className="text-ivory/60 underline-offset-2 hover:text-gold hover:underline">
            {t.footer.credits}
          </Link>
        </p>
      </Container>
    </footer>
  );
}
