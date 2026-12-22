import { WorkGrid } from "~/components/work/WorkGrid";
import { site } from "~/content/site";
import { works } from "~/content/works";
import { assetUrl, imageSrcSet, sizes } from "~/lib/media";
import { pageMeta, person } from "~/lib/meta";
import { Lit } from "~/components/work/Lit";

export const meta = () =>
  pageMeta({
    description: site.description,
    path: "/",
    text: "/llms.txt",
    data: {
      "@type": "WebSite",
      name: site.name,
      url: site.url,
      description: site.description,
      author: person,
      about: person,
    },
  });

/* the featured card's first slide is the largest thing on the first screen from 640px up: fetch it early there, and not on phones */
const firstSlide = works[0].showcase?.slides[0];
export const links = () =>
  firstSlide
    ? [
        {
          rel: "preload",
          as: "image",
          href: assetUrl(firstSlide),
          imageSrcSet: imageSrcSet(firstSlide),
          imageSizes: sizes({ base: 1, sm: 1 / 2 }),
          media: "(min-width: 640px)",
          fetchPriority: "high",
        },
      ]
    : [];

export default function Home() {
  return (
    <section className="container" aria-labelledby="home-title">
      <Lit isLitAtStart>
        <h1 id="home-title" className="type-display mb-title">
          I design brand systems for technology companies.
        </h1>
      </Lit>
      <p className="type-lede mb-intro">
        I'm Ceren, a brand designer in San Francisco with 11 years inside marketing teams. I design identities and build
        the systems around them: product families, templates, diagram languages and websites that teams keep using on
        their own.
      </p>
      <WorkGrid works={works} hasFeatured />
    </section>
  );
}
