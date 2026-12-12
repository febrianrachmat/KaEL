"use client";

import Image from "next/image";
import { photoCredits } from "@/data/photoCredits";
import { useDictionary } from "@/i18n/locale-store";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";

const entries = Object.entries(photoCredits);

/** Attribution for every real photo on the site (required by CC BY / CC BY-SA). */
export function CreditsView() {
  const t = useDictionary();
  return (
    <>
      <PageHeader eyebrow={t.credits.eyebrow} title={t.credits.title} support={t.credits.support} />
      <Container className="py-16 sm:py-20">
        <ul className="grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-3">
          {entries.map(([src, c]) => (
            <li key={src} className="flex gap-4 bg-obsidian p-4">
              <div className="relative aspect-[16/10] w-28 shrink-0 overflow-hidden bg-graphite">
                <Image src={src} alt="" fill sizes="112px" className="object-cover" />
              </div>
              <dl className="min-w-0 text-xs leading-relaxed">
                <dt className="sr-only">{t.credits.author}</dt>
                <dd className="truncate text-ivory/80">{c.author}</dd>
                <dt className="sr-only">{t.credits.license}</dt>
                <dd>
                  <a href={c.licenseUrl} target="_blank" rel="noopener noreferrer license" className="text-gold/80 hover:text-gold hover:underline">
                    {c.license}
                  </a>
                </dd>
                <dt className="sr-only">{t.credits.source}</dt>
                <dd>
                  <a href={c.source} target="_blank" rel="noopener noreferrer" className="text-ivory/55 hover:text-gold hover:underline">
                    Wikimedia Commons
                  </a>
                </dd>
                {c.note && <dd className="text-ivory/55">{c.note}</dd>}
              </dl>
            </li>
          ))}
        </ul>
      </Container>
    </>
  );
}
