"use client";

import { useEffect, useMemo, useState } from "react";
import { fetchCaseStudies } from "@/lib/caseStudies";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight, CalendarDays, Layers3, Search, X, Zap } from "lucide-react";
import LaunchCTA from "@/components/home-page-components/LaunchCTA";

const ITEMS_PER_LOAD = 6;

export default function CaseStudiesIndex() {
  const shouldReduceMotion = useReducedMotion();
  const [studies, setStudies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState("");
  const [searchInput, setSearchInput] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [visibleCount, setVisibleCount] = useState(ITEMS_PER_LOAD);

  useEffect(() => {
    setVisibleCount(ITEMS_PER_LOAD);
  }, [selectedCategory, searchQuery]);

  useEffect(() => {
    let active = true;

    fetchCaseStudies("no-store")
      .then((list) => {
        if (active) setStudies(list);
      })
      .catch((error) => {
        console.error("Failed to load case studies:", error);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const categories = useMemo(() => {
    const counts = new Map();
    studies.forEach((study) => {
      study.categories.forEach((category) => {
        counts.set(category, (counts.get(category) || 0) + 1);
      });
    });
    return [...counts.entries()]
      .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
      .slice(0, 9)
      .map(([name]) => name);
  }, [studies]);

  const feature = studies[0] || null;
  const featureMetrics = feature?.metrics || [];
  const heroChips = [
    {
      icon: Zap,
      value: featureMetrics[0]?.value || "+42%",
      label: featureMetrics[0]?.label || "conversions",
      position: "left-[-2%] top-[6%]",
    },
    {
      icon: Layers3,
      value: "UX redesign",
      label: "End-to-end experience",
      position: "right-[-4%] top-[12%]",
    },
    {
      icon: CalendarDays,
      value: feature?.duration || "8-week",
      label: "delivery",
      position: "right-[0%] bottom-[2%]",
    },
  ];

  const filtered = useMemo(() => {
    const query = searchQuery.toLowerCase();
    return studies.filter((study) => {
      const matchesCategory =
        !selectedCategory || study.categories.includes(selectedCategory);
      const matchesSearch =
        !query ||
        `${study.title} ${study.description} ${study.categories.join(" ")} ${study.technologies.join(" ")}`
          .toLowerCase()
          .includes(query);
      return matchesCategory && matchesSearch;
    });
  }, [studies, selectedCategory, searchQuery]);

  const visibleStudies = filtered.slice(0, visibleCount);

  const clearFilters = () => {
    setSelectedCategory("");
    setSearchInput("");
    setSearchQuery("");
  };

  return (
    <main className="min-h-screen bg-[#f5f7fa] text-[#172033]">
      <section className="relative isolate overflow-hidden bg-[#07111f] text-white">
        <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-32 -z-10 h-[32rem] w-[32rem] rounded-full bg-blue-600/20 blur-[110px]" />
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 opacity-[0.06] bg-[linear-gradient(rgba(255,255,255,0.65)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.65)_1px,transparent_1px)] bg-[size:72px_72px]" />
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 py-14 sm:px-8 sm:py-18 lg:grid-cols-[1fr_1.05fr] lg:px-10 lg:py-20">
          <motion.div
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.65, ease: "easeOut" }}
            className="max-w-3xl"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-300 sm:text-sm">A2IT case studies</p>
            <h1 className="mt-4 text-balance text-4xl font-semibold leading-[1.08] tracking-[-0.045em] sm:text-5xl lg:text-6xl">
              Work that speaks for itself.
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-slate-300 sm:text-lg sm:leading-8">
              A closer look at the projects we’ve delivered — the challenges we solved, the decisions we made, and the results our clients got.
            </p>
            <div className="mt-8 flex flex-wrap gap-6 text-sm text-slate-300">
              <span><span className="mr-2 text-xl font-semibold text-white">{studies.length}</span> case studies</span>
              <span><span className="mr-2 text-xl font-semibold text-white">{categories.length}</span> topics</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: shouldReduceMotion ? 0 : 26, scale: shouldReduceMotion ? 1 : 0.97 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.7, delay: 0.12, ease: "easeOut" }}
            className="relative mx-auto w-full max-w-[620px]"
          >
            <svg aria-hidden="true" viewBox="0 0 620 420" preserveAspectRatio="none" className="pointer-events-none absolute -inset-x-10 -top-10 -z-10 h-[120%] w-[120%]">
              <defs>
                <linearGradient id="case-hero-orbit" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0" stopColor="#60a5fa" stopOpacity="0" />
                  <stop offset="0.5" stopColor="#60a5fa" stopOpacity="0.45" />
                  <stop offset="1" stopColor="#3b82f6" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path d="M60 330 C130 90 430 20 590 110" fill="none" stroke="url(#case-hero-orbit)" strokeWidth="1.2" />
              <path d="M20 380 C140 180 420 90 610 170" fill="none" stroke="url(#case-hero-orbit)" strokeWidth="0.8" opacity="0.6" />
            </svg>
            <div aria-hidden="true" className="pointer-events-none absolute -bottom-8 left-1/2 h-24 w-3/4 -translate-x-1/2 rounded-full bg-blue-500/30 blur-3xl" />

            <div className="case-study-mock-float relative">
              <div className="overflow-hidden rounded-2xl border border-white/15 bg-[#0b1830] shadow-2xl shadow-black/50">
                <div className="flex items-center gap-2 border-b border-white/10 bg-white/[0.03] px-4 py-2.5">
                  <div className="flex gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-red-400/70" />
                    <span className="h-2 w-2 rounded-full bg-amber-300/70" />
                    <span className="h-2 w-2 rounded-full bg-emerald-400/70" />
                  </div>
                  <div className="ml-2 flex items-center gap-1.5 text-xs font-semibold text-white">
                    <span className="grid h-4 w-4 place-items-center rounded bg-blue-600 text-[9px]">A</span> A2IT
                  </div>
                  <div className="ml-auto hidden items-center gap-3 text-[10px] text-slate-300 sm:flex">
                    <span className="border-b border-blue-400 pb-0.5 text-white">Case Studies</span>
                    <span>Solutions</span>
                    <span>Resources</span>
                    <span className="rounded-full bg-white/10 px-2 py-0.5">Contact</span>
                  </div>
                </div>

                <div className="grid gap-5 p-5 sm:grid-cols-[1fr_0.9fr]">
                  <div>
                    <span className="rounded-full bg-blue-500/15 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-blue-200">Featured case study</span>
                    <h3 className="mt-3 line-clamp-3 text-balance text-lg font-semibold leading-snug text-white sm:text-xl">
                      {feature?.title || "E-commerce conversion overhaul"}
                    </h3>
                    <p className="mt-2 line-clamp-3 text-[11px] leading-5 text-slate-300">
                      {feature?.description || "A full UX and performance redesign that turned more traffic into measurable revenue."}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {feature && (
                        <Link href={`/case-studies/${feature.slug}/`} className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-3 py-2 text-[11px] font-semibold text-white transition hover:bg-blue-700">
                          View case study <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
                        </Link>
                      )}
                      <Link href="/case-studies/" className="inline-flex items-center gap-1.5 rounded-lg border border-white/20 px-3 py-2 text-[11px] font-semibold text-white transition hover:bg-white/10">
                        All case studies <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>

                  <div className="rounded-xl border border-white/10 bg-white/[0.06] p-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] text-slate-200">Conversion Rate</span>
                      <span className="rounded-full bg-emerald-500/20 px-2 py-0.5 text-[10px] font-semibold text-emerald-300">
                        {featureMetrics[0]?.value || "+42%"}
                      </span>
                    </div>
                    <svg aria-hidden="true" viewBox="0 0 200 70" className="mt-2 h-16 w-full" fill="none">
                      <defs>
                        <linearGradient id="case-chart-fill" x1="0" y1="0" x2="0" y2="1">
                          <stop stopColor="#60a5fa" stopOpacity="0.5" />
                          <stop offset="1" stopColor="#60a5fa" stopOpacity="0" />
                        </linearGradient>
                      </defs>
                      <path d="M0 60 C25 55 40 45 60 48 S95 30 120 32 S160 14 196 8 L196 70 L0 70 Z" fill="url(#case-chart-fill)" />
                      <path d="M0 60 C25 55 40 45 60 48 S95 30 120 32 S160 14 196 8" stroke="#93c5fd" strokeWidth="2" />
                      <circle cx="196" cy="8" r="3" fill="#bfdbfe" />
                    </svg>
                    <div className="mt-2 grid grid-cols-2 gap-2">
                      {(featureMetrics.length > 1 ? featureMetrics.slice(1, 3) : [
                        { value: "+38%", label: "Revenue" },
                        { value: "+27%", label: "AOV" },
                      ]).map((metric, index) => (
                        <div key={`${metric.label}-${index}`} className="rounded-lg border border-white/10 bg-white/[0.04] p-2">
                          <p className="text-sm font-semibold text-blue-200">{metric.value}</p>
                          <p className="mt-0.5 truncate text-[10px] text-slate-300">{metric.label}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
              <div aria-hidden="true" className="relative mx-auto h-3 w-[106%] -translate-x-[3%] rounded-b-xl bg-gradient-to-b from-slate-300/30 to-transparent shadow-[0_16px_40px_rgba(37,99,235,0.22)]" />
            </div>

            {heroChips.map(({ icon: Icon, value, label, position }, index) => (
              <div key={label} className={`absolute z-30 ${position}`}>
                <div
                  className="blog-hero-chip inline-flex items-center gap-3 rounded-2xl border border-blue-300/30 bg-[#0d1b33]/95 px-4 py-3 shadow-xl shadow-black/30"
                  style={{ animationDelay: `-${index * 1.4}s` }}
                >
                  <span className="grid h-8 w-8 place-items-center rounded-lg bg-blue-500/20 text-blue-200">
                    <Icon aria-hidden="true" className="h-4 w-4" />
                  </span>
                  <span>
                    <span className="block text-sm font-semibold text-white">{value}</span>
                    <span className="block text-[11px] text-slate-300">{label}</span>
                  </span>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <section className="py-8 sm:py-10" aria-label="Case study filters">
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
            <form
              onSubmit={(event) => {
                event.preventDefault();
                setSearchQuery(searchInput.trim());
              }}
              className="flex min-h-12 items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 p-1.5 pl-4 focus-within:border-blue-300 focus-within:ring-4 focus-within:ring-blue-100"
            >
              <label htmlFor="case-study-search" className="sr-only">Search case studies</label>
              <Search aria-hidden="true" className="h-5 w-5 shrink-0 text-slate-400" />
              <input
                id="case-study-search"
                type="search"
                value={searchInput}
                onChange={(event) => setSearchInput(event.target.value)}
                placeholder="Search projects, technologies, or topics"
                className="min-w-0 flex-1 bg-transparent text-sm text-slate-900 outline-none placeholder:text-slate-400 sm:text-base"
              />
              {searchInput && (
                <button type="button" onClick={clearFilters} className="inline-flex items-center gap-1 rounded-lg px-2 py-2 text-sm font-medium text-slate-500 transition hover:bg-slate-100 hover:text-slate-900">
                  <X aria-hidden="true" className="h-4 w-4" /> Clear
                </button>
              )}
              <button type="submit" className="inline-flex min-h-10 shrink-0 items-center gap-2 rounded-lg bg-blue-600 px-4 text-sm font-semibold text-white transition hover:bg-blue-700">
                Search <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </button>
            </form>

            <div className="mt-4 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setSelectedCategory("")}
                aria-pressed={!selectedCategory}
                className={`rounded-lg border px-4 py-2 text-sm font-medium transition ${!selectedCategory ? "border-blue-600 bg-blue-600 text-white" : "border-slate-200 bg-white text-slate-700 hover:border-blue-200 hover:bg-blue-50"}`}
              >
                All studies
              </button>
              {categories.map((category) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setSelectedCategory(category)}
                    aria-pressed={active}
                    className={`rounded-lg border px-4 py-2 text-sm font-medium transition ${active ? "border-blue-600 bg-blue-600 text-white" : "border-slate-200 bg-white text-slate-700 hover:border-blue-200 hover:bg-blue-50"}`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        <section className="pb-14 sm:pb-20" aria-label="Case studies">
          <div className="mb-6 flex flex-col gap-2 sm:mb-8 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-blue-600">Explore the work</p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">All case studies</h2>
            </div>
            <p className="text-sm text-slate-500">
              {searchQuery ? `Results for “${searchQuery}”` : `${filtered.length} projects`}
            </p>
          </div>

          {loading ? (
            <p className="py-14 text-center text-sm text-slate-500">
              Loading case studies…
            </p>
          ) : filtered.length === 0 ? (
            <div className="rounded-2xl border border-slate-200 bg-white px-6 py-14 text-center">
              <h3 className="text-xl font-semibold">No case studies found</h3>
              <p className="mt-2 text-slate-600">Try a different search or topic.</p>
              <button type="button" onClick={clearFilters} className="mt-5 rounded-full bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700">
                Clear filters
              </button>
            </div>
          ) : (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {visibleStudies.map((study, index) => (
                <motion.div
                  key={study.id}
                  initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: shouldReduceMotion ? 0 : 0.5,
                    delay: shouldReduceMotion ? 0 : Math.min(index, 6) * 0.05,
                    ease: "easeOut",
                  }}
                >
                  <Link
                    href={`/case-studies/${study.slug}/`}
                    className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg"
                  >
                    <div className="relative h-44 overflow-hidden bg-slate-100">
                      {study.image ? (
                        <img
                          src={study.image}
                          alt={study.title}
                          loading="lazy"
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      ) : (
                        <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(ellipse_at_75%_25%,rgba(37,99,235,0.22),transparent_45%),linear-gradient(135deg,#e8eef7,#f8fafc)]" />
                      )}
                    </div>
                    <div className="flex flex-1 flex-col p-5">
                      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-blue-600">
                        {study.categories[0] || "Case study"}
                      </p>
                      <h3 className="mt-2 line-clamp-2 text-lg font-semibold leading-snug tracking-tight transition-colors group-hover:text-blue-700">
                        {study.title}
                      </h3>
                      <p className="mt-2 line-clamp-2 flex-1 text-sm leading-6 text-slate-600">
                        {study.description}
                      </p>
                      {study.metrics.length > 0 && (
                        <p className="mt-4 text-sm font-semibold text-blue-700">
                          {study.metrics[0].value} <span className="font-normal text-slate-500">· {study.metrics[0].label}</span>
                        </p>
                      )}
                      <span className="mt-4 inline-flex items-center gap-2 border-t border-slate-100 pt-4 text-sm font-semibold text-blue-700">
                        Read case study <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                      </span>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          )}

          {!loading && filtered.length > ITEMS_PER_LOAD && (
            <div className="mt-9 flex flex-col items-center gap-3">
              <p className="text-sm text-slate-500">
                Showing {visibleStudies.length} of {filtered.length} case studies
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3">
                {visibleCount > ITEMS_PER_LOAD && (
                  <button
                    type="button"
                    onClick={() => setVisibleCount(ITEMS_PER_LOAD)}
                    className="inline-flex min-h-11 items-center gap-2 rounded-full border border-slate-300 bg-white px-5 text-sm font-semibold text-slate-700 transition hover:border-slate-400 hover:bg-slate-50"
                  >
                    Show less
                  </button>
                )}
                {visibleCount < filtered.length && (
                  <button
                    type="button"
                    onClick={() =>
                      setVisibleCount((count) =>
                        Math.min(count + ITEMS_PER_LOAD, filtered.length),
                      )
                    }
                    className="inline-flex min-h-11 items-center gap-2 rounded-full bg-blue-600 px-5 text-sm font-semibold text-white transition hover:bg-blue-700"
                  >
                    Load more <ArrowRight aria-hidden="true" className="h-4 w-4" />
                  </button>
                )}
              </div>
            </div>
          )}
        </section>
      </div>

      <LaunchCTA
        label="Ready to start a project?"
        title="Let’s make your next project a case study."
        description="Bring us your next big idea and we’ll help you turn it into something worth talking about."
        buttonText="Talk to our team"
        compact
      />
    </main>
  );
}
