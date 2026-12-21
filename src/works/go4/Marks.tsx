import { Image } from "~/components/media/Image";
import { MarkPair, MarkTile } from "~/components/figures/MarkTile";
import { sizes } from "~/lib/media";
import { GO4_LOGO } from "./artwork";
import styles from "./Marks.module.css";

const BG = "#212325"; // the studio's near-black

/** GO4's pair (Dec 16). The logo: G and O roll in, the 4 springs up. The owner: the drawing rises into the pose. */
export function Marks() {
  return (
    <MarkPair>
      <MarkTile
        bg={BG}
        className={styles.logo}
        label="The GO4 logo: the G and the O roll in, then the electric green 4 springs up"
      >
        <svg viewBox="430 1165 3200 1671" aria-hidden="true">
          {/* the fade-out runs on the whole logo as one unit, so the G and O never show their overlap while fading */}
          <g className={styles.fade}>
            <path className={styles.g} d={GO4_LOGO.g} fill="#fff" fillRule="evenodd" />
            <path className={styles.o} d={GO4_LOGO.o} fill="#fff" fillRule="evenodd" />
            <path className={styles.four} d={GO4_LOGO.four} fill="#BFFF23" />
          </g>
        </svg>
      </MarkTile>
      <MarkTile
        bg={BG}
        className={styles.pose}
        label="The illustration of the studio's owner rises into the scorpion pose"
      >
        <Image src="/assets/go4/pose.png" alt="" load="eager" sizes={sizes({ base: 1, md: 1 / 2 })} />
      </MarkTile>
    </MarkPair>
  );
}
