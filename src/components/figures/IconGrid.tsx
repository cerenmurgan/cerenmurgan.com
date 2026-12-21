import { Image } from "~/components/media/Image";
import type { Picture } from "~/content/types";
import { sizes } from "~/lib/media";
import styles from "./IconGrid.module.css";

/** Icon drawings, one per dark tile: seven a row, four a row below 768px. */
export function IconGrid({ icons }: { icons: Picture[] }) {
  return (
    <ul className={`${styles.icons} columns-4 md:columns-7`}>
      {icons.map((icon) => (
        <li key={icon.src}>
          <Image {...icon} sizes={sizes({ base: 1 / 4, md: 1 / 7 })} />
        </li>
      ))}
    </ul>
  );
}
