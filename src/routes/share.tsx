import { site } from "~/content/site";
import { works } from "~/content/works";
import { assetUrl } from "~/lib/media";
import styles from "./share.module.css";

export const meta = () => [{ title: `Share images and icons | ${site.name}` }, { name: "robots", content: "noindex" }];
export const handle = { hasNoFooter: true };

/** The share images (what a link to the site shows in LinkedIn, Slack, Messages) and the site's icons, drawn at their
    real sizes. This page is not linked from the site. `_resources/tools/make-site-images.js` photographs each piece
    and saves it as a file; run it after adding a work or changing a card's color or logo (Ceren, Dec 21).
    Share images are 1200 x 600. Home: her drawing and her name, in pink. A work: its Home card, logo on its color. */
export default function Share() {
  const avatar = assetUrl("/assets/avatar.png");
  return (
    <div className={styles.sheet}>
      <figure>
        <div data-share="home" className={`${styles.image} ${styles.home}`}>
          <img src={avatar} alt="" />
          <p>{site.name}</p>
        </div>
        <figcaption className="type-caption text-weak">Home, and any page without its own image</figcaption>
      </figure>
      {works.map((work) => (
        <figure key={work.id}>
          <div
            data-share={work.id}
            className={`${styles.image} ${styles.work}`}
            style={{ "--card-bg": work.card.bg, "--logo-width": work.card.logoWidth } as React.CSSProperties}
          >
            <img src={assetUrl(work.card.logo)} alt="" className={work.card.logoIsWhite ? undefined : styles.whiten} />
          </div>
          <figcaption className="type-caption text-weak">{work.name}</figcaption>
        </figure>
      ))}
      {ICONS.map(([name, size, isPadded, use]) => (
        <figure key={name}>
          <div
            data-icon={name}
            className={`${styles.icon} ${isPadded ? styles.padded : ""}`}
            style={{ "--size": size + "px" } as React.CSSProperties}
          >
            <img src={avatar} alt="" />
          </div>
          <figcaption className="type-caption text-weak">
            {name} · {size} px · {use}
          </figcaption>
        </figure>
      ))}
    </div>
  );
}

/** name, size, with padding on all sides, where it is used */
const ICONS = [
  ["favicon-32", 32, false, "the browser tab (favicon.ico)"],
  ["favicon-96", 96, false, "the browser tab, sharp screens"],
  ["apple-touch-icon", 180, true, "the home screen of an iPhone or iPad"],
  ["icon-192", 192, true, "the home screen on Android"],
  ["icon-512", 512, true, "the home screen on Android, large"],
] as const;
