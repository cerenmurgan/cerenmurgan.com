import type { Figure as FigureData } from "~/content/types";
import { Banners } from "./Banners";
import { BeforeAfter } from "./BeforeAfter";
import { Boxes } from "./Boxes";
import { Browser } from "./Browser";
import { CardEnvelope } from "./CardEnvelope";
import { Fades } from "./Fades";
import { IconGrid } from "./IconGrid";
import { ImageGrid } from "./ImageGrid";
import { Phones } from "./Phones";
import { Posts } from "./Posts";
import { Row } from "./Row";
import { SingleImage } from "./SingleImage";
import { Specimens } from "./Specimens";
import { Swatches } from "./Swatches";
import { SymbolRows } from "./SymbolRows";
import { Tiles } from "./Tiles";
import { VideoWithImages } from "./VideoWithImages";

function body(figure: FigureData, first?: boolean) {
  switch (figure.kind) {
    case "image":
      return <SingleImage {...figure} first={first} />;
    case "boxes":
      return <Boxes {...figure} />;
    case "grid":
      return <ImageGrid {...figure} />;
    case "tiles":
      return <Tiles {...figure} />;
    case "swatches":
      return <Swatches {...figure} />;
    case "specimens":
      return <Specimens {...figure} />;
    case "browser":
      return <Browser {...figure} />;
    case "row":
      return <Row {...figure} />;
    case "fades":
      return <Fades {...figure} />;
    case "banners":
      return <Banners {...figure} />;
    case "symbolRows":
      return <SymbolRows {...figure} />;
    case "phones":
      return <Phones {...figure} />;
    case "posts":
      return <Posts {...figure} />;
    case "videoWithImages":
      return <VideoWithImages {...figure} />;
    case "cardEnvelope":
      return <CardEnvelope {...figure} />;
    case "iconGrid":
      return <IconGrid {...figure} />;
    case "beforeAfter":
      return <BeforeAfter {...figure} />;
    case "custom":
      return figure.node;
  }
}

/** One figure of a story: the piece, and its caption under it. `first`: the figure is near the top of the page, so its image loads at once. */
export function Figure({ figure, first }: { figure: FigureData; first?: boolean }) {
  if (figure.kind === "custom" && figure.bare) return figure.node;
  return (
    <figure>
      {body(figure, first)}
      {figure.caption && <Caption>{figure.caption}</Caption>}
    </figure>
  );
}

/** The caption under a figure. */
export function Caption({ children }: { children: React.ReactNode }) {
  return <figcaption className="type-small text-weak mt-3">{children}</figcaption>;
}

/** A list of figures, one under the other. `opener`: the list right under a page's hero. */
export function Figures({
  figures,
  className,
  opener,
}: {
  figures: FigureData[];
  className?: string;
  opener?: boolean;
}) {
  return (
    <div className={`stack ${className ?? ""}`} style={{ gap: "var(--figure-gap)" }}>
      {figures.map((figure, i) => (
        <Figure key={i} figure={figure} first={opener && i === 0} />
      ))}
    </div>
  );
}
