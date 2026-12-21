// aiXplain's colors, as shown in the Identity chapter: the rows of its color block.
import type { ColorRow } from "~/content/types.ts";

const generic = [
  { name: "Dark", hex: "#364049" },
  { name: "Common", hex: "#7B8C9D" },
  { name: "Light", hex: "#FFFFFF" },
];
const brand = [
  {
    name: "Green",
    hex: "#17CF54",
    details: [
      { label: "Product", value: "Discover" },
      { label: "Asset", value: "Model" },
    ],
  },
  {
    name: "Turquoise",
    hex: "#00BBCC",
    details: [
      { label: "Product", value: "AutoMode" },
      { label: "Asset", value: "Model (AutoMode)" },
    ],
  },
  { name: "Blue", hex: "#5C7CFF", details: [{ label: "Asset", value: "Dataset" }] },
  {
    name: "Violet",
    hex: "#A164F7",
    details: [
      { label: "Product", value: "Design" },
      { label: "Asset", value: "Pipeline" },
    ],
  },
  {
    name: "Pink",
    hex: "#EF4EA3",
    details: [
      { label: "Product", value: "FineTune" },
      { label: "Asset", value: "Model (FineTune)" },
    ],
  },
  { name: "Coral", hex: "#FF5C5C", details: [{ label: "Asset", value: "Metric" }] },
  {
    name: "Orange",
    hex: "#F99848",
    details: [
      { label: "Product", value: "Benchmark" },
      { label: "Asset", value: "Benchmark" },
    ],
  },
  { name: "Yellow", hex: "#D0BC25", details: [{ label: "Asset", value: "Corpus" }] },
];
const scale = ["#1C2126", "#364049", "#52616F", "#7B8C9D", "#B6BFC9", "#EAEDF0", "#FFFFFF"];

/* The eight lead, each with its jobs; the second line runs right to left, so they read as one loop (Ceren, Dec 16).
   Then the generic set (the colors of the logo versions) with the gradient, the brand's most used color element.
   Then the neutrals as one scale, dark to light. Order: Ceren, Dec 21. */
export const rows: ColorRow[] = [
  { colors: brand, columns: 4, isLooped: true, labels: "white" },
  {
    colors: [
      ...generic,
      { name: "Gradient", gradient: brand.map((color) => color.hex), gradientTo: "right", label: "white" },
    ],
    isPushed: true,
  },
  { colors: scale.map((hex) => ({ hex })), isPushed: true },
];
