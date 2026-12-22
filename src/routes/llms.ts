// /llms.txt, written at build time (see src/lib/text.ts).
import { siteText } from "~/lib/text";

export const loader = () => new Response(siteText(), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
