import { Image } from "~/components/media/Image";
import type { Picture } from "~/content/types";
import { cx } from "~/lib/hooks";
import { sizes } from "~/lib/media";
import styles from "./Tiles.module.css";

interface Props {
  layout?: "wide";
  tiles: (Picture & { bg: string; pad?: string; bleed?: boolean })[];
}

/** Tiles: marks on cards of their own color. Three square tiles a row; "wide" is a square and a tile twice as wide. */
export function Tiles({ layout, tiles }: Props) {
  return (
    <div className={cx(styles.tiles, layout === "wide" && styles.wide)}>
      {tiles.map((tile) => (
        <Image
          key={tile.src}
          src={tile.src}
          alt={tile.alt}
          sizes={sizes({ base: 1, sm: 1 / 2, md: 1 / 3 })}
          style={{ background: tile.bg, padding: tile.bleed ? 0 : tile.pad }}
        />
      ))}
    </div>
  );
}
