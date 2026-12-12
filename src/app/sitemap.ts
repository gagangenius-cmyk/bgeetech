import type { MetadataRoute } from "next";
import { getDemos, getPosts } from "@/lib/db/queries";
import { interviewUpdated, topics } from "@/lib/interview";
import { absoluteUrl } from "@/lib/seo";
import { services, site } from "@/lib/site";
import { verticals } from "@/lib/verticals";

/**
 * Date the static marketing pages (home, services, industries, pricing...) last changed in a meaningful way.
 * Bump it when you edit their content; do NOT set it from the build time, or crawlers learn to ignore lastmod.
 */
const PAGES_UPDATED = "2026-12-12";

/** W3C date (YYYY-MM-DD): one consistent lastmod format for every URL. */
const day = (iso: string) => iso.slice(0, 10);

// Only list canonical, indexable pages (no search, success, offline, portal or admin URLs, and no ?service= variants).
// priority and changefreq are omitted on purpose: Google ignores both.
const pages = [
  "/",
  "/services",
  "/pricing",
  "/builder",
  "/demos",
  "/book",
  "/estimate",
  "/audit",
  "/roi",
  "/care",
  "/interview",
  "/referral",
  "/industries",
  "/faq",
  "/blog",
  "/about",
  "/team",
  "/contact",
  "/privacy",
  "/terms",
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [posts, demos] = await Promise.all([getPosts(), getDemos()]);
  const latestPost = posts.reduce((max, p) => (day(p.updated) > max ? day(p.updated) : max), PAGES_UPDATED);
  return [
    // The homepage is listed as the bare origin, exactly like its rendered canonical tag.
    ...pages.map((path) => ({ url: path === "/" ? site.url : absoluteUrl(path), lastModified: path === "/blog" ? latestPost : PAGES_UPDATED })),
    ...services.map((s) => ({ url: absoluteUrl(`/services/${s.slug}`), lastModified: PAGES_UPDATED })),
    ...verticals.map((v) => ({ url: absoluteUrl(`/industries/${v.slug}`), lastModified: PAGES_UPDATED })),
    ...topics.map((t) => ({ url: absoluteUrl(`/interview/${t.slug}`), lastModified: interviewUpdated })),
    ...demos.map((d) => ({ url: absoluteUrl(`/demos/${d.slug}`), lastModified: PAGES_UPDATED })),
    ...posts.map((p) => ({ url: absoluteUrl(`/blog/${p.slug}`), lastModified: day(p.updated) })),
  ];
}
