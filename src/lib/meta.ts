// The tags in a page's head: its title, description, link preview, text version and structured data.
import { site } from "~/content/site";
import { assetUrl, mediaInfo } from "~/lib/media";

interface PageMeta {
  /** the page's own title; the site name is added after it */
  title?: string;
  description: string;
  /** the address after the domain: "/" or "/aixplain" */
  path: string;
  /** the share image, 1200 x 600: what a link to the page shows in LinkedIn, Slack, Messages (a path under /assets).
      Home's image if not given. Made by `_resources/tools/make-site-images.js` from the /share page */
  image?: string;
  /** the page's plain-text version, for AI tools: "/aixplain.md" */
  text?: string;
  /** the page's structured data (schema.org), for search engines and agents */
  data?: Record<string, unknown>;
}

// Home's image is Ceren's own file; the works' images are made by the tool, at twice the drawn size
export const SHARE_IMAGE = { home: "/assets/share/home.png" };

/** Ceren, as structured data: who made the site and every work on it. */
export const person = {
  "@type": "Person",
  name: site.name,
  jobTitle: site.role,
  url: site.url,
  sameAs: [site.linkedin],
  address: { "@type": "PostalAddress", addressLocality: site.city, addressRegion: site.region, addressCountry: "US" },
};

export function pageMeta({ title, description, path, image = SHARE_IMAGE.home, text, data }: PageMeta) {
  const fullTitle = title ? `${title} | ${site.name}` : `${site.name} | ${site.role}`;
  const url = site.url + (path === "/" ? "" : path);
  const size = mediaInfo(image); // the share image file's real size
  return [
    { title: fullTitle },
    { name: "description", content: description },
    { name: "author", content: site.name },
    { tagName: "link", rel: "canonical", href: url || site.url },
    ...(text
      ? [{ tagName: "link", rel: "alternate", type: "text/markdown", href: text, title: "This page as plain text" }]
      : []),
    { property: "og:type", content: "website" },
    { property: "og:site_name", content: site.name },
    { property: "og:title", content: fullTitle },
    { property: "og:description", content: description },
    { property: "og:url", content: url || site.url },
    { property: "og:image", content: site.url + assetUrl(image) },
    ...(size
      ? [
          { property: "og:image:width", content: String(size.width) },
          { property: "og:image:height", content: String(size.height) },
        ]
      : []),
    { property: "og:image:alt", content: fullTitle },
    { name: "twitter:card", content: "summary_large_image" },
    ...(data ? [{ "script:ld+json": { "@context": "https://schema.org", ...data } }] : []),
  ];
}
