// GO4: the content of the case study. Text, figures and their order.
import type { Story } from "~/content/types";
import { Marks } from "./Marks";

export const story: Story = {
  hero: {
    title: "Performance and energy, one studio.",
    lede: "GO4, short for GO4Pilates, is a Pilates studio. Its colors had to carry performance and energy, and its face is the studio's owner, Gulcin Ozbay, whom I drew by hand.",
    meta: [
      { label: "Role", value: ["Brand Designer"] },
      { label: "Years", value: ["2020–2022"] },
      { label: "Scope", value: ["Identity, illustration"] },
    ],
  },
  opener: [
    {
      kind: "image",
      frame: "bleed",
      src: "/assets/go4/opener.jpg",
      alt: "The GO4 logo above Pilates + Workout Studio, on near-black",
    },
    { kind: "custom", node: <Marks /> },
  ],
  chapters: [
    {
      name: "Identity",
      slug: "identity",
      title: "A dark ground, one electric green.",
      text: "The colors show performance and energy: a near-black ground, white for the name, and electric green for the 4.",
      figures: [
        {
          kind: "boxes",
          rows: [
            [
              { src: "/assets/go4/logo-short-dark.jpg", alt: "The GO4 logo on near-black", ratio: 1, bg: "#212325" },
              {
                src: "/assets/go4/logo-long.png",
                alt: "The full GO4 Pilates + Workout Studio logo on near-black",
                ratio: 2.4,
                bg: "#212325",
                pad: "7% 19%",
              },
            ],
          ],
          caption: "The logo, and the full name.",
        },
        {
          kind: "colors",
          rows: [
            {
              colors: [
                { name: "Electric lime", hex: "#BFFF23" },
                { name: "Dark", hex: "#212325" },
                { name: "Light", hex: "#FFFFFF" },
              ],
            },
          ],
          caption: "Electric green for energy; near-black and white for everything else.",
        },
        {
          kind: "specimens",
          rows: [
            [
              {
                src: "/assets/go4/specimen-metropolis.png",
                alt: "Metropolis specimen: ExtraBold, SemiBold, Regular and Light",
              },
            ],
            [{ src: "/assets/go4/specimen-barlowc.png", alt: "Barlow Condensed specimen, Medium" }],
          ],
          caption: "Metropolis and Barlow Condensed.",
        },
      ],
    },
    {
      name: "Illustration",
      slug: "illustration",
      title: "The owner, drawn by hand.",
      text: "The woman in the illustration is the studio's owner, Gulcin Ozbay, and I drew her by hand in the scorpion pose. She is drawn in greys with an electric green top, so she belongs to the logo's colors, and she sits inside its O.",
      figures: [
        {
          kind: "boxes",
          rows: [
            [
              {
                src: "/assets/go4/logo-illustration.jpg",
                alt: "The GO4 logo with the illustration of the owner in the O, above Pilates + Workout Studio, on near-black",
                ratio: 1,
                bg: "#212325",
              },
              {
                src: "/assets/go4/poster.jpg",
                alt: "The GO4 logo above the full illustration, on near-black",
                ratio: 0.6364,
                bg: "#212325",
              },
            ],
          ],
          caption: "The drawing inside the logo's O, and the drawing under the logo.",
        },
      ],
    },
    {
      name: "Social",
      slug: "social",
      title: "Two grounds, every post.",
      text: "The posts keep to the two grounds. Near-black carries the benefits of Pilates, with the words that matter in electric green, and the motivation posts. Electric green carries the quotes, each in a speech bubble, and the messages from members, which close on the logo.",
      figures: [
        {
          kind: "grid",
          columns: 3,
          groups: [3, 3, 2],
          items: [
            {
              src: "/assets/go4/social/fayda-1.jpg",
              alt: "Post: with regular work, Pilates strengthens the body and gives flexibility and endurance",
            },
            {
              src: "/assets/go4/social/fayda-3.jpg",
              alt: "Post: Pilates in pregnancy eases pain and speeds recovery after birth",
            },
            {
              src: "/assets/go4/social/fayda-4.jpg",
              alt: "Post: Pilates raises flexibility, strength and balance and prevents injuries",
            },
            { src: "/assets/go4/social/ilham-1.jpg", alt: "Quote post: Usain Bolt" },
            { src: "/assets/go4/social/ilham-2.jpg", alt: "Quote post: Joseph Pilates" },
            { src: "/assets/go4/social/ilham-muhammed-ali.jpg", alt: "Quote post: Muhammad Ali" },
            { src: "/assets/go4/social/motivasyon-1.jpg", alt: "Post: Stop. Breathe. And start!" },
            {
              src: "/assets/go4/social/ovgu-1.jpg",
              alt: "A member's message across two slides, ending on the GO4 Pilates logo",
              span: 2,
            },
          ],
          caption:
            "Benefits, quotes, a motivation post and a member's message across two slides. In Turkish, as they ran.",
        },
      ],
    },
  ],
  tools: "Sketch, Procreate",
  credit: "Identity in collaboration with Ozan.",
};
