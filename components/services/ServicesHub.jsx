"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Search, X } from "lucide-react";
import LaunchCTA from "@/components/home-page-components/LaunchCTA";
import { ServiceIcon } from "@/lib/serviceIcons";
import { sortServiceCategories } from "@/lib/serviceCategories";

const serviceHref = (path) => `${String(path || "/services").replace(/\/$/, "")}/`;
const ITEMS_PER_LOAD = 6;

export default function ServicesHub({ services = [], categories = [] }) {
  const shouldReduceMotion = useReducedMotion();
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchInput, setSearchInput] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [visibleCount, setVisibleCount] = useState(ITEMS_PER_LOAD);

  useEffect(() => {
    setVisibleCount(ITEMS_PER_LOAD);
  }, [selectedCategory, searchQuery]);

  const visibleCategories = useMemo(
    () =>
      sortServiceCategories(categories).filter((category) =>
        services.some((service) => service.categoryKey === category.name),
      ),
    [categories, services],
  );

  const filtered = useMemo(() => {
    const query = searchQuery.toLowerCase();
    return services.filter((service) => {
      const matchesCategory = selectedCategory === "all" || service.categoryKey === selectedCategory;
      const haystack = `${service.title} ${service.description} ${service.features.join(" ")}`.toLowerCase();
      return matchesCategory && (!query || haystack.includes(query));
    });
  }, [services, selectedCategory, searchQuery]);

  const visibleServices = filtered.slice(0, visibleCount);

  const clearFilters = () => {
    setSelectedCategory("all");
    setSearchInput("");
    setSearchQuery("");
  };

  return (
    <main className="min-h-screen bg-[#f5f7fa] text-[#172033]">
      <section className="relative isolate overflow-hidden bg-[#07111f] text-white">
        <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-32 -z-10 h-[32rem] w-[32rem] rounded-full bg-blue-600/20 blur-[110px]" />
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 opacity-[0.06] bg-[linear-gradient(rgba(255,255,255,0.65)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.65)_1px,transparent_1px)] bg-[size:72px_72px]" />
        <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-18 lg:px-10 lg:py-20">
          <motion.div
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.65, ease: "easeOut" }}
            className="max-w-3xl"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-300 sm:text-sm">A2IT services</p>
            <h1 className="mt-4 text-balance text-4xl font-semibold leading-[1.08] tracking-[-0.045em] sm:text-5xl lg:text-6xl">
              Everything you need to move forward.
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-slate-300 sm:text-lg sm:leading-8">
              From the first idea to the finished product — design, development, commerce, and growth services built around your business.
            </p>
            <div className="mt-8 flex flex-wrap gap-6 text-sm text-slate-300">
              <span><span className="mr-2 text-xl font-semibold text-white">{services.length}</span> services</span>
              <span><span className="mr-2 text-xl font-semibold text-white">{visibleCategories.length}</span> categories</span>
            </div>
          </motion.div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <section className="py-8 sm:py-10" aria-label="Service filters">
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
            <form
              onSubmit={(event) => {
                event.preventDefault();
                setSearchQuery(searchInput.trim());
              }}
              className="flex min-h-12 items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 p-1.5 pl-4 focus-within:border-blue-300 focus-within:ring-4 focus-within:ring-blue-100"
            >
              <label htmlFor="services-search" className="sr-only">Search services</label>
              <Search aria-hidden="true" className="h-5 w-5 shrink-0 text-slate-400" />
              <input
                id="services-search"
                type="search"
                value={searchInput}
                onChange={(event) => setSearchInput(event.target.value)}
                placeholder="Search services, features, or capabilities"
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
                onClick={() => setSelectedCategory("all")}
                aria-pressed={selectedCategory === "all"}
                className={`rounded-lg border px-4 py-2 text-sm font-medium transition ${selectedCategory === "all" ? "border-blue-600 bg-blue-600 text-white" : "border-slate-200 bg-white text-slate-700 hover:border-blue-200 hover:bg-blue-50"}`}
              >
                All services
              </button>
              {visibleCategories.map((category) => {
                const active = selectedCategory === category.name;
                return (
                  <button
                    key={category.name}
                    type="button"
                    onClick={() => setSelectedCategory(category.name)}
                    aria-pressed={active}
                    className={`rounded-lg border px-4 py-2 text-sm font-medium transition ${active ? "border-blue-600 bg-blue-600 text-white" : "border-slate-200 bg-white text-slate-700 hover:border-blue-200 hover:bg-blue-50"}`}
                  >
                    {category.displayName || category.name}
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        <section className="pb-14 sm:pb-20" aria-label="All services">
          <div className="mb-6 flex flex-col gap-2 sm:mb-8 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-blue-600">What we offer</p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">Explore our services</h2>
            </div>
            <p className="text-sm text-slate-500">{searchQuery ? `Results for “${searchQuery}”` : `${filtered.length} services`}</p>
          </div>

          {filtered.length === 0 ? (
            <div className="rounded-2xl border border-slate-200 bg-white px-6 py-14 text-center">
              <h3 className="text-xl font-semibold">No services found</h3>
              <p className="mt-2 text-slate-600">Try a different search or category.</p>
              <button type="button" onClick={clearFilters} className="mt-5 rounded-full bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700">
                Clear filters
              </button>
            </div>
          ) : (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {visibleServices.map((service, index) => (
                <motion.div
                  key={`${service._id || service.path}-${index}`}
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
                    href={serviceHref(service.path)}
                    className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg"
                  >
                    <div className="relative h-40 w-full overflow-hidden bg-slate-100">
                      {service.image ? (
                        <img
                          src={service.image}
                          alt={service.title}
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      ) : (
                        <div className="flex h-full items-center justify-center bg-blue-50 text-blue-700">
                          <ServiceIcon name={service.icon} />
                        </div>
                      )}
                    </div>
                    <div className="flex flex-1 flex-col p-6">
                      <h3 className="text-lg font-semibold leading-snug tracking-tight transition-colors group-hover:text-blue-700">
                        {service.title}
                      </h3>
                      <p className="mt-2 line-clamp-3 flex-1 text-sm leading-6 text-slate-600">{service.description}</p>
                      {service.features.length > 0 && (
                        <div className="mt-4 flex flex-wrap gap-2">
                          {service.features.slice(0, 3).map((feature, featureIndex) => (
                            <span key={`${feature}-${featureIndex}`} className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs text-slate-600">
                              {feature}
                            </span>
                          ))}
                        </div>
                      )}
                      <span className="mt-5 inline-flex items-center gap-2 border-t border-slate-100 pt-4 text-sm font-semibold text-blue-700">
                        Explore service <ArrowUpRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          )}

          {filtered.length > ITEMS_PER_LOAD && (
            <div className="mt-10 flex flex-col items-center gap-3">
              <p className="text-sm text-slate-500">
                Showing {visibleServices.length} of {filtered.length} services
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3">
                {visibleCount > ITEMS_PER_LOAD && (
                  <button
                    type="button"
                    onClick={() => setVisibleCount(ITEMS_PER_LOAD)}
                    className="inline-flex min-h-11 items-center rounded-full border border-slate-300 bg-white px-5 text-sm font-semibold text-slate-700 transition hover:border-slate-400 hover:bg-slate-50"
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
        label="Not sure where to start?"
        title="Let’s find the right service for you."
        description="Tell us what you’re trying to achieve and we’ll put together the right mix of people and expertise."
        buttonText="Talk to our team"
        compact
      />
    </main>
  );
}
