import { ServiceFrom } from "@/components/currency";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowRight, Check, Clock, Users } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/reveal";
import { FinalCta } from "@/components/sections/more";
import { ServiceIcon } from "@/components/service-icon";
import { ButtonLink } from "@/components/ui/button";
import { serviceDetails } from "@/lib/content";
import { carePlans, services } from "@/lib/site";
import { JsonLd, faqPage, serviceSchema } from "@/lib/jsonld";
import { serviceArt } from "@/lib/art";
import { pageMeta } from "@/lib/seo";
import { verticals } from "@/lib/verticals";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const s = services.find((x) => x.slug === slug);
  if (!s) return {};
  return pageMeta({ title: s.metaTitle, description: s.metaDescription, path: `/services/${s.slug}`, ownOgImage: true });
}

export default async function ServicePage({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const s = services.find((x) => x.slug === slug);
  if (!s) notFound();
  const d = serviceDetails[s.slug];
  const related = services.filter((x) => x.slug !== s.slug).slice(0, 3);
  const forIndustries = verticals.filter((v) => v.solutions.some((x) => x.service === s.slug));
  const cheapestCare = Math.min(...carePlans.map((p) => p.price));
  const startUsd = `$${s.from.toLocaleString("en-US")}`;

  return (
    <>
      <JsonLd data={[serviceSchema(s, d?.faqs), ...(d?.faqs.length ? [faqPage(d.faqs)] : [])]} />
      <PageHero crumbs={[{ name: "Services", path: "/services" }, { name: s.title, path: `/services/${s.slug}` }]} art={serviceArt(s.slug)} eyebrow="Service" title={s.title} body={s.summary}>
        <div className="flex flex-wrap items-center gap-4">
          <ButtonLink href={`/book?service=${s.slug}`}>
            {s.from === 0 ? "Book your free consultation" : "Get started with a free call"} <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
          </ButtonLink>
          <span className="inline-flex items-center gap-2 text-sm text-white/70">
            <Clock className="size-4" aria-hidden /> <ServiceFrom s={s} />
          </span>
        </div>
      </PageHero>

      <div className="mx-auto max-w-4xl space-y-20 px-5 py-24 sm:px-8">
        {/* Answer-first block: a direct, self-contained answer to the main pricing question (read by people and AI answer engines). */}
        <section aria-labelledby="cost" className="rounded-3xl border border-border bg-card p-6 sm:p-8">
          <h2 id="cost" className="font-display text-2xl font-extrabold tracking-tight sm:text-3xl">
            {s.from === 0 ? `What does ${s.title.toLowerCase()} cost?` : `How much does ${s.title.toLowerCase()} cost?`}
          </h2>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            {s.from === 0
              ? `Your first 30 minutes of technology consulting with BGeetech are free, with no obligation. Longer deep-dive sessions are a fixed price, and any build work that follows is quoted as a fixed scope you approve before it starts.`
              : `${s.title} at BGeetech starts at ${startUsd} ${s.unit}. The starting price covers the core scope listed under "What you get" below. Larger or custom work is quoted as a fixed scope after a free 30-minute consultation, so you know the full price before any work begins.`}
          </p>
          {s.slug === "bug-fixing-maintenance" && (
            <p className="mt-4 leading-relaxed text-muted-foreground">
              One-off fixes are priced per fix, from {startUsd}. If you expect to need fixes or updates every month, a{" "}
              <Link href="/care" className="font-semibold text-brand hover:underline">
                care plan from ${cheapestCare} a month
              </Link>{" "}
              includes a set number of fix hours, backups and monitoring, and usually works out cheaper.
            </p>
          )}
          <p className="mt-4 text-sm">
            <Link href="/pricing" className="font-semibold text-brand hover:underline">
              Compare all packages
            </Link>
            <span className="text-muted-foreground"> · </span>
            <Link href="/estimate" className="font-semibold text-brand hover:underline">
              Estimate your project
            </Link>
          </p>
        </section>

        {d && (
          <Reveal>
            <h2 className="flex items-center gap-3 font-display text-3xl font-extrabold tracking-tight">
              <Users className="size-7 text-accent" aria-hidden /> Who it is for
            </h2>
            <ul className="mt-6 grid gap-3 sm:grid-cols-3">
              {d.audience.map((a) => (
                <li key={a} className="rounded-2xl border border-border bg-card p-5 text-sm leading-relaxed">
                  {a}
                </li>
              ))}
            </ul>
          </Reveal>
        )}

        <section>
          <Reveal>
            <h2 className="font-display text-3xl font-extrabold tracking-tight">What you get</h2>
          </Reveal>
          <Stagger className="mt-8 space-y-4">
            {[...s.outcomes, ...(d?.deliverables ?? [])].map((o) => (
              <StaggerItem key={o}>
                <div className="flex items-start gap-4 rounded-2xl border border-border bg-card p-5 transition-all hover:border-brand/50 hover:shadow-lg hover:shadow-brand/10">
                  <span className="grid size-8 shrink-0 place-items-center rounded-full bg-accent/15 text-accent">
                    <Check className="size-4" aria-hidden />
                  </span>
                  <p className="pt-0.5 font-medium">{o}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </section>

        {d && (
          <section>
            <Reveal>
              <h2 className="font-display text-3xl font-extrabold tracking-tight">How it works</h2>
            </Reveal>
            <Stagger className="mt-8 grid gap-5 sm:grid-cols-3">
              {d.process.map((p, i) => (
                <StaggerItem key={p.title}>
                  <div className="h-full rounded-2xl border border-border bg-card p-6">
                    <span className="font-display text-4xl font-extrabold text-accent/70">0{i + 1}</span>
                    <h3 className="mt-2 font-display text-lg font-bold">{p.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.body}</p>
                  </div>
                </StaggerItem>
              ))}
            </Stagger>
          </section>
        )}

        {d && (
          <section>
            <Reveal>
              <h2 className="font-display text-3xl font-extrabold tracking-tight">Common questions</h2>
            </Reveal>
            <div className="mt-8 divide-y divide-border rounded-2xl border border-border bg-card">
              {d.faqs.map((f) => (
                <details key={f.q} className="group p-6">
                  <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 font-semibold">
                    {f.q}
                    <span aria-hidden className="text-2xl leading-none text-accent transition-transform group-open:rotate-45">+</span>
                  </summary>
                  <p className="mt-3 leading-relaxed text-muted-foreground">{f.a}</p>
                </details>
              ))}
            </div>
          </section>
        )}

        {forIndustries.length > 0 && (
          <section>
            <Reveal>
              <h2 className="font-display text-3xl font-extrabold tracking-tight">Industries we build this for</h2>
            </Reveal>
            <ul className="mt-6 flex flex-wrap gap-2">
              {forIndustries.map((v) => (
                <li key={v.slug}>
                  <Link href={`/industries/${v.slug}`} className="inline-flex min-h-11 items-center rounded-full border border-border px-4 text-sm font-medium hover:border-brand/60 hover:text-brand">
                    {v.name}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        <section>
          <Reveal>
            <h2 className="font-display text-3xl font-extrabold tracking-tight">Related services</h2>
          </Reveal>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {related.map((r) => (
              <Link
                key={r.slug}
                href={`/services/${r.slug}`}
                className="group rounded-2xl border border-border bg-card p-5 transition-all hover:-translate-y-1 hover:border-brand/50 hover:shadow-lg hover:shadow-brand/10"
              >
                <span className="grid size-10 place-items-center rounded-lg bg-brand/10 text-brand">
                  <ServiceIcon name={r.icon} className="size-5" />
                </span>
                <p className="mt-3 font-semibold group-hover:text-brand">{r.title}</p>
                <p className="text-sm text-muted-foreground"><ServiceFrom s={r} /></p>
              </Link>
            ))}
          </div>
        </section>
      </div>
      <FinalCta />
    </>
  );
}
