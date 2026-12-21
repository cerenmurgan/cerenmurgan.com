import { Link } from "react-router";
import { pageMeta } from "~/lib/meta";

export const meta = () => [
  ...pageMeta({ title: "Page not found", description: "This page doesn't exist.", path: "/" }),
  { name: "robots", content: "noindex" },
];

export default function NotFound() {
  return (
    <section className="container" aria-labelledby="not-found-title">
      <h1 id="not-found-title" className="type-display mb-title">
        Page not found.
      </h1>
      <p className="type-lede">
        <Link className="link" to="/">
          See all work
        </Link>
      </p>
    </section>
  );
}
