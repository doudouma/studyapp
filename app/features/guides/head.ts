import { currentLang, DEFAULT_OG_IMAGE } from "~/lib/seo";
import { getBcp47 } from "~/lib/i18n";
import type { GuidePage } from "./content";

/**
 * Shared <head> builder for the English-only SEO guide pages.
 * Emits meta tags plus HowTo (when steps exist) and FAQPage JSON-LD.
 */
export function buildGuideHead(guide: GuidePage) {
  const lang = currentLang();
  const bcp = getBcp47(lang);
  const isEnglish = lang === "en";

  const scripts: { type: string; children: string }[] = [
    {
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "FAQPage",
        inLanguage: bcp,
        mainEntity: guide.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.q,
          acceptedAnswer: { "@type": "Answer", text: faq.a },
        })),
      }),
    },
  ];

  if (guide.steps && guide.steps.length > 0) {
    scripts.unshift({
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "HowTo",
        name: guide.h1,
        description: guide.metaDescription,
        inLanguage: bcp,
        totalTime: "PT1M",
        step: guide.steps.map((step, i) => ({
          "@type": "HowToStep",
          position: i + 1,
          name: step.title,
          text: step.desc,
        })),
      }),
    });
  }

  return {
    meta: [
      { title: guide.metaTitle },
      { name: "description", content: guide.metaDescription },
      { name: "keywords", content: guide.keywords },
      { name: "robots", content: isEnglish ? "index, follow" : "noindex, follow" },
      { property: "og:type", content: "article" },
      { property: "og:title", content: guide.metaTitle },
      { property: "og:description", content: guide.metaDescription },
      { property: "og:image", content: DEFAULT_OG_IMAGE },
      { property: "og:site_name", content: "100mini" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: guide.metaTitle },
      { name: "twitter:description", content: guide.metaDescription },
      { name: "twitter:image", content: DEFAULT_OG_IMAGE },
    ],
    scripts,
  };
}
