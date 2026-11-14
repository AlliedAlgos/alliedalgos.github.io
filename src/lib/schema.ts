import { absoluteUrl, site } from "./site";

/** schema.org FAQPage — gives answer engines (Google, Perplexity, ChatGPT search) direct Q&A pairs. */
export const faqSchema = (items: { q: string; a: string }[]) => ({
  "@type": "FAQPage",
  mainEntity: items.map((i) => ({
    "@type": "Question",
    name: i.q,
    acceptedAnswer: { "@type": "Answer", text: i.a },
  })),
});

export const itemListSchema = (name: string, items: { name: string; url: string }[]) => ({
  "@type": "ItemList",
  name,
  itemListElement: items.map((it, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: it.name,
    url: absoluteUrl(it.url),
  })),
});

export const creativeWorkSchema = (w: {
  name: string;
  description: string;
  url: string;
  image?: string;
}) => ({
  "@type": "CreativeWork",
  name: w.name,
  description: w.description,
  url: absoluteUrl(w.url),
  ...(w.image ? { image: absoluteUrl(w.image) } : {}),
  isAccessibleForFree: true,
  creator: { "@id": `${site.url}/#organization` },
});
