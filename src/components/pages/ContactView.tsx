"use client";

import { ArrowUpRight, Clock, MapPin, Phone } from "lucide-react";
import type { ComponentType, SVGProps } from "react";
import { siteConfig } from "@/config/site";
import { useDictionary, useLocale } from "@/i18n/locale-store";
import { generalInquiryUrl } from "@/lib/whatsapp";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { InstagramIcon, WhatsAppIcon } from "@/components/ui/BrandIcons";

type Channel = {
  icon: ComponentType<SVGProps<SVGSVGElement>>;
  label: string;
  value: string;
  href?: string;
  action?: string;
  placeholder?: boolean;
};

export function ContactView() {
  const t = useDictionary();
  const locale = useLocale();
  const c = siteConfig.contact;

  const channels: Channel[] = [
    {
      icon: Phone,
      label: t.contact.phone,
      value: c.phoneDisplay,
      href: `tel:${c.phone}`,
      action: t.contact.phoneAction,
    },
    {
      icon: InstagramIcon,
      label: t.contact.instagram,
      value: c.instagramHandle,
      href: c.instagramUrl,
      action: t.contact.instagramAction,
    },
    {
      icon: MapPin,
      label: t.contact.location,
      value: c.address ?? t.footer.addressPlaceholder,
      href: c.mapsUrl ?? undefined,
      action: c.mapsUrl ? "Google Maps" : undefined,
      placeholder: !c.address,
    },
    {
      icon: Clock,
      label: t.contact.hours,
      value: c.businessHours ? c.businessHours[locale] : t.footer.hoursPlaceholder,
      placeholder: !c.businessHours,
    },
  ];

  return (
    <>
      <PageHeader eyebrow={t.contact.eyebrow} title={t.headlines.contact} support={t.contact.support} />

      <Container data-placement="contact-page" className="py-20 sm:py-28">
        {/* Primary channel */}
        <Reveal>
          <a
            href={generalInquiryUrl(t.whatsapp)}
            target="_blank"
            rel="noopener noreferrer"
            className="group/wa relative flex flex-col gap-10 overflow-hidden border border-gold/40 bg-gradient-to-br from-[#1b1915] via-graphite to-obsidian p-8 transition-colors duration-500 hover:border-gold sm:p-12 md:flex-row md:items-end md:justify-between"
          >
            <div>
              <span className="inline-flex size-14 items-center justify-center border border-gold/50 text-gold">
                <WhatsAppIcon className="size-7" />
              </span>
              <p className="eyebrow mt-8">{t.contact.whatsapp}</p>
              <p className="mt-3 font-display text-4xl text-ivory sm:text-6xl">{c.whatsappDisplay}</p>
            </div>
            <span className="inline-flex items-center gap-3 text-[0.7rem] font-semibold uppercase tracking-[0.24em] text-gold">
              {t.contact.whatsappAction}
              <ArrowUpRight className="size-5 transition-transform duration-500 group-hover/wa:-translate-y-1 group-hover/wa:translate-x-1" strokeWidth={1.5} />
            </span>
          </a>
        </Reveal>

        {/* Other channels */}
        <ul className="mt-px grid gap-px bg-line sm:grid-cols-2">
          {channels.map(({ icon: Icon, label, value, href, action, placeholder }, i) => {
            const body = (
              <>
                <Icon aria-hidden className="size-5 text-gold" strokeWidth={1.5} />
                <p className="mt-6 text-[0.62rem] font-semibold uppercase tracking-[0.22em] text-ivory/45">{label}</p>
                <p className={placeholder ? "mt-2 text-lg italic text-ivory/45" : "mt-2 text-lg text-ivory"}>{value}</p>
                {href && action && (
                  <span className="mt-6 inline-flex items-center gap-2 text-[0.62rem] font-semibold uppercase tracking-[0.22em] text-ivory/60 transition-colors group-hover/ch:text-gold">
                    {action}
                    <ArrowUpRight className="size-3.5" strokeWidth={1.5} />
                  </span>
                )}
              </>
            );
            return (
              <li key={label} className="bg-obsidian">
                <Reveal delay={i * 0.05} y={16} className="h-full">
                  {href ? (
                    <a
                      href={href}
                      {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      className="group/ch block h-full p-8 transition-colors duration-500 hover:bg-graphite/60 sm:p-10"
                    >
                      {body}
                    </a>
                  ) : (
                    <div className="h-full p-8 sm:p-10">{body}</div>
                  )}
                </Reveal>
              </li>
            );
          })}
        </ul>

        <div className="mt-20 flex flex-col items-start gap-6 border-t border-line pt-12 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-md font-display text-2xl italic text-ivory/75">{siteConfig.tagline}</p>
          <ButtonLink href="/collection" variant="outline">
            {t.cta.secondary}
          </ButtonLink>
        </div>
      </Container>
    </>
  );
}
