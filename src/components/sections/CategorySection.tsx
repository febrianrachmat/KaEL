"use client";

import Image from "next/image";
import Link from "@/components/ui/LocaleLink";
import { ArrowUpRight } from "lucide-react";
import { categories } from "@/data/categories";
import { vehicles } from "@/data/vehicles";
import { useDictionary } from "@/i18n/locale-store";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

export function CategorySection() {
  const t = useDictionary();

  return (
    <section aria-labelledby="categories-title" className="relative border-t border-line bg-graphite/40 py-28 sm:py-36">
      <Container>
        <Reveal>
          <SectionHeading
            id="categories-title"
            eyebrow={t.categories.eyebrow}
            title={t.headlines.categories}
            support={t.categories.support}
          />
        </Reveal>

        <ul className="mt-16 grid grid-cols-1 gap-px bg-line min-[480px]:grid-cols-2 lg:grid-cols-4 sm:mt-20">
          {categories.map((c, i) => {
            const count = vehicles.filter((v) => v.category === c.id).length;
            return (
              <li key={c.id} className="bg-obsidian">
                <Reveal delay={(i % 4) * 0.06} y={18}>
                  <Link
                    href={`/collection?category=${c.id}`}
                    className="group/cat relative flex h-full flex-col overflow-hidden p-6 sm:p-7"
                  >
                    <div className="flex items-baseline justify-between">
                      <span className="font-sans text-[0.62rem] font-semibold tracking-[0.3em] text-gold/80">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="text-[0.62rem] font-semibold uppercase tracking-[0.22em] text-ivory/35">
                        {t.categories.count(count)}
                      </span>
                    </div>
                    <div className="relative -mx-6 my-5 aspect-[16/9] sm:-mx-7">
                      <Image
                        src={c.image}
                        alt=""
                        fill
                        sizes="(min-width: 1024px) 25vw, 50vw"
                        className="object-cover opacity-70 grayscale-[35%] transition-[transform,opacity] duration-[1.2s] ease-luxe group-hover/cat:scale-[1.07] group-hover/cat:opacity-100 group-hover/cat:grayscale-0"
                      />
                    </div>
                    <h3 className="font-display text-[1.7rem] leading-tight text-ivory transition-colors duration-500 group-hover/cat:text-gold-soft">
                      {t.categoryNames[c.id]}
                    </h3>
                    <p className="mt-2 text-sm text-ivory/50">{t.categoryTaglines[c.id]}</p>
                    <span className="mt-6 inline-flex items-center gap-2 text-[0.62rem] font-semibold uppercase tracking-[0.24em] text-ivory/60 transition-colors group-hover/cat:text-gold">
                      {t.categories.browse}
                      <ArrowUpRight className="size-3.5 transition-transform duration-500 group-hover/cat:-translate-y-0.5 group-hover/cat:translate-x-0.5" strokeWidth={1.5} />
                    </span>
                    <span aria-hidden className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-gold transition-transform duration-700 ease-luxe group-hover/cat:scale-x-100" />
                  </Link>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
