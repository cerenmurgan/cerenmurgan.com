// React Router: how the pages are built.
// Every page is rendered to HTML at build time (no server at runtime), so the site is plain static files.
import type { Config } from "@react-router/dev/config";

export default {
  appDirectory: "src",
  buildDirectory: "dist",
  ssr: false,
  // every route in src/routes.ts, plus the "not found" page (copied to 404.html after the build)
  prerender: ({ getStaticPaths }) => [...getStaticPaths(), "/404"],
} satisfies Config;
