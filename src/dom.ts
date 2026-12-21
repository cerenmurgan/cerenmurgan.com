// The page's fixed elements and the reduced-motion setting.

export const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
export const app = document.getElementById("app"), pill = document.getElementById("pill"), wWork = document.getElementById("wWork") as HTMLAnchorElement, wSec = document.getElementById("wSec"), wSep = pill.querySelector<HTMLElement>(".w-sep"), secMenu = document.getElementById("secMenu");
