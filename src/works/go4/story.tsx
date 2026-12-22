// GO4: the content of the case study. Text, figures and their order.
import type { Story } from "~/content/types";
import { Marks } from "./Marks";

export const story: Story = {
  hero: {
    title: "When performance speaks.",
    lede: "GO4, short for GO4Pilates, is a Pilates and workout studio. The identity sets one electric lime against a near-black ground and puts a hand drawing of the studio's owner, Gulcin Ozbay, inside the logo. I also designed its social media posts. The identity is still in use today.",
    meta: [
      { label: "Role", value: ["Brand Designer"] },
      { label: "Years", value: ["2020–2022"] },
      { label: "Scope", value: ["Identity, illustration, social media"] },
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
      title: "A dark ground and one electric lime.",
      text: "The palette had to show performance and energy, so we built it on contrast: a near-black ground, white for the name and one electric lime, used first on the 4. The typefaces are Metropolis and Barlow Condensed.",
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
          caption: "Electric lime for energy, with near-black and white for everything else.",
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
      text: "The figure is the studio's owner, Gulcin Ozbay. I drew her by hand in the scorpion pose, in greys with an electric lime top so she shares the logo's palette, and she sits inside its O.",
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
      title: "Two grounds for every post.",
      text: "I designed every post on one of two grounds. Benefit and motivation posts are near-black, with the key words in electric lime. Quotes and members' messages are electric lime: each quote sits in a speech bubble, and each message closes on the logo.",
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
