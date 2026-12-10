import Image, { type ImageProps } from "next/image";

/**
 * next/image wrapper. SVG illustrations are served as-is; real photos
 * (JPG/PNG/WebP/AVIF) go through Next.js image optimisation with responsive sizes.
 */
export function VehicleImage(props: ImageProps) {
  const isSvg = typeof props.src === "string" && props.src.endsWith(".svg");
  return <Image {...props} unoptimized={isSvg || props.unoptimized} alt={props.alt} />;
}
