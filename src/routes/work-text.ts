// /<work id>.md: one work as plain text, written at build time (see src/lib/text.ts).
import { works } from "~/content/works";
import { workText } from "~/lib/text";
import { stories } from "~/works/stories";

export function loader({ request }: { request: Request }) {
  // the address is /<id>.md (while the site is built it is also asked for as /<id>.md.data)
  const id = new URL(request.url).pathname.split("/")[1].split(".")[0];
  const work = works.find((w) => w.id === id);
  if (!work) throw new Response("Not found", { status: 404 });
  return new Response(workText(work, stories[id]), { headers: { "Content-Type": "text/markdown; charset=utf-8" } });
}
