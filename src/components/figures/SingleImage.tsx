import { Image } from "~/components/media/Image";
import { cx } from "~/lib/hooks";
import styles from "./SingleImage.module.css";

interface Props {
  frame: "bleed" | "padded" | "plain";
  tall?: boolean;
  src: string;
  alt: string;
  first?: boolean;
}

/** One image. bleed: edge to edge in its card. padded: centred on a white card with whitespace. plain: straight on the page. */
export function SingleImage({ frame, tall, src, alt, first }: Props) {
  if (frame === "padded")
    return (
      <div className={`${styles.padded} surface rounded-lg shadow-card`}>
        <Image src={src} alt={alt} />
      </div>
    );
  return (
    <Image
      src={src}
      alt={alt}
      load={first ? "first" : "lazy"}
      className={cx(styles.full, frame === "bleed" ? "surface rounded-lg shadow-card" : tall && styles.tall)}
    />
  );
}
