"use client";

import { useDictionary } from "@/i18n/locale-store";
import { PageHeader } from "@/components/ui/PageHeader";

export function CollectionHeader() {
  const t = useDictionary();
  return <PageHeader eyebrow={t.collection.eyebrow} title={t.headlines.collection} support={t.collection.support} />;
}
