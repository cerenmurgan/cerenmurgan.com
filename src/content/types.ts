// The shapes of the content: a work, its story, its chapters and every kind of figure.
import type { ReactNode } from "react";

/** A work: one card on Home and one case study page at /<id>. */
export interface Work {
  id: string;
  name: string;
  /** the one line inside the card */
  summary: string;
  /** shown in the card on hover, with the years */
  info: string;
  years: string;
  card: {
    bg: string;
    logo: string;
    /** the logo's width, in percent of the card's logo area */
    logoWidth: number;
    /** the logo file is already white; otherwise the card whitens it */
    logoIsWhite?: boolean;
    /** a larger file of the same logo, for the share image (the card's own file is enough for the card) */
    logoLarge?: string;
  };
  /** the slides shown on the featured (first) card */
  showcase?: { bg: string; slides: string[] };
}

export interface Picture {
  src: string;
  alt: string;
}

/** One color in a color row: a hex code, or a gradient. */
export type Color = {
  name?: string;
  /** more about the color, shown at the bottom of its cell */
  details?: { label: string; value: string }[];
  /** the label's color, when it should not follow the color's lightness (white on dark colors, dark on light ones) */
  label?: "dark" | "white";
} & (
  | { hex: string }
  /** the gradient's colors in order; it runs down unless gradientTo says "right". Two colors are shown as "A to B" */
  | { gradient: string[]; gradientTo?: "right" }
);

/** One row of a color block. See ColorRow in components/figures/Colors.tsx. */
export interface ColorRow {
  colors: Color[];
  /** how many cells sit side by side from 768px (default: all of them, in one line) */
  columns?: number;
  /** set apart from the row above by a larger margin */
  isPushed?: boolean;
  /** with more than one line, every second line runs right to left, so the colors read as one loop */
  isLooped?: boolean;
  /** the label color of every cell in the row; otherwise each follows its color's lightness */
  labels?: "dark" | "white";
}

/** One box in a row of boxes. `ratio` is width / height of the box; rows size their columns from it so heights match. */
export type Box = { ratio: number; bg: string; pad?: string } & (
  { src: string; alt: string } | { video: string; poster?: string; alt: string } | { images: Picture[] }
);

export interface GridItem extends Picture {
  /** a name and a detail line under the image */
  name?: string;
  detail?: string;
  /** with style "cards": the color of the card the image sits on */
  bg?: string;
  /** the item covers this many columns */
  span?: number;
}

export type Post = { label: string; slides: string[] } | Picture;

export type Figure = { caption?: string } &
  /** one image, always on a ground of its own. bleed: the image is the card, edge to edge.
      padded: on a card with whitespace on all sides; `bg` is the card's color (white if not given),
      `width` the image's width in percent of the column from 640px (it fills the card if not given),
      `isTight` the smaller padding of a stage */
  (
    | {
        kind: "image";
        frame: "bleed" | "padded";
        src: string;
        alt: string;
        bg?: string;
        width?: number;
        isTight?: boolean;
      }
    /** rows of boxes with equal heights. `groups`: how many rows each group takes, from the top (every row is its own
      group if not given). A group is one wrapping box; on phones a group of three or more is one strip to swipe.
      `isSeparate`: the boxes are separate pieces, not a group; on phones each runs edge to edge */
    | { kind: "boxes"; rows: Box[][]; groups?: number[]; isSeparate?: boolean }
    /** equal columns. set: a set of small pieces (social posts). padded: white cards with whitespace.
      cards: each piece on a card in its own color, name under it. pairs: stays two a row on phones.
      `groups`: how many items each group takes, in order (one group if not given); on phones a group of three or
      more that sits several a row is one strip to swipe */
    | {
        kind: "grid";
        columns: number;
        style?: "set" | "padded" | "cards" | "pairs";
        items: GridItem[];
        groups?: number[];
      }
    /** square tiles (logo versions, app icons). wide: a square and a tile twice as wide */
    | { kind: "tiles"; layout?: "wide"; tiles: (Picture & { bg: string; pad?: string; bleed?: boolean })[] }
    /** a brand's colors, row by row. The first row is tall by itself */
    | { kind: "colors"; rows: ColorRow[] }
    /** type specimens: always images. Each inner list is one row */
    | { kind: "specimens"; rows: Picture[][] }
    /** a screen recording in a light browser frame */
    | { kind: "browser"; url: string; video: string; poster: string; alt: string; ratio?: string; bg?: string }
    /** printed pages side by side, straight on the page */
    | { kind: "row"; columns?: string; images: Picture[] }
    /** documents side by side, each cross-fading through its pages */
    | { kind: "fades"; columns?: string; sets: { alt: string; pages: string[] }[] }
    /** wide banners, three a row */
    | { kind: "banners"; images: Picture[] }
    | { kind: "symbolRows"; rows: { label: string; symbols: { src: string; name: string; scale: number }[] }[] }
    /** phone screens that scroll through their pages */
    | { kind: "phones"; screens: Picture[] }
    /** social posts on a dark stage */
    | { kind: "posts"; account: { name: string; avatar: string }; posts: Post[] }
    /** a square video beside a stack of images, ending on the same line */
    | { kind: "videoWithImages"; video: string; poster: string; alt: string; images: Picture[] }
    | { kind: "cardEnvelope"; cards: string[]; envelope: string; alt: string }
    | { kind: "iconGrid"; icons: Picture[] }
    | { kind: "beforeAfter"; items: (Picture & { label: string; ratio: number })[] }
    /** a piece made for one work only (a mark animation, a wall). bare: the piece brings its own figure and caption */
    | { kind: "custom"; node: ReactNode; bare?: boolean }
  );

export interface Chapter {
  /** the word in the nav and the tag above the headline */
  name: string;
  /** the address of the chapter: /<work>#<slug> */
  slug: string;
  title: string;
  text?: string;
  figures: Figure[];
  stats?: { value: string; spoken?: string; label: string }[];
  after?: { title: string; text: string };
}

export interface Story {
  hero: { title: string; lede: string; meta: { label: string; value: string[] }[] };
  /** figures between the hero and the first chapter */
  opener: Figure[];
  chapters: Chapter[];
  /** the two lines at the end of the page, under the share card: what the work was made with, and who shares the credit */
  tools?: string;
  credit?: string;
}
