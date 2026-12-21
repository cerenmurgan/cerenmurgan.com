import type { CSSProperties } from "react";
import { assetUrl, imageSrcSet, mediaInfo, sizes as defaultSizes } from "~/lib/media";

interface ImageProps {
  src: string;
  /** what the image shows; "" when the text around it already says it */
  alt: string;
  /** how wide the image is on screen (see `sizes` in lib/media). Defaults to the whole column */
  sizes?: string;
  /** When the image loads. Default "lazy": when it comes near the screen.
      "first": a large image near the top of the page, loaded at once.
      "eager": a small thing that must be there at once (a logo, a mark); always the original file. */
  load?: "lazy" | "first" | "eager";
  className?: string;
  style?: CSSProperties;
}

/** Every image on the site. It knows its file's width and height (so the page doesn't jump while it loads),
    loads lazily unless told otherwise, and a lazy image offers the browser Cloudinary's sizes when they are on. */
export function Image({ src, alt, sizes, load = "lazy", className, style }: ImageProps) {
  const info = mediaInfo(src);
  const srcSet = load === "eager" ? undefined : imageSrcSet(src);
  return (
    <img
      src={assetUrl(src)}
      srcSet={srcSet}
      sizes={srcSet ? (sizes ?? defaultSizes()) : undefined}
      width={info?.width}
      height={info?.height}
      alt={alt}
      loading={load === "lazy" ? "lazy" : "eager"}
      decoding="async"
      className={className}
      style={style}
    />
  );
}
