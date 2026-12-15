// Build-time renderer: scripts/prerender.mjs uses this to put the landing
// page's HTML into dist/index.html, so search engines see the content
// without running JavaScript.
import { renderToStaticMarkup, renderToString } from "react-dom/server";
import { StaticRouter } from "react-router";
import App from "./App";
import { faqs } from "./data/holdingFaqs"; // TEMP (holding page)

export function render(url) {
  return renderToString(
    <StaticRouter location={url}>
      <App />
    </StaticRouter>,
  );
}

// TEMP (holding page): FAQPage structured data, built from the same FAQ
// content shown on the page so the two can never drift apart.
export function faqSchema() {
  const toText = (node) =>
    renderToStaticMarkup(node)
      .replace(/<\/p>/g, "\n\n")
      .replace(/<[^>]+>/g, "")
      .replace(/&#x27;/g, "'")
      .replace(/&quot;/g, '"')
      .replace(/&amp;/g, "&")
      .replace(/\s*\n\s*\n\s*/g, "\n\n")
      .replace(/[ \t]+/g, " ")
      .trim();

  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map(({ question, answer }) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: { "@type": "Answer", text: toText(answer) },
    })),
  };
}
