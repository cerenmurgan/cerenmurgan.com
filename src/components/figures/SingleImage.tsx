import { Image } from "~/components/media/Image";
import { cx } from "~/lib/hooks";
import styles from "./SingleImage.module.css";

interface Props {
  frame: "bleed" | "padded";
  src: string;
  alt: string;
  /** padded: the card's color (white if not given). A piece with white in it goes on the brand's dark */
  bg?: string;
  /** padded: the image's width in percent of the column, from 640px (it fills the card inside its padding if not given) */
  width?: number;
  /** padded: the smaller padding of a stage, for a wide piece that needs its size (Ceren, Dec 21) */
  isTight?: boolean;
  /** the figure is near the top of the page, so the image loads at once */
  first?: boolean;
}

/** One image, always on a ground of its own; nothing sits straight on the page grey (Ceren, Dec 21).
    bleed: the image is the card, edge to edge. padded: the image sits on a card with whitespace on all four sides. */
export function SingleImage({ frame, src, alt, bg, width, isTight, first }: Props) {
  if (frame === "padded")
    return (
      <div
        className={cx(styles.padded, isTight && styles.tight, "rounded-lg shadow-card")}
        style={{ background: bg ?? "var(--color-surface)", "--width": width } as React.CSSProperties}
      >
        <Image src={src} alt={alt} load={first ? "first" : "lazy"} />
      </div>
    );
  return (
    <Image
      src={src}
      alt={alt}
      load={first ? "first" : "lazy"}
      className={`${styles.full} surface rounded-lg shadow-card`}
    />
  );
}
