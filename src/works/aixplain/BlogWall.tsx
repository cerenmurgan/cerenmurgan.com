import { Image } from "~/components/media/Image";
import { sizes } from "~/lib/media";
import styles from "./Walls.module.css";

/** A wall of blog covers on the dark stage, in brand color order: two rows of four from 768px;
    on smaller screens two columns, cut after two and a half rows with a fade into the stage. */
export function BlogWall() {
  return (
    <div className={styles.wall}>
      <div className={`${styles.blog} rounded-xl clip`} role="img" aria-label="A wall of aiXplain blog covers">
        {Array.from({ length: 8 }, (_, i) => (
          <Image
            key={i}
            src={`/assets/aix/social/blog-${i + 1}.jpg`}
            alt=""
            sizes={sizes({ base: 1 / 2, md: 1 / 4 })}
          />
        ))}
      </div>
    </div>
  );
}
