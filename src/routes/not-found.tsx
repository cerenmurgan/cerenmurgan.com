import { Button } from "~/components/site/Button";
import { Image } from "~/components/media/Image";
import { Lit } from "~/components/work/Lit";
import { pageMeta } from "~/lib/meta";
import styles from "./not-found.module.css";

export const meta = () => [
  ...pageMeta({ title: "Page not found", description: "This page doesn't exist.", path: "/" }),
  { name: "robots", content: "noindex" },
];

/** What a route tells the page shell about itself. This page has no footer (Ceren, Dec 21). */
export const handle = { hasNoFooter: true };

/** The page for an address that doesn't exist (Ceren, Dec 21): her drawing, one line and a button home,
    in the middle of the screen. */
export default function NotFound() {
  return (
    <section className={`${styles.notFound} container`} aria-labelledby="not-found-title">
      <Image
        src="/assets/not-found.png"
        alt="A drawing: two hands cover a face's eyes, a cross on the back of each hand"
        load="first"
        sizes="320px"
        className={styles.drawing}
      />
      <Lit isLitAtStart>
        <h1 id="not-found-title" className={`${styles.message} type-title`}>
          Never seen that page.
        </h1>
      </Lit>
      <Button href="/" color="pink" icon={<Back />}>
        Let's go Home
      </Button>
    </section>
  );
}

const Back = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
    <path d="M18.25 12H5.75M10.75 7l-5 5 5 5" />
  </svg>
);
