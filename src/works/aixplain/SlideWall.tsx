import { Image } from "~/components/media/Image";
import { sizes } from "~/lib/media";
import styles from "./Walls.module.css";

const ROWS = [
  [
    "ext-16-divider-orange",
    "ext-06-thank-you",
    "ext-08-title-speaker",
    "ext-04-layout-singlerow-image-text",
    "ext-13-divider-violet",
  ],
  ["ext-12-divider-blue", "ext-01-quote", "ext-10-divider-green", "ext-07-general-rules", "ext-15-divider-red"],
];

/** The external deck: two rows of its slide templates, running off both sides of a light stage. */
export function SlideWall() {
  return (
    <div
      className={`${styles.slides} rounded-xl clip`}
      role="img"
      aria-label="External deck: a wall of its slide templates"
    >
      {ROWS.map((row) => (
        <div key={row[0]}>
          {row.map((file) => (
            <Image key={file} src={`/assets/aix/slides/${file}.jpg`} alt="" sizes={sizes(0.36)} />
          ))}
        </div>
      ))}
    </div>
  );
}
