import { Image } from "~/components/media/Image";
import type { Picture } from "~/content/types";
import { sizes } from "~/lib/media";

/** Type specimens. Always images, white type on the brand's dark, rendered from the real font files (Ceren's rule).
    Each row is one image, or two side by side from 768px. */
export function Specimens({ rows }: { rows: Picture[][] }) {
  return (
    <div className="stack gap-2">
      {rows.map((row, i) =>
        row.length === 1 ? (
          <Image key={i} {...row[0]} className="rounded-xl" />
        ) : (
          <div key={i} className={`columns-1 md:columns-${row.length} gap-2`}>
            {row.map((spec) => (
              <Image key={spec.src} {...spec} sizes={sizes({ base: 1, md: 1 / row.length })} className="rounded-xl" />
            ))}
          </div>
        ),
      )}
    </div>
  );
}
