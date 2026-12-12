"use client";

import { useEffect } from "react";
import { useLocale } from "@/i18n/locale-store";
import { stripLocale } from "@/i18n/paths";
import { trackEvent } from "@/lib/analytics";

/** Where on the page a link sits, for the "placement" property. */
function placementOf(el: HTMLElement): string {
  const marked = el.closest<HTMLElement>("[data-placement]");
  if (marked?.dataset.placement) return marked.dataset.placement;
  if (el.classList.contains("fab-whatsapp")) return "floating-button";
  if (el.closest("[role=dialog]")) return el.closest("#mobile-menu") ? "mobile-menu" : "quick-view";
  if (el.closest("header")) return "navbar";
  if (el.closest("footer")) return "footer";
  return "page";
}

/**
 * One listener for the whole site: records clicks on WhatsApp, phone,
 * Instagram and Maps links without touching each button.
 * Add data-placement="…" to a container, or data-car="<slug>" to a link,
 * for more precise reports.
 */
export function ClickTracker() {
  const locale = useLocale();

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const link = (e.target as HTMLElement | null)?.closest<HTMLAnchorElement>("a[href]");
      if (!link) return;
      const href = link.getAttribute("href") ?? "";
      const page = stripLocale(window.location.pathname).path;
      const car = link.dataset.car ?? page.match(/^\/cars\/([^/?#]+)/)?.[1];
      const placement = placementOf(link);

      if (href.startsWith("https://wa.me/")) {
        trackEvent("WhatsApp Click", { placement, page, car, lang: locale });
      } else if (href.startsWith("tel:")) {
        trackEvent("Contact Click", { channel: "phone", placement, page, lang: locale });
      } else if (href.includes("instagram.com")) {
        trackEvent("Contact Click", { channel: "instagram", placement, page, lang: locale });
      } else if (/google\.[a-z.]+\/maps|maps\.app\.goo\.gl/.test(href)) {
        trackEvent("Contact Click", { channel: "maps", placement, page, lang: locale });
      }
    };
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, [locale]);

  return null;
}
