import { HeroSlider } from "@/components/sections/hero-slider";

export function Hero() {
  return (
    <section data-bgee="hero" className="relative isolate overflow-hidden bg-ink pb-24 pt-28 text-white sm:pt-36">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* The page's one H1 is visible (not screen-reader-only) and carries the primary keywords; slide headlines are H2-level. */}
        <h1 className="mb-6 max-w-3xl text-sm font-semibold uppercase tracking-widest text-amber-300 sm:text-base">
          Website, app, CRM, ERP and AI development. First 30-minute consultation free.
        </h1>
        <HeroSlider />
      </div>
    </section>
  );
}
