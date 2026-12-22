import { site } from "~/content/site";
import { works } from "~/content/works";
import { assetUrl } from "~/lib/media";
import { SHARE_IMAGE } from "~/lib/meta";
import styles from "./share.module.css";

export const meta = () => [{ title: `Share images and icons | ${site.name}` }, { name: "robots", content: "noindex" }];
export const handle = { hasNoFooter: true };

/** The share images (what a link to the site shows in LinkedIn, Slack, Messages) and the site's icons, drawn at their
    real sizes. This page is not linked from the site. `_resources/tools/make-site-images.js` photographs each piece
    and saves it as a file; run it after adding a work or changing a card's color or logo (Ceren, Dec 21).
    Share images are 1200 x 600. Home: Ceren's own image, a file she made. A work: its Home card, logo on its color. */
export default function Share() {
  const avatar = assetUrl("/assets/avatar.svg"); // her drawing as a vector, so it is sharp at every size
  return (
    <div className={styles.sheet}>
      {/* Home's image is Ceren's own file (Dec 21), shown here as it is. It is not photographed: the tool leaves it alone */}
      <figure>
        <img className={styles.image} src={assetUrl(SHARE_IMAGE.home)} alt="" />
        <figcaption className="type-caption text-weak">Home, and any page without its own image (her file)</figcaption>
      </figure>
      {works.map((work) => (
        <figure key={work.id}>
          <div
            data-share={work.id}
            className={`${styles.image} ${styles.work}`}
            style={{ "--card-bg": work.card.bg, "--logo-width": work.card.logoWidth } as React.CSSProperties}
          >
            <img
              src={assetUrl(work.card.logoLarge ?? work.card.logo)}
              alt=""
              className={work.card.logoIsWhite ? undefined : styles.whiten}
            />
          </div>
          <figcaption className="type-caption text-weak">{work.name}</figcaption>
        </figure>
      ))}
      {ICONS.map(([name, size, kind, use]) => (
        <figure key={name}>
          <div
            data-icon={name}
            data-bare={kind === "bare" || undefined}
            className={`${styles.icon} ${styles[kind]}`}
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

/** name, size, kind, where it is used.
    bare: the drawing alone, no background (the browser tab; Ceren, Dec 21). padded: on white, with padding on all sides. */
const ICONS = [
  ["favicon-32", 32, "bare", "the browser tab (favicon.ico)"],
  ["favicon-96", 96, "bare", "the browser tab, sharp screens"],
  ["apple-touch-icon", 180, "padded", "the home screen of an iPhone or iPad"],
  ["icon-192", 192, "padded", "the home screen on Android"],
  ["icon-512", 512, "padded", "the home screen on Android, large"],
] as const;
