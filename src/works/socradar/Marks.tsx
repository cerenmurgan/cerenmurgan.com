import { useRef } from "react";
import { Image } from "~/components/media/Image";
import { MarkPair, MarkTile } from "~/components/figures/MarkTile";
import { cx, useCycler } from "~/lib/hooks";
import { sizes } from "~/lib/media";
import { SOC_RADAR } from "./artwork";
import styles from "./Marks.module.css";

const BG = "#1B1B2A"; // SOCRadar navy
const PRODUCTS = [
  { id: "threatfusion", name: "ThreatFusion", full: "Cyber Threat Intelligence" },
  { id: "riskprime", name: "RiskPrime", full: "Digital Risk Protection" },
  { id: "attackmapper", name: "AttackMapper", full: "Attack Surface Management" },
];

/** SOCRadar's pair (Dec 16). The radar: the O of the logo sends its two arcs out, inner then outer.
    The products: the sign changes from ThreatFusion to RiskPrime to AttackMapper. A click steps to the next one. */
export function Marks() {
  const tile = useRef<HTMLDivElement>(null);
  const { at, leaving, next } = useCycler(tile, PRODUCTS.length, 2400, 450);
  return (
    <MarkPair>
      <MarkTile bg={BG} className={styles.radar} label="The O of SOCRadar sends out its radar arcs, the inner pair, then the outer pair">
        <svg viewBox="0 0 1022 1240" aria-hidden="true">
          <path d={SOC_RADAR.o} fill="#fff" />
          <path className={styles.inner} d={SOC_RADAR["inner-top"]} fill="#FF5462" />
          <path className={styles.inner} d={SOC_RADAR["inner-bot"]} fill="#FF5462" />
          <path className={styles.outer} d={SOC_RADAR["outer-top"]} fill="#FF5462" />
          <path className={styles.outer} d={SOC_RADAR["outer-bot"]} fill="#FF5462" />
        </svg>
      </MarkTile>
      <MarkTile
          ref={tile}
          bg={BG}
          className={styles.products}
          label={`The product icons: ${PRODUCTS.map((p) => p.name).join(", ")}`}
          name={PRODUCTS[at].name}
          tag={PRODUCTS[at].full}
          onClick={next}
        >
          {PRODUCTS.map((p, i) => (
            <Image
              key={p.id}
              src={`/assets/soc/anim/glyph-${p.id}.png`}
              alt=""
              load="eager"
              sizes={sizes({ base: 1, md: 1 / 2 })}
              className={cx(i === at && styles.on, i === leaving && styles.off)}
            />
          ))}
      </MarkTile>
    </MarkPair>
  );
}
