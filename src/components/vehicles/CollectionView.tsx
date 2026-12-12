"use client";

import { usePathname, useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import { motion } from "motion/react";
import { isCategory } from "@/data/categories";
import { vehicles } from "@/data/vehicles";
import { useDictionary } from "@/i18n/locale-store";
import {
  defaultFilters,
  filterVehicles,
  filtersToQuery,
  parseFilters,
  type VehicleFilters as Filters,
} from "@/lib/filters";
import { searchInquiryUrl } from "@/lib/whatsapp";
import { Button, ButtonLink } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";
import { VehicleFilters } from "./VehicleFilters";
import { VehicleGrid } from "./VehicleGrid";

const years = Array.from(new Set(vehicles.map((v) => v.year))).sort((a, b) => b - a);

/**
 * Client-side inventory browser.
 *
 * Filters live in local state for instant feedback and are mirrored to the
 * query string (history.replaceState: no server round-trip, no scroll jump),
 * so filtered views can be shared. If the URL changes from elsewhere, e.g. a
 * category link while this page is kept alive, the state follows it.
 */
export function CollectionView() {
  const t = useDictionary();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const urlQuery = searchParams.toString();
  const [state, setState] = useState(() => ({
    filters: parseFilters(searchParams, isCategory),
    /** Last query string seen from the router. */
    seenUrl: urlQuery,
    /** Query strings this component wrote itself (router updates can lag behind typing). */
    writes: [] as string[],
  }));

  // Follow external URL changes only (adjusting state during render).
  if (urlQuery !== state.seenUrl) {
    const ours = state.writes.includes(urlQuery);
    setState({
      filters: ours ? state.filters : parseFilters(searchParams, isCategory),
      seenUrl: urlQuery,
      writes: ours ? state.writes : [],
    });
  }

  const { filters } = state;
  const results = useMemo(() => filterVehicles(vehicles, filters), [filters]);

  const write = (next: Filters) => {
    const query = filtersToQuery(next);
    setState((s) => ({ ...s, filters: next, writes: [...s.writes.slice(-40), query] }));
    window.history.replaceState(null, "", query ? `${pathname}?${query}` : pathname);
  };

  const onChange = (patch: Partial<Filters>) => write({ ...filters, ...patch });
  const onReset = () => write(defaultFilters);

  return (
    <div className="flex flex-col gap-12">
      <VehicleFilters
        filters={filters}
        onChange={onChange}
        onReset={onReset}
        resultCount={results.length}
        years={years}
      />

      {results.length > 0 ? (
        <VehicleGrid vehicles={results} priorityCount={3} headingLevel="h2" />
      ) : (
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col items-center border border-line px-6 py-20 text-center sm:py-28"
        >
          <p className="font-display text-4xl italic text-ivory/85 sm:text-5xl">{t.collection.emptyTitle}</p>
          <p className="mt-5 max-w-md text-sm leading-relaxed text-ivory/55 sm:text-base">{t.collection.emptyBody}</p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Button variant="outline" onClick={onReset}>
              {t.collection.reset}
            </Button>
            <ButtonLink href={searchInquiryUrl(t.whatsapp)} variant="gold">
              <WhatsAppIcon className="size-4" />
              {t.collection.emptyCta}
            </ButtonLink>
          </div>
        </motion.div>
      )}
    </div>
  );
}

export function CollectionFallback() {
  return (
    <div aria-hidden className="flex flex-col gap-12">
      <div className="h-12 w-full animate-pulse bg-graphite" />
      <ul className="grid gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
        {[0, 1, 2].map((i) => (
          <li key={i} className="aspect-[16/10] animate-pulse bg-graphite" />
        ))}
      </ul>
    </div>
  );
}
