import { Fragment, type ReactNode } from "react";

/**
 * Keeps the "KaEL" spelling intact inside uppercase-styled text
 * (headlines and eyebrows use text-transform: uppercase).
 */
export function brandify(text: ReactNode): ReactNode {
  if (typeof text !== "string" || !text.includes("KaEL")) return text;
  const parts = text.split("KaEL");
  return parts.map((part, i) => (
    <Fragment key={i}>
      {part}
      {i < parts.length - 1 && <span className="normal-case">KaEL</span>}
    </Fragment>
  ));
}
