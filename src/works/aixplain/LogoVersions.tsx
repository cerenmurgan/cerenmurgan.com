import { Image } from "~/components/media/Image";
import { cx } from "~/lib/hooks";
import { sizes } from "~/lib/media";
import styles from "./LogoVersions.module.css";

const VERSIONS = [
  { name: "Dark", ground: "light" },
  { name: "Common", ground: "light" },
  { name: "Light", ground: "dark" },
  { name: "Line", ground: "dark" },
] as const;

/** The logo and the brandmark, each in its four versions on the ground it is made for. */
export function LogoVersions() {
  return (
    <ul className="columns-2 md:columns-4 gap-3">
      {(["logo", "brandmark"] as const).flatMap((mark) =>
        VERSIONS.map((version) => (
          <li
            key={mark + version.name}
            className={cx(
              styles.tile,
              styles[version.ground],
              styles[mark],
              "rounded-lg shadow-card type-caption weight-medium",
            )}
          >
            <span aria-hidden="true">{version.name}</span>
            <Image
              src={`/assets/aix/v-${mark}-${version.name.toLowerCase()}.png`}
              alt={`aiXplain ${mark}, ${version.name.toLowerCase()} version`}
              sizes={sizes({ base: 1 / 2, md: 1 / 4 })}
            />
          </li>
        )),
      )}
    </ul>
  );
}
