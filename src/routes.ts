// The pages of the site and their addresses.
//   /            Home
//   /<work id>   one case study per work in src/content/works.ts (its page is src/works/<id>/route.tsx)
//   /styleguide  every predefined style and component, for Ceren and Claude (not linked from the site)
//   anything else: "not found"
import { type RouteConfig, index, route } from "@react-router/dev/routes";
import { works } from "./content/works";

export default [
  index("routes/home.tsx"),
  ...works.map((work) => route(work.id, `works/${work.id}/route.tsx`)),
  route("styleguide", "routes/styleguide.tsx"),
  route("*", "routes/not-found.tsx"),
] satisfies RouteConfig;
