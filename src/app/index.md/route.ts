import { homeMarkdown } from "../../lib/siteContent";

// Also served for "/" when a client sends "Accept: text/markdown" (see next.config.mjs).
export const dynamic = "force-dynamic";

export function GET() {
  return new Response(homeMarkdown(), {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      // never let a shared cache hand this Markdown to a normal browser asking for "/"
      "Cache-Control": "private, no-store",
      Vary: "Accept",
    },
  });
}
