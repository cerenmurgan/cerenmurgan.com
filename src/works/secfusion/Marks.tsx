import { MarkPair, MarkTile } from "~/components/figures/MarkTile";
import { SF_CF, SF_MARK } from "./artwork";
import styles from "./Marks.module.css";

const BG = "#18191B"; // SecFusion's near-black

/** SecFusion's pair (Dec 15). The beacon sends its two signal waves; the c and the f slide in and click together. */
export function Marks() {
  return (
    <MarkPair>
      <MarkTile
        bg={BG}
        className={styles.beacon}
        label="The SecFusion beacon: the stem and head first, then the first and the second signal wave"
      >
        <svg viewBox="0 0 512 512" aria-hidden="true">
          <path d={SF_MARK.grey} fill="#797D86" />
          <path className={styles.wave1} d={SF_MARK.a1} fill="#FF2000" />
          <path className={styles.wave2} d={SF_MARK.a2} fill="#FF2000" />
        </svg>
      </MarkTile>
      <MarkTile
        bg={BG}
        className={styles.join}
        label="The c of sec and the f of fusion slide in from both sides at once and click together"
      >
        <svg viewBox="0 0 862 862" aria-hidden="true">
          <path className={styles.c} d={SF_CF.c} fill="#FF2000" />
          <path className={styles.f} d={SF_CF.f} fill="#797D86" />
        </svg>
      </MarkTile>
    </MarkPair>
  );
}
