import { track } from "@vercel/analytics";

/**
 * Custom events sent to Vercel Web Analytics. Nothing personal is sent:
 * no names, phone numbers or form text, only which button was used where.
 *
 * Events (Vercel dashboard → Analytics → Events):
 * - "WhatsApp Click"     placement, page, car, lang
 * - "Contact Click"      channel (phone | instagram | maps), placement, page, lang
 * - "Trade-in Submitted" target (car slug or "none"), lang
 * - "Compare Opened"     cars (2 or 3), lang
 * - "Compare Added"      car, lang
 * - "Language Switched"  to, page
 */
type Props = Record<string, string | number | null | undefined>;

export type AnalyticsEvent =
  | "WhatsApp Click"
  | "Contact Click"
  | "Trade-in Submitted"
  | "Compare Opened"
  | "Compare Added"
  | "Language Switched";

export function trackEvent(name: AnalyticsEvent, props: Props = {}) {
  try {
    track(name, props);
  } catch {
    // analytics must never break the page
  }
}
