import { Image } from "~/components/media/Image";
import { cx } from "~/lib/hooks";
import { legacySymbols, newSymbols } from "./symbols";
import styles from "./ProductMarks.module.css";

/** A product suite on a wide dark card (Ceren, Dec 16): each symbol over its name. The suite's name and one note sit
    under the card, on the page. One row from 768px; below that the symbols wrap, centred. */
export function ProductMarks({ suite, note }: { suite: "legacy" | "new"; note: string }) {
  const symbols = suite === "legacy" ? legacySymbols : newSymbols;
  const title = suite === "legacy" ? "Legacy product suite" : "New product suite";
  return (
    <>
      <div className={`${styles.card} rounded-xl`}>
        <ul
          className={cx(styles.row, styles[suite])}
          style={{ "--count": symbols.length } as React.CSSProperties}
          aria-label={title}
        >
          {symbols.map((symbol) => (
            <li key={symbol.file} className="type-small weight-medium">
              <Image src={symbol.src} alt="" sizes="152px" />
              {symbol.name}
            </li>
          ))}
        </ul>
      </div>
      <h3 className="type-small weight-medium mt-3">{title}</h3>
      <p className="type-small text-weak">{note}</p>
    </>
  );
}
