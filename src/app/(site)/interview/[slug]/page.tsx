import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { FinalCta } from "@/components/sections/more";
import { interviewUpdated, topicBySlug, topics } from "@/lib/interview";
import { JsonLd, faqPage, webPage } from "@/lib/jsonld";
import { pageMeta } from "@/lib/seo";
import { services } from "@/lib/site";

export function generateStaticParams() {
  return topics.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: PageProps<"/interview/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const t = topicBySlug(slug);
  if (!t) return {};
  return pageMeta({
    title: `${t.name} Interview Questions and Answers`,
    description: `${t.qa.length} scenario-based ${t.name} interview questions with model answers. Try each one yourself first, then open the answer.`,
    path: `/interview/${t.slug}`,
  });
}

const updatedLabel = new Date(`${interviewUpdated}T12:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

export default async function InterviewTopicPage({ params }: PageProps<"/interview/[slug]">) {
  const { slug } = await params;
  const i = topics.findIndex((t) => t.slug === slug);
  const t = topics[i];
  if (!t) notFound();
  const prev = topics[(i - 1 + topics.length) % topics.length];
  const next = topics[(i + 1) % topics.length];
  const related = [...topics.filter((x) => x.slug !== t.slug && x.category === t.category), ...topics.filter((x) => x.slug !== t.slug && x.category !== t.category)].slice(0, 6);
  const path = `/interview/${t.slug}`;

  return (
    <>
      <JsonLd data={[webPage("WebPage", `${t.name} interview questions`, t.intro, path), faqPage(t.qa.map(([q, a]) => ({ q, a })))]} />
      <PageHero
        crumbs={[
          { name: "Interview questions", path: "/interview" },
          { name: t.name, path },
        ]}
        eyebrow={`${t.category} · updated ${updatedLabel}`}
        title={`${t.name} interview questions`}
        body={t.intro}
      />

      <article data-bgee="interview" className="mx-auto max-w-4xl px-5 py-16 sm:px-8">
        <h2 className="font-display text-2xl font-bold sm:text-3xl">
          Top {t.qa.length} {t.name} scenario questions
        </h2>
        <p className="mt-2 text-muted-foreground">Try each one yourself first, then open the model answer.</p>

        <nav aria-label="Questions on this page" className="mt-6 rounded-3xl border border-border bg-card p-5">
          <ol className="list-decimal space-y-1.5 pl-5 text-sm">
            {t.qa.map(([q], n) => (
              <li key={q}>
                <a href={`#q${n + 1}`} className="text-brand hover:underline">
                  {q}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="mt-8 space-y-4">
          {t.qa.map(([q, a], n) => (
            <section key={q} id={`q${n + 1}`} className="scroll-mt-28 rounded-3xl border border-border bg-card p-6">
              <h3 className="font-display text-lg font-bold leading-snug">
                <span className="text-brand">{n + 1}.</span> {q}
              </h3>
              <details className="group mt-3">
                <summary className="inline-flex min-h-11 cursor-pointer list-none items-center gap-2 text-sm font-semibold text-brand">
                  <span className="group-open:hidden">Show answer</span>
                  <span className="hidden group-open:inline">Hide answer</span>
                </summary>
                <p className="mt-2 border-l-4 border-accent/60 pl-4 leading-relaxed">{a}</p>
              </details>
            </section>
          ))}
        </div>

        <nav aria-label="More languages" className="mt-12 flex flex-wrap items-center justify-between gap-3">
          <Link href={`/interview/${prev.slug}`} className="inline-flex min-h-11 items-center gap-2 font-semibold text-brand hover:underline">
            <ArrowLeft className="size-4" aria-hidden /> {prev.name}
          </Link>
          <Link href="/interview" className="min-h-11 content-center font-semibold hover:underline">
            All languages
          </Link>
          <Link href={`/interview/${next.slug}`} className="inline-flex min-h-11 items-center gap-2 font-semibold text-brand hover:underline">
            {next.name} <ArrowRight className="size-4" aria-hidden />
          </Link>
        </nav>

        <section aria-labelledby="hire" className="mt-10 rounded-3xl border border-border bg-card p-6">
          <h2 id="hire" className="font-display text-xl font-bold">
            Need {t.name} work done instead?
          </h2>
          <p className="mt-2 leading-relaxed text-muted-foreground">
            The BGeetech team builds and fixes software every day. If you need a developer for a project rather than an interview, see what we build:
          </p>
          <ul className="mt-4 flex flex-wrap gap-2">
            {services
              .filter((sv) => ["web-app-development", "mobile-app-development", "bug-fixing-maintenance", "automation-integrations"].includes(sv.slug))
              .map((sv) => (
                <li key={sv.slug}>
                  <Link href={`/services/${sv.slug}`} className="inline-flex min-h-10 items-center rounded-full border border-border px-4 text-sm font-medium hover:border-brand/60 hover:text-brand">
                    {sv.title}
                  </Link>
                </li>
              ))}
          </ul>
        </section>

        <section aria-labelledby="related" className="mt-10 rounded-3xl border border-border bg-card p-6">
          <h2 id="related" className="font-display text-xl font-bold">
            Related interview questions
          </h2>
          <ul className="mt-4 flex flex-wrap gap-2">
            {related.map((r) => (
              <li key={r.slug}>
                <Link href={`/interview/${r.slug}`} className="inline-flex min-h-10 items-center rounded-full border border-border px-4 text-sm font-medium hover:border-brand/60 hover:text-brand">
                  {r.name}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </article>
      <FinalCta />
    </>
  );
}
