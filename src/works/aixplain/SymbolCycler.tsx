import { useRef } from "react";
import { Image } from "~/components/media/Image";
import { MarkPair, MarkTile } from "~/components/figures/MarkTile";
import { cx, useCycler } from "~/lib/hooks";
import { sizes } from "~/lib/media";
import { DARK, legacySymbols, newSymbols } from "./symbols";
import styles from "./SymbolCycler.module.css";

const HOLD = 2600;
const half = sizes({ base: 1, md: 1 / 2 });

/** aiXplain's pair: the legacy symbols and the new ones, each tile showing its family one symbol at a time.
    The two tiles are half a beat apart. A click steps a tile forward. */
export function SymbolCycler() {
  const legacyTile = useRef<HTMLDivElement>(null),
    newTile = useRef<HTMLDivElement>(null);
  const legacy = useCycler(legacyTile, legacySymbols.length, HOLD, 900);
  const fresh = useCycler(newTile, newSymbols.length, HOLD, 900, HOLD / 2);
  return (
    <MarkPair>
      <MarkTile
        ref={legacyTile}
        bg={DARK}
        className={styles.legacy}
        label={`The legacy product symbols: ${legacySymbols.map((s) => s.name).join(", ")}`}
        name={legacySymbols[legacy.at].name}
        tag="Legacy family"
        onClick={legacy.next}
      >
        {legacySymbols.map((symbol, i) => (
          <Image
            key={symbol.file}
            src={symbol.src}
            alt=""
            load="eager"
            sizes={half}
            className={cx(i === legacy.at && styles.on, i === legacy.leaving && styles.off)}
          />
        ))}
      </MarkTile>
      <MarkTile
        ref={newTile}
        bg={DARK}
        className={styles.new}
        label={`The new product symbols: ${newSymbols.map((s) => s.name).join(", ")}`}
        name={newSymbols[fresh.at].name}
        tag="New family"
        onClick={fresh.next}
      >
        {newSymbols.map((symbol, i) => (
          <div
            key={symbol.file}
            className={cx(styles.symbol, i === fresh.at && styles.on, i === fresh.leaving && styles.off)}
            style={{ "--top": symbol.top, "--height": symbol.height } as React.CSSProperties}
          >
            {/* the symbol is cut into its eight bars, so each bar can drop in by itself */}
            {Array.from({ length: 8 }, (_, bar) => (
              <span key={bar} style={{ "--bar": bar, "--from": bar % 2 ? "55%" : "-55%" } as React.CSSProperties}>
                <Image src={symbol.src} alt="" load="eager" sizes={half} />
              </span>
            ))}
          </div>
        ))}
      </MarkTile>
    </MarkPair>
  );
}
