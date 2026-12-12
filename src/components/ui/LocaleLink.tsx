"use client";

import NextLink from "next/link";
import type { ComponentProps } from "react";
import { useLocale } from "@/i18n/locale-store";
import { localizePath } from "@/i18n/paths";

/** next/link that keeps the visitor in their language (/id prefix for Indonesian). */
export default function Link({ href, ...rest }: ComponentProps<typeof NextLink>) {
  const locale = useLocale();
  const localized = typeof href === "string" ? localizePath(href, locale) : href;
  return <NextLink href={localized} {...rest} />;
}
