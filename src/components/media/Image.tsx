import type { CSSProperties } from "react";
import { imageSrcSet, mediaInfo, sizes as defaultSizes } from "~/lib/media";

interface ImageProps {
  src: string;
  /** what the image shows; "" when the text around it already says it */
  alt: string;
  /** how wide the image is on screen (see `sizes` in lib/media). Defaults to the whole column */
  sizes?: string;
  /** "eager": an image that is on screen when the page opens. "high": that, and ahead of everything else. Default: lazy */
  load?: "lazy" | "eager" | "high";
  className?: string;
  style?: CSSProperties;
}

/** Every image on the site. It knows its file's width and height (so the page doesn't jump while it loads),
    loads lazily unless told otherwise, and offers the browser Cloudinary's sizes when they are on. */
export function Image({ src, alt, sizes, load = "lazy", className, style }: ImageProps) {
  const info = mediaInfo(src);
  const srcSet = imageSrcSet(src);
  return (
    <img
      src={src}
      srcSet={srcSet}
      sizes={srcSet ? (sizes ?? defaultSizes()) : undefined}
      width={info?.width}
      height={info?.height}
      alt={alt}
      loading={load === "lazy" ? "lazy" : "eager"}
      fetchPriority={load === "high" ? "high" : undefined}
      decoding="async"
      className={className}
      style={style}
    />
  );
}
