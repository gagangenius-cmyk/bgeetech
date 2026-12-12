import type { Metadata } from "next";
import { site } from "@/lib/site";

export const absoluteUrl = (path = "/") => `${site.url}${path.startsWith("/") ? path : `/${path}`}`;

/**
 * Shortens text for a meta description without cutting a word in half. Prefers ending on a full sentence;
 * otherwise cuts at the last word boundary and adds an ellipsis.
 */
export function clip(text: string, max = 158): string {
  const t = text.replace(/\s+/g, " ").trim();
  if (t.length <= max) return t;
  const cut = t.slice(0, max);
  const sentence = cut.lastIndexOf(". ");
  if (sentence >= max * 0.55) return cut.slice(0, sentence + 1);
  const word = cut.slice(0, max - 1).lastIndexOf(" ");
  return `${cut.slice(0, word > 0 ? word : max - 1).replace(/[\s,;:.-]+$/, "")}…`;
}

type PageMeta = {
  title: string;
  description: string;
  /** Path starting with "/", used for the canonical URL. */
  path: string;
  image?: string;
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
  noindex?: boolean;
  /** True when the route has its own opengraph-image file, so no default image should be added. */
  ownOgImage?: boolean;
};

/**
 * One helper so every page gets a self-referencing canonical, matching Open Graph and Twitter tags,
 * and a title that fits the template ("%s | BGeetech") without being duplicated.
 */
export function pageMeta({ title, description, path, image, type = "website", publishedTime, modifiedTime, noindex, ownOgImage }: PageMeta): Metadata {
  // Absolute canonical. Next prints the homepage as the bare origin; sitemap and JSON-LD use the same form.
  const url = absoluteUrl(path);
  // Setting openGraph/twitter on a page replaces the parent's (including its image), so fall back to the site card explicitly.
  const img = image ?? (ownOgImage ? undefined : absoluteUrl("/opengraph-image"));
  return {
    // Keep the full <title> under ~60 characters: long titles drop the " | BGeetech" suffix instead of being truncated in results.
    title: title.length > 49 ? { absolute: title } : title,
    description,
    alternates: { canonical: url, types: { "application/rss+xml": "/feed.xml" } },
    openGraph: {
      title: `${title} | ${site.name}`,
      description,
      url,
      type,
      siteName: site.name,
      locale: "en_US",
      ...(img ? { images: [{ url: img, width: 1200, height: 630, alt: title }] } : {}),
      ...(type === "article" ? { publishedTime, modifiedTime, authors: [site.name] } : {}),
    },
    twitter: { card: "summary_large_image", title: `${title} | ${site.name}`, description, ...(img ? { images: [img] } : {}) },
    ...(noindex ? { robots: { index: false, follow: true } } : {}),
  };
}
