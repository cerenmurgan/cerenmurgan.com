import { Caption } from "~/components/figures/Figure";
import { PostCarousel, PostImage, Stage } from "~/components/figures/Posts";
import { mediaInfo } from "~/lib/media";
import { letter } from "./letter";
import styles from "./LoveLetter.module.css";

const L = "/assets/aix/launch/";
const account = { name: "aiXplain", avatar: "/assets/aix/social/avatar.png" };
const slides = [2, 3, 4, 5, 6, 7].map((n) => `${L}car-${n}.jpg`);

/* height / width of each piece: the columns are sized from these, so the letter is exactly as tall as
   the poem plus the carousel plus one gap (Ceren, Dec 16) */
const shape = (src: string) => {
  const info = mediaInfo(src)!;
  return info.height / info.width;
};
const ratios = {
  "--letter": shape(L + "letter.jpg"),
  "--poem": shape(L + "poem-light.jpg"),
  "--carousel": shape(slides[0]),
} as React.CSSProperties;

/** The Studio launch on one stage: the love letter leads, large enough to read at a glance; the Valentine's poem and
    the launch carousel sit beside it. The letter can also be read as text. */
export function LoveLetter() {
  return (
    <figure>
      <Stage className={styles.stage}>
        <div className={styles.row} style={ratios}>
          <PostImage bare account={account} src={L + "letter.jpg"} alt="The love letter: Dear Agent Builder" />
          <div className={styles.side}>
            <PostImage bare account={account} src={L + "poem-light.jpg"} alt="A Valentine's poem" />
            <PostCarousel bare account={account} slides={slides} label="What makes aiXplain Studio different" />
          </div>
        </div>
      </Stage>
      <Caption>
        The Studio launch: a love letter to agent builders, with the Valentine's poem and the launch carousel beside it.
      </Caption>
      <details className={`${styles.letter} type-small`}>
        <summary className="link">Read the love letter</summary>
        <div className="surface rounded-lg type-body">{letter}</div>
      </details>
    </figure>
  );
}
