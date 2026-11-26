import Link from "next/link";
import { InterviewBrowser } from "@/components/interview-browser";
import { PageHero } from "@/components/page-hero";
import { FinalCta } from "@/components/sections/more";
import { topics, totalQuestions } from "@/lib/interview";
import { JsonLd, itemList, webPage } from "@/lib/jsonld";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: `Coding Interview Questions in ${topics.length} Languages`,
  description: `${totalQuestions} scenario-based coding interview questions with answers: Python, JavaScript, Java, C#, C++, Go, Rust, SQL and more.`,
  path: "/interview",
});

export default function InterviewPage() {
  const cards = topics.map((t) => ({
    slug: t.slug,
    name: t.name,
    category: t.category,
    intro: t.intro.split(". ")[0] + ".",
    count: t.qa.length,
    keywords: `${t.name} ${t.category} ${t.slug} ${t.intro} ${t.qa.map(([q]) => q).join(" ")}`.toLowerCase(),
  }));
  return (
    <>
      <JsonLd
        data={[
          webPage("CollectionPage", "Programming interview questions", `Scenario-based interview questions for ${topics.length} programming languages.`, "/interview"),
          itemList("Programming interview questions by language", topics.map((t) => ({ name: `${t.name} interview questions`, path: `/interview/${t.slug}` }))),
        ]}
      />
      <PageHero
        crumbs={[{ name: "Interview questions", path: "/interview" }]}
        eyebrow="Interview prep"
        title="Programming interview questions, by language"
        body={`${totalQuestions} "what would you do if" scenarios with model answers across ${topics.length} languages. Practise how you reason, not just what you remember.`}
      />
      <section data-bgee="interview" className="mx-auto max-w-7xl px-5 pb-24 pt-16 sm:px-8">
        <InterviewBrowser cards={cards} />
      </section>
      <section className="mx-auto max-w-3xl space-y-4 px-5 pb-24 leading-relaxed text-muted-foreground sm:px-8">
        <h2 className="font-display text-2xl font-bold text-foreground">How to use these questions</h2>
        <p>Read the scenario, answer it aloud or on paper, and only then open the model answer. Interviewers usually care more about how you find the cause and weigh options than about one exact answer.</p>
        <p>For each scenario, try to say what is happening, how you would confirm it, how you would fix it and what trade-off the fix brings.</p>
        <p>
          Hiring for a project instead?{" "}
          <Link href="/services" className="font-semibold text-brand hover:underline">
            See what our team builds
          </Link>{" "}
          or{" "}
          <Link href="/book" className="font-semibold text-brand hover:underline">
            book a free 30-minute call
          </Link>
          .
        </p>
      </section>
      <FinalCta />
    </>
  );
}
