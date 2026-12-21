import { Video } from "~/components/media/Video";
import styles from "./Browser.module.css";

interface Props {
  url: string;
  video: string;
  poster: string;
  alt: string;
  /** the recording's own ratio, as "width/height"; 16/10 if not given */
  ratio?: string;
  /** the color behind the recording while it loads */
  bg?: string;
}

/** A screen recording in a light browser frame (Ceren, Dec 16: white bar, quiet greys). Sites are never embedded live. */
export function Browser({ url, video, poster, alt, ratio, bg }: Props) {
  return (
    <div className={`${styles.browser} surface rounded-lg shadow-card clip`}>
      <div className={styles.bar} aria-hidden="true">
        <i />
        <i />
        <i />
        <span className="type-caption text-weak">{url}</span>
      </div>
      <Video
        src={video}
        poster={poster}
        label={alt}
        style={{ aspectRatio: ratio ?? "16 / 10", background: bg ?? "#fff" }}
      />
    </div>
  );
}
