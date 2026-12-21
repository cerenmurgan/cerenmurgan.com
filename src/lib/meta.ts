// The tags in a page's head: its title, description and link preview.
import { site } from "~/content/site";

interface PageMeta {
  /** the page's own title; the site name is added after it */
  title?: string;
  description: string;
  /** the address after the domain: "/" or "/aixplain" */
  path: string;
  /** the image shown when the page is shared (a path under /assets) */
  image?: string;
}

export function pageMeta({ title, description, path, image }: PageMeta) {
  const fullTitle = title ? `${title} | ${site.name}` : `${site.name} | ${site.role}`;
  const url = site.url + (path === "/" ? "" : path);
  return [
    { title: fullTitle },
    { name: "description", content: description },
    { tagName: "link", rel: "canonical", href: url || site.url },
    { property: "og:type", content: "website" },
    { property: "og:site_name", content: site.name },
    { property: "og:title", content: fullTitle },
    { property: "og:description", content: description },
    { property: "og:url", content: url || site.url },
    ...(image
      ? [
          { property: "og:image", content: site.url + image },
          { name: "twitter:card", content: "summary_large_image" },
        ]
      : []),
  ];
}
