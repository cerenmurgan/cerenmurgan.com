import { Image } from "~/components/media/Image";
import { Video } from "~/components/media/Video";
import type { Picture } from "~/content/types";
import { sizes } from "~/lib/media";
import styles from "./VideoWithImages.module.css";

interface Props {
  video: string;
  poster: string;
  alt: string;
  images: Picture[];
}

/** A square video beside three stacked banners. The left column is sized so the video and the banners end on the same line. */
export function VideoWithImages({ video, poster, alt, images }: Props) {
  return (
    <div className={styles.wrap}>
      <div className={styles.pair}>
        <Video src={video} poster={poster} label={alt} className="rounded-lg shadow-card" />
        <div className="stack gap-4">
          {images.map((image) => (
            <Image key={image.src} {...image} sizes={sizes({ base: 1, sm: 0.62 })} className="rounded-md shadow-card" />
          ))}
        </div>
      </div>
    </div>
  );
}
