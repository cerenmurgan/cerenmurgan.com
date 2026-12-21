import { Image } from "~/components/media/Image";
import { sizes } from "~/lib/media";
import styles from "./SymbolRows.module.css";

interface Props {
  rows: { label: string; symbols: { src: string; name: string; scale: number }[] }[];
}

/** Sets of symbols, one white card per set (Ceren, Dec 16). Every symbol is centred in an equal column with its name under it;
    four columns in every card, so the sets line up card to card. `scale` evens out symbols drawn at different sizes. */
export function SymbolRows({ rows }: Props) {
  return (
    <div className="stack">
      {rows.map((row) => (
        <section key={row.label} className={`${styles.card} surface rounded-xl shadow-card`}>
          <h3 className="type-caption weight-regular text-weak">{row.label}</h3>
          <ul className="columns-4">
            {row.symbols.map((symbol) => (
              <li key={symbol.src} className={styles.symbol}>
                <Image
                  src={symbol.src}
                  alt=""
                  sizes={sizes(1 / 8)}
                  style={{ "--scale": symbol.scale } as React.CSSProperties}
                />
                <span className="type-caption text-weak">{symbol.name}</span>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
