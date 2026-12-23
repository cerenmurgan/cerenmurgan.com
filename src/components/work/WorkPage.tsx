import { Figures } from "~/components/figures/Figure";
import type { WorkHandle } from "~/components/site/Nav";
import { Prose } from "~/components/site/Prose";
import { Tag } from "~/components/site/Tag";
import type { Chapter as ChapterData, Story } from "~/content/types";
import { works } from "~/content/works";
import { site } from "~/content/site";
import { pageMeta, person } from "~/lib/meta";
import { cx } from "~/lib/hooks";
import { Lit } from "./Lit";
import { Share } from "./Share";
import { WorkPager } from "./WorkPager";
import styles from "./WorkPage.module.css";

const find = (id: string) => works.find((w) => w.id === id)!;

/** What a work's route exports as `handle`: the nav reads the work's name and its sections from it. */
/** A title never breaks inside a hyphenated word ("no-hassle"): its hyphens are printed as non-breaking hyphens.
    Only on the page: the content and the text versions keep the plain hyphen. */
const unbroken = (title: string) => title.replaceAll("-", "\u2011");

export function workHandle(id: string, story: Story): WorkHandle {
  return { work: id, sections: story.chapters.map(({ name, slug }) => ({ name, slug })) };
}

/** What a work's route exports as `meta`: the title, description and link preview of its page. */
export function workMeta(id: string, story: Story) {
  const work = find(id);
  const lede = story.hero.lede,
    cut = lede.indexOf(". ", 110);
  const description = cut > 0 && cut < 220 ? lede.slice(0, cut + 1) : lede;
  const image = `/assets/share/${id}.jpg`;
  return pageMeta({
    title: work.name,
    description,
    path: "/" + id,
    image,
    text: `/${id}.md`,
    data: {
      "@type": "CreativeWork",
      name: work.name,
      headline: story.hero.title,
      description,
      about: work.summary,
      genre: work.info,
      temporalCoverage: work.years.replace("–", "/"),
      url: `${site.url}/${id}`,
      image: site.url + image,
      creator: person,
    },
  });
}

/** A case study page. Every work uses this one template: hero (title, lede, meta), opener figures, chapters, the share row, previous and next work. */
export function WorkPage({ id, story }: { id: string; story: Story }) {
  const colophon = [
    ...(story.tools ? [{ label: "Tools", text: story.tools }] : []),
    ...(story.credit ? [{ label: "Credit", text: story.credit }] : []),
  ];
  return (
    <article className="container">
      <header>
        <Lit isLitAtStart>
          <h1 className="type-display mb-title">{unbroken(story.hero.title)}</h1>
        </Lit>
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

      {story.chapters.map((chapter) => (
        <Chapter key={chapter.slug} chapter={chapter} />
      ))}

      {/* the end of the work: the share card, then what it was made with and who shares the credit */}
      <footer className={styles.end}>
        <Share />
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
      </footer>
      <WorkPager id={id} />
    </article>
  );
}

function Chapter({ chapter }: { chapter: ChapterData }) {
  return (
    <section id={chapter.slug} className={`${styles.chapter} mt-section`} aria-labelledby={chapter.slug + "-title"}>
      <hgroup>
        <Tag className="mb-4">{chapter.name}</Tag>
        <Lit>
          <h2 id={chapter.slug + "-title"} className="type-title mb-4" tabIndex={-1}>
            {unbroken(chapter.title)}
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
        <dl
          className={`${styles.stats} rounded-xl mt-figures`}
          style={{ "--count": chapter.stats.length } as React.CSSProperties}
        >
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
    </section>
  );
}
