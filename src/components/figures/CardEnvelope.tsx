import { Image } from "~/components/media/Image";
import { sizes } from "~/lib/media";
import styles from "./CardEnvelope.module.css";

/** A business card, front over back, beside its envelope; both columns exactly the same height (Ceren, Dec 16). */
export function CardEnvelope({ cards, envelope, alt }: { cards: string[]; envelope: string; alt: string }) {
  return (
    <div className={styles.wrap}>
      <div className={styles.pair}>
        <div className={styles.cards}>
          {cards.map((src, i) => (
            <Image key={src} src={src} alt={i ? "" : alt} sizes={sizes(0.28)} />
          ))}
        </div>
        <Image src={envelope} alt="" sizes={sizes(0.72)} />
      </div>
    </div>
  );
}
