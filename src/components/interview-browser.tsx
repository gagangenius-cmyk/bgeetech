"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowUpRight, Search } from "lucide-react";
import { cn } from "@/lib/utils";

type Card = { slug: string; name: string; category: string; intro: string; count: number; keywords: string };

/** Filter by name, category or question text. All links are in the server HTML, so search engines see every page. */
export function InterviewBrowser({ cards }: { cards: Card[] }) {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("All");
  const categories = useMemo(() => ["All", ...Array.from(new Set(cards.map((c) => c.category))).sort()], [cards]);
  const shown = useMemo(() => {
    const terms = q.toLowerCase().split(/\s+/).filter(Boolean);
    return cards.filter((c) => (cat === "All" || c.category === cat) && terms.every((t) => c.keywords.includes(t)));
  }, [cards, q, cat]);

  return (
    <>
      <div className="space-y-4">
        <div className="relative max-w-xl">
          <Search className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-muted-foreground" aria-hidden />
          <label htmlFor="iv-search" className="sr-only">
            Search languages and questions
          </label>
          <input id="iv-search" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search a language or topic, for example deadlock" className="min-h-12 w-full rounded-full border border-border bg-card pl-12 pr-4 outline-none focus:border-brand focus:ring-4 focus:ring-brand/15" />
        </div>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by category">
          {categories.map((c) => (
            <button key={c} type="button" aria-pressed={cat === c} onClick={() => setCat(c)} className={cn("min-h-10 rounded-full border px-4 text-sm font-semibold transition", cat === c ? "border-brand bg-brand text-white" : "border-border bg-card hover:border-brand/50")}>
              {c}
            </button>
          ))}
        </div>
      </div>
      {shown.length === 0 ? (
        <p className="py-16 text-center text-muted-foreground">Nothing matches. Try another word.</p>
      ) : (
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {shown.map((c) => (
            <li key={c.slug}>
              <Link href={`/interview/${c.slug}`} className="group flex h-full flex-col rounded-3xl border border-border bg-card p-6 transition hover:-translate-y-1 hover:border-brand/50 hover:shadow-xl hover:shadow-brand/10">
                <span className="flex items-start justify-between gap-2">
                  <span className="rounded-full bg-accent/15 px-3 py-1 text-xs font-semibold text-accent">{c.category}</span>
                  <ArrowUpRight className="size-5 text-muted-foreground transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand" aria-hidden />
                </span>
                <h2 className="mt-4 font-display text-xl font-bold">{c.name} interview questions</h2>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{c.intro}</p>
                <p className="mt-4 text-sm font-semibold text-brand">{c.count} scenario questions</p>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
