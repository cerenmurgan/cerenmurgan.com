import { Image } from "~/components/media/Image";
import type { Picture } from "~/content/types";
import { cx } from "~/lib/hooks";
import { sizes } from "~/lib/media";
import styles from "./Tiles.module.css";
import { ownPadding, strip } from "./strip";

interface Props {
  layout?: "wide";
  tiles: (Picture & { bg: string; pad?: string; bleed?: boolean })[];
}

/** Tiles: marks on cards of their own color, one group. Three square tiles a row; "wide" is a square and a tile twice
    as wide. On phones three or more tiles are one strip to swipe (see strip.ts). */
export function Tiles({ layout, tiles }: Props) {
  const swipe = strip(layout === "wide" ? [] : tiles.map(() => 1));
  return (
    <div className={cx(styles.tiles, layout === "wide" && styles.wide, swipe.row.className)} style={swipe.row.style}>
      {tiles.map((tile, i) => (
        <Image
          key={tile.src}
          src={tile.src}
          alt={tile.alt}
          sizes={sizes({ base: 1, sm: 1 / 2, md: 1 / 3 })}
          style={{ background: tile.bg, padding: tile.bleed ? 0 : ownPadding(tile.pad), ...swipe.piece(i) }}
        />
      ))}
    </div>
  );
}
