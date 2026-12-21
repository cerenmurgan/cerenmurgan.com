import { Image } from "~/components/media/Image";
import type { Picture } from "~/content/types";
import { sizes } from "~/lib/media";

/** Wide banners, three a row from 640px, one a row on phones. */
export function Banners({ images }: { images: Picture[] }) {
  return (
    <div className="columns-1 sm:columns-3 gap-4">
      {images.map((image) => (
        <Image
          key={image.src}
          {...image}
          sizes={sizes({ base: 1, sm: 1 / 3 })}
          className="surface rounded-lg shadow-card"
        />
      ))}
    </div>
  );
}
