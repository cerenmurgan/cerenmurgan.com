import { Fragment } from "react";
import { people } from "~/content/people";

const names = new RegExp(`\\b(${people.map((p) => p.name).join("|")})\\b`);

/** A piece of the site's text. The names in src/content/people.ts become links to that person's site,
    opening in a new tab. */
export function Prose({ children }: { children: string }) {
  return children.split(names).map((part, i) => {
    const person = people.find((p) => p.name === part);
    return person ? (
      <a key={i} className="link" href={person.href} title={person.title} target="_blank" rel="noopener">
        {part}
      </a>
    ) : (
      <Fragment key={i}>{part}</Fragment>
    );
  });
}
