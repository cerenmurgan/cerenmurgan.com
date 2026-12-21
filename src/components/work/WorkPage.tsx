import { Figures } from "~/components/figures/Figure";
import type { WorkHandle } from "~/components/site/Nav";
import { Prose } from "~/components/site/Prose";
import type { Chapter as ChapterData, Story } from "~/content/types";
import { works } from "~/content/works";
import { pageMeta } from "~/lib/meta";
import { cx } from "~/lib/hooks";
import { Lit } from "./Lit";
import { WorkGrid } from "./WorkGrid";
import styles from "./WorkPage.module.css";

const find = (id: string) => works.find((w) => w.id === id)!;

/** What a work's route exports as `handle`: the nav reads the work's name and its sections from it. */
export function workHandle(id: string, story: Story): WorkHandle {
  return { work: id, sections: story.chapters.map(({ name, slug }) => ({ name, slug })) };
}

/** What a work's route exports as `meta`: the title, description and link preview of its page. */
export function workMeta(id: string, story: Story) {
  const work = find(id);
  const first = story.opener.find((f) => f.kind === "image");
  const lede = story.hero.lede,
    cut = lede.indexOf(". ", 110);
  return pageMeta({
    title: work.name,
    description: cut > 0 && cut < 220 ? lede.slice(0, cut + 1) : lede,
    path: "/" + id,
    image: first?.kind === "image" ? first.src : undefined,
  });
}

/** A case study page. Every work uses this one template: hero (title, lede, meta), opener figures, chapters, next work. */
export function WorkPage({ id, story }: { id: string; story: Story }) {
  const at = works.findIndex((w) => w.id === id);
  const next = [1, 2]
    .map((step) => works[(at + step) % works.length])
    .filter((w, i, all) => w.id !== id && all.indexOf(w) === i);
  const last = story.chapters.length - 1;
  return (
    <article className="container">
      <header>
        <h1 className="type-display mb-title">{story.hero.title}</h1>
        <p className="type-lede">
          <Prose>{story.hero.lede}</Prose>
        </p>
        <dl className={`${styles.meta} grid`}>
          {story.hero.meta.map((item) => (
            <div key={item.label}>
              <dt className="type-caption text-weak mb-1">{item.label}</dt>
              {item.value.map((line) => (
                <dd key={line} className="type-small weight-medium text-ink">
                  {line}
                </dd>
              ))}
            </div>
          ))}
        </dl>
      </header>

      {story.opener.length > 0 && <Figures figures={story.opener} className="mt-16" opener />}

      {story.chapters.map((chapter, k) => (
        <Chapter key={chapter.slug} chapter={chapter} credit={k === last ? story.credit : undefined} />
      ))}

      <nav className={styles.next} aria-labelledby="next-work">
        <h2 id="next-work" className={`${styles.tag} type-label mb-5`}>
          Next work
        </h2>
        <WorkGrid works={next} />
      </nav>
    </article>
  );
}

function Chapter({ chapter, credit }: { chapter: ChapterData; credit?: string }) {
  const colophon = [...(chapter.colophon ?? []), ...(credit ? [{ label: "Credit", text: credit }] : [])];
  return (
    <section id={chapter.slug} className={`${styles.chapter} mt-section`} aria-labelledby={chapter.slug + "-title"}>
      <hgroup>
        <p className={`${styles.tag} type-label mb-4`}>{chapter.name}</p>
        <Lit>
          <h2 id={chapter.slug + "-title"} className="type-title mb-4" tabIndex={-1}>
            {chapter.title}
          </h2>
        </Lit>
      </hgroup>
      {chapter.text && (
        <p className="type-body-lg">
          <Prose>{chapter.text}</Prose>
        </p>
      )}
      {chapter.figures.length > 0 && <Figures figures={chapter.figures} className="mt-figures" />}

      {chapter.stats && (
        <dl className={`${styles.stats} rounded-xl mt-figures`}>
          {chapter.stats.map((stat) => (
            <div key={stat.label}>
              <dt className="type-body">{stat.label}</dt>
              <dd className="type-stat">
                {stat.spoken ? (
                  <>
                    <span aria-hidden="true">{stat.value}</span>
                    <span className="visually-hidden">{stat.spoken}</span>
                  </>
                ) : (
                  stat.value
                )}
              </dd>
            </div>
          ))}
        </dl>
      )}
      {chapter.after && (
        <div className="mt-12">
          <h3 className="type-small weight-medium text-weak mb-2">{chapter.after.title}</h3>
          <p className="type-body-lg">
            <Prose>{chapter.after.text}</Prose>
          </p>
        </div>
      )}
      {colophon.length > 0 && (
        <dl className={cx(styles.colophon, "type-small")}>
          {colophon.map((item) => (
            <div key={item.label}>
              <dt className="text-weak">{item.label}</dt>
              <dd>
                <Prose>{item.text}</Prose>
              </dd>
            </div>
          ))}
        </dl>
      )}
    </section>
  );
}
