// The shell every page shares: the document, the nav, the page sheet and the footer.
import "~/styles/index.css"; // first: it sets the order of the style layers, before any component's styles arrive
import { Links, Meta, Outlet, Scripts, ScrollRestoration } from "react-router";
import interLatin from "@fontsource-variable/inter/files/inter-latin-opsz-normal.woff2?url";
import { Footer } from "~/components/site/Footer";
import { Nav } from "~/components/site/Nav";
import { works } from "~/content/works";
import { assetUrl } from "~/lib/media";
import styles from "./root.module.css";
import type { Route } from "./+types/root";

export const links: Route.LinksFunction = () => [
  { rel: "preload", href: interLatin, as: "font", type: "font/woff2", crossOrigin: "anonymous" },
  { rel: "icon", href: assetUrl("/assets/avatar.png"), type: "image/png" },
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
        <meta name="theme-color" content="#F4F4F5" />
        <Meta />
        <Links />
        <script dangerouslySetInnerHTML={{ __html: EARLY }} />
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
  return (
    <>
      <Nav />
      <main className={styles.page}>
        <Outlet />
      </main>
      <Footer />
    </>
  );
}
