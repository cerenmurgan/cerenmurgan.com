// The pages of the site and their addresses.
//   /            Home
//   /<work id>   one case study per work in src/content/works.ts (its page is src/works/<id>/route.tsx)
//   /styleguide  every predefined style and component, for Ceren and Claude (not linked from the site)
//   /share       the share images and icons at their real sizes, to be photographed (not linked from the site)
//   /llms.txt and /<work id>.md   the site as plain text, for AI tools (files written at build time)
//   anything else: "not found"
import { type RouteConfig, index, route } from "@react-router/dev/routes";
import { works } from "./content/works";

export default [
  index("routes/home.tsx"),
  ...works.map((work) => route(work.id, `works/${work.id}/route.tsx`)),
  route("styleguide", "routes/styleguide.tsx"),
  route("share", "routes/share.tsx"),
  route("llms.txt", "routes/llms.ts"),
  ...works.map((work) => route(`${work.id}.md`, "routes/work-text.ts", { id: `text-${work.id}` })),
  route("*", "routes/not-found.tsx"),
] satisfies RouteConfig;
