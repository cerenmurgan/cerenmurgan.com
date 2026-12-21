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
  };
  /** the slides shown on the featured (first) card */
  showcase?: { bg: string; slides: string[] };
}

export interface Picture {
  src: string;
  alt: string;
}

export interface Swatch {
  hex: string;
  name?: string;
  /** the words on this color are white, whatever its lightness (otherwise: white on dark colors, dark on light ones) */
  white?: boolean;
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
  /** one image. bleed: edge to edge in its card. padded: centred on a white card with whitespace.
      plain: straight on the page, no card (tall: a tall piece, kept within the screen's height) */
  (
    | { kind: "image"; frame: "bleed" | "padded" | "plain"; tall?: boolean; src: string; alt: string }
    /** rows of boxes with equal heights */
    | { kind: "boxes"; rows: Box[][] }
    /** equal columns. set: a set of small pieces (social posts). padded: white cards with whitespace.
      cards: each piece on a card in its own color, name under it. pairs: stays two a row on phones */
    | { kind: "grid"; columns: number; style?: "set" | "padded" | "cards" | "pairs"; items: GridItem[] }
    /** square tiles (logo versions, app icons). wide: a square and a tile twice as wide */
    | { kind: "tiles"; layout?: "wide"; tiles: (Picture & { bg: string; pad?: string; bleed?: boolean })[] }
    | {
        kind: "swatches";
        main: Swatch[];
        scale?: Swatch[];
        helpers?: Swatch[];
        gradients?: { name: string; from: string; to: string }[];
      }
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
  colophon?: { label: string; text: string }[];
}

export interface Story {
  hero: { title: string; lede: string; meta: { label: string; value: string[] }[] };
  /** figures between the hero and the first chapter */
  opener: Figure[];
  chapters: Chapter[];
  /** one line at the end of the page */
  credit?: string;
}
