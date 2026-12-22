// The site as plain text, for AI tools and agents (Ceren, Dec 21): /llms.txt lists the site, and every work has a
// text version at /<work id>.md. Both are written at build time from the same content as the pages, so they follow
// every change by themselves. After a change of content, read the built files once to see they still read well.
import { site } from "~/content/site";
import type { Chapter, Figure, Story, Work } from "~/content/types";
import { works } from "~/content/works";

/** The words a figure carries: its caption, and the descriptions of its images. */
function figureWords(figure: Figure) {
  const shown: string[] = [];
  const walk = (value: unknown) => {
    if (!value || typeof value !== "object" || "$$typeof" in value) return; // skip drawn pieces (React elements)
    if (Array.isArray(value)) return value.forEach(walk);
    for (const [key, inner] of Object.entries(value)) {
      if (key === "alt" && typeof inner === "string" && inner && !shown.includes(inner)) shown.push(inner);
      else walk(inner);
    }
  };
  walk(figure);
  return { caption: figure.caption, shown };
}

function chapterText(chapter: Chapter, credit?: string) {
  const lines = [`## ${chapter.name}: ${chapter.title}`, ""];
  if (chapter.text) lines.push(chapter.text, "");
  for (const figure of chapter.figures) {
    const { caption, shown } = figureWords(figure);
    if (!caption && !shown.length) continue;
    lines.push(`- Figure: ${[caption, shown.length ? `Shows: ${shown.join("; ")}` : ""].filter(Boolean).join(" ")}`);
  }
  if (chapter.figures.length) lines.push("");
  if (chapter.stats) lines.push(...chapter.stats.map((stat) => `- ${stat.spoken ?? stat.value}: ${stat.label}`), "");
  if (chapter.after) lines.push(`${chapter.after.title}: ${chapter.after.text}`, "");
  const colophon = [...(chapter.colophon ?? []), ...(credit ? [{ label: "Credit", text: credit }] : [])];
  if (colophon.length) lines.push(...colophon.map((item) => `- ${item.label}: ${item.text}`), "");
  return lines;
}

/** One work as text: what its page says, in the same order. */
export function workText(work: Work, story: Story) {
  const last = story.chapters.length - 1;
  return [
    `# ${work.name}: ${story.hero.title}`,
    "",
    `A case study by ${site.name}, ${site.role.toLowerCase()}. ${work.summary}. ${work.info}, ${work.years}.`,
    "",
    story.hero.lede,
    "",
    ...story.hero.meta.map((item) => `- ${item.label}: ${item.value.join(" / ")}`),
    `- Page: ${site.url}/${work.id}`,
    "",
    ...story.chapters.flatMap((chapter, k) => chapterText(chapter, k === last ? story.credit : undefined)),
    `All work: ${site.url}/llms.txt`,
    "",
  ].join("\n");
}

/** /llms.txt: who she is, and where each work is, as pages and as text. */
export function siteText() {
  return [
    `# ${site.name}`,
    "",
    `> ${site.description}`,
    "",
    `This site is her portfolio: ${works.length} case studies. Each one has a plain-text version, listed below. To reach her: ${site.linkedin}`,
    "",
    "## Work",
    "",
    ...works.map(
      (work) => `- [${work.name}](${site.url}/${work.id}.md): ${work.summary}. ${work.info}, ${work.years}.`,
    ),
    "",
    "## Pages",
    "",
    `- [Home](${site.url}): all work`,
    ...works.map((work) => `- [${work.name}](${site.url}/${work.id}): the case study as a page, with its images`),
    "",
  ].join("\n");
}
