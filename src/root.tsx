// The shell every page shares: the document, the nav, the page sheet and the footer.
import "~/styles/index.css"; // first: it sets the order of the style layers, before any component's styles arrive
import { Links, Meta, Outlet, Scripts, ScrollRestoration, useMatches } from "react-router";
import interLatin from "@fontsource-variable/inter/files/inter-latin-opsz-normal.woff2?url";
import { Footer } from "~/components/site/Footer";
import { Nav } from "~/components/site/Nav";
import { site } from "~/content/site";
import { works } from "~/content/works";
import styles from "./root.module.css";
import type { Route } from "./+types/root";

export const links: Route.LinksFunction = () => [
  { rel: "preload", href: interLatin, as: "font", type: "font/woff2", crossOrigin: "anonymous" },
  // the icons are made by `_resources/tools/make-site-images.js` from the /share page
  { rel: "icon", href: "/favicon.ico", sizes: "32x32" },
  { rel: "icon", href: "/icons/favicon-96.png", type: "image/png", sizes: "96x96" },
  { rel: "apple-touch-icon", href: "/icons/apple-touch-icon.png" },
  { rel: "manifest", href: "/site.webmanifest" },
];

/* Two small scripts that must run before anything else.
   1. Old addresses (/#aixplain, /#aixplain/identity) go to the new ones (/aixplain, /aixplain#identity).
   2. The Cloudinary fallback: if a resized image or video fails to load, the element goes back to its original file. */
const EARLY = `(function(){
var h=location.hash.slice(1).split("/"),w=${JSON.stringify(works.map((w) => w.id))};
if(location.pathname==="/"&&w.indexOf(h[0])>-1)location.replace("/"+h[0]+(h[1]?"#"+h[1]:""));
addEventListener("error",function(e){var t=e.target;
if(t.tagName==="IMG"&&t.srcset&&/res\\.cloudinary\\.com/.test(t.currentSrc||t.srcset)){t.removeAttribute("srcset");t.removeAttribute("sizes")}
else if(t.tagName==="VIDEO"&&t.dataset.original&&t.getAttribute("src")!==t.dataset.original){t.src=t.dataset.original;t.play().catch(function(){})}
},true)})()`;

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
        {/* No dark mode: the browser must not darken the pages by itself (Ceren, 2026-12-25) */}
        <meta name="color-scheme" content="only light" />
        <meta name="theme-color" content="#F4F4F5" />
        <Meta />
        <Links />
        <script dangerouslySetInnerHTML={{ __html: EARLY }} />
        {/* Cloudflare Web Analytics (Ceren, Dec 21): no cookies, so no consent banner. Only on the live site */}
        {import.meta.env.PROD && site.analyticsToken && (
          <script
            defer
            src="https://static.cloudflareinsights.com/beacon.min.js"
            data-cf-beacon={JSON.stringify({ token: site.analyticsToken })}
          />
        )}
      </head>
      <body>
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  // a route can ask for no footer with `handle = { hasNoFooter: true }` (the "not found" page does)
  const hasNoFooter = useMatches().some(
    (match) => (match.handle as { hasNoFooter?: boolean } | undefined)?.hasNoFooter,
  );
  return (
    <>
      <Nav />
      <main className={hasNoFooter ? `${styles.page} ${styles.last}` : styles.page}>
        <Outlet />
      </main>
      {!hasNoFooter && <Footer />}
    </>
  );
}
