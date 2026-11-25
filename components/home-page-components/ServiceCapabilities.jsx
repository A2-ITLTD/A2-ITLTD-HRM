"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Bot,
  Brain,
  Code,
  Database,
  Headphones,
  Loader2,
  Palette,
  Search,
  Server,
  Share2,
  ShoppingBag,
  ShoppingCart,
  Smartphone,
  Store,
  Tag,
  TrendingUp,
} from "lucide-react";
import { sortServiceCategories } from "@/lib/serviceCategories";

const iconByService = {
  amazon: ShoppingCart,
  shopify: Store,
  "design-development": Code,
  "e-bay": Tag,
  "mobile-app": Smartphone,
  "e-commerce": ShoppingBag,
  erp: Database,
  seo: TrendingUp,
  "social-media": Share2,
  "server-hosting": Server,
  design: Palette,
  "custom-web-development": Code,
  "software-development": Code,
  "edtech-platforms": Code,
  "wordpress-development": Code,
  "webflow-development": Code,
  "ui-ux-design": Palette,
  "digital-marketing": TrendingUp,
  "graphic-design": Palette,
  consultation: Headphones,
  "ai-integration": Brain,
  "ai-automation": Bot,
  seo: Search,
};

const categoryCopy = {
  ecommerce: "Commerce solutions for the way your customers shop and buy.",
  development: "Software and digital products shaped around your goals.",
  marketing: "Digital growth capabilities to help you reach the right audience.",
  design: "Thoughtful design that makes complex experiences feel simple.",
  ai: "Practical AI connected to the tools and workflows you already use.",
  systems: "Connected business systems and dependable hosting for essential operations.",
};

function formatLabel(value) {
  return String(value || "")
    .trim()
    .split(/[-_\s]+/)
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

function normalizeCategory(value) {
  return String(value || "").toLowerCase().replace(/[^a-z0-9]/g, "");
}

export default function ServiceCapabilities() {
  const shouldReduceMotion = useReducedMotion();
  const [services, setServices] = useState([]);
  const [categories, setCategories] = useState([]);
  const [activeCategory, setActiveCategory] = useState("all");
  const [visibleCount, setVisibleCount] = useState(6);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    Promise.all([
      fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/services`).then((response) => response.json()),
      fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/service-categories`).then((response) => response.json()),
    ])
      .then(([serviceData, categoryData]) => {
        if (!active) return;
        if (!serviceData.success) throw new Error(serviceData.message || "Failed to load services");
        setServices(Array.isArray(serviceData.services) ? serviceData.services : []);
        setCategories(
          sortServiceCategories(Array.isArray(categoryData.categories) ? categoryData.categories : []),
        );
      })
      .catch((fetchError) => {
        if (active) setError(fetchError.message || "Failed to load services");
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const categoryButtons = useMemo(
    () => {
      const uniqueCategories = categories.filter(
        (category, index, source) =>
          source.findIndex(
            (candidate) => normalizeCategory(candidate.name) === normalizeCategory(category.name),
          ) === index,
      );

      return [
        { id: "all", label: "All capabilities", count: services.length },
        ...uniqueCategories.map((category) => ({
          id: category.name,
          label: category.displayName || formatLabel(category.name),
          count: services.filter(
            (service) => normalizeCategory(service.category) === normalizeCategory(category.name),
          ).length,
        })),
      ];
    },
    [categories, services],
  );

  const filteredServices =
    activeCategory === "all"
      ? services
      : services.filter(
          (service) => normalizeCategory(service.category) === normalizeCategory(activeCategory),
        );
  const visibleServices = filteredServices.slice(0, visibleCount);
  const activeLabel = categoryButtons.find((category) => category.id === activeCategory)?.label;
  const activeCategoryCopy = categoryCopy[normalizeCategory(activeCategory)];
  return (
    <section className="bg-slate-100 py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <motion.header
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.55, ease: "easeOut" }}
          className="mx-auto max-w-3xl text-center"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-600 sm:text-sm">
            Engineering capabilities
          </p>
          <h2 className="mx-auto mt-3 max-w-4xl text-balance text-3xl font-semibold leading-[1.12] tracking-[-0.035em] text-slate-950 sm:text-4xl lg:text-5xl">
            Technology for your next stage of growth
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
            A connected team across design, engineering, commerce, and digital
            growth—ready to solve the challenges your business is facing.
          </p>
        </motion.header>

        <div className="mt-8 flex justify-center overflow-x-auto pb-2 sm:mt-10">
          <div className="inline-flex min-w-max items-center gap-1 rounded-2xl border border-blue-100 bg-white p-1.5 shadow-sm">
            {categoryButtons.map((category) => (
              <button
                key={category.id}
                type="button"
                onClick={() => {
                  setActiveCategory(category.id);
                  setVisibleCount(6);
                }}
                className={`inline-flex min-h-10 items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition-colors duration-200 ${
                  activeCategory === category.id
                    ? "bg-blue-600 text-white shadow-sm"
                    : "text-slate-600 hover:bg-blue-50 hover:text-blue-700"
                }`}
              >
                {category.label}
              </button>
            ))}
          </div>
        </div>

        <div className="relative mt-5 overflow-hidden rounded-3xl border border-slate-200 bg-white sm:mt-6">
          <div aria-hidden="true" className="pointer-events-none absolute bottom-0 left-0 h-40 w-64 opacity-25 [background-image:repeating-linear-gradient(135deg,transparent_0,transparent_8px,rgba(37,99,235,0.12)_8px,rgba(37,99,235,0.12)_9px)]" />
          <div className="relative grid lg:grid-cols-[0.78fr_1.22fr]">
            <div className="relative isolate flex flex-col items-start justify-center overflow-hidden border-b border-blue-100 bg-[#0b1728] p-6 sm:p-8 lg:border-b-0 lg:border-r lg:border-white/10 lg:p-10">
              <div aria-hidden="true" className="pointer-events-none absolute -bottom-16 -left-12 -z-10 h-56 w-[120%] opacity-25 [background-image:repeating-linear-gradient(135deg,transparent_0,transparent_9px,rgba(96,165,250,0.34)_9px,rgba(96,165,250,0.34)_10px)]" />
              <div aria-hidden="true" className="pointer-events-none absolute -left-24 -top-28 -z-10 h-72 w-72 rounded-full bg-blue-600/20 blur-[90px]" />
              <div className="relative z-10">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-cyan-300 sm:text-sm">
                  {activeCategory === "all" ? "Built around your business" : activeLabel}
                </p>
                <h3 className="mt-3 max-w-md text-2xl font-semibold leading-tight tracking-[-0.03em] text-white sm:text-3xl">
                  {activeCategory === "all"
                    ? "Technology for the systems your business depends on."
                    : `${activeLabel} for your next stage of growth.`}
                </h3>
                <p className="mt-4 max-w-md text-sm leading-6 text-slate-300 sm:text-base sm:leading-7">
                  {activeCategoryCopy ||
                    "From a focused improvement to a complex technology initiative, we help you find the right path and build with confidence."}
                </p>
                <Link
                  href="/contact"
                  className="group mt-6 inline-flex items-center gap-2 text-sm font-semibold text-white transition-colors hover:text-blue-300"
                >
                  Talk to a specialist
                  <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </Link>
              </div>
            </div>

            <div className="p-4 sm:p-6 lg:p-7">
          {loading && (
            <div className="flex min-h-60 items-center justify-center text-slate-600">
              <Loader2 className="mr-2 h-5 w-5 animate-spin" />
              Loading services...
            </div>
          )}
          {!loading && error && (
            <div className="mx-auto max-w-xl rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
              {error}
            </div>
          )}
          {!loading && !error && filteredServices.length === 0 && (
            <div className="flex min-h-60 items-center justify-center text-slate-500">
              No services found.
            </div>
          )}
          {!loading && !error && visibleServices.length > 0 && (
            <div className="grid gap-3 sm:grid-cols-2">
              {visibleServices.map((service, index) => {
                const pathKey = (service.path || "")
                  .replace(/^\/services\//, "")
                  .replace(/^\//, "")
                  .toLowerCase();
                const titleKey = String(service.title || "")
                  .toLowerCase()
                  .replace(/[^a-z0-9]+/g, "-")
                  .replace(/^-+|-+$/g, "");
                const Icon = iconByService[pathKey] || iconByService[titleKey] || Code;
                return (
                  <motion.div
                    key={service._id || service.title}
                    initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.12 }}
                    transition={{ duration: shouldReduceMotion ? 0 : 0.35, delay: shouldReduceMotion ? 0 : index * 0.04, ease: "easeOut" }}
                    className="group"
                  >
                    <Link
                      href={service.path || "/services"}
                      className="flex min-h-[132px] h-full gap-3 rounded-2xl border border-slate-200 bg-white p-4 transition duration-200 hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 sm:p-4"
                    >
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-700">
                        {service.image ? (
                          <img src={service.image} alt="" className="h-full w-full rounded-lg object-cover" />
                        ) : (
                          <Icon aria-hidden="true" className="h-5 w-5" />
                        )}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="flex items-start justify-between gap-2">
                          <span className="text-sm font-semibold leading-5 text-slate-950 sm:text-base">
                            {service.title}
                          </span>
                          <ArrowRight aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 -translate-x-1 text-blue-600 opacity-0 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100 group-focus-within:translate-x-0 group-focus-within:opacity-100" />
                        </span>
                        <span className="mt-1.5 block line-clamp-2 text-xs leading-5 text-slate-600 sm:text-sm">
                          {service.description}
                        </span>
                      </span>
                    </Link>
                  </motion.div>
                );
              })}
            </div>
          )}

          {!loading && !error && filteredServices.length > 6 && (
            <div className="mt-8 text-center">
              <button
                type="button"
                onClick={() => setVisibleCount(visibleCount >= filteredServices.length ? 6 : visibleCount + 4)}
                className="rounded-full border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700"
              >
                {visibleCount >= filteredServices.length ? "Show less" : "View more services"}
              </button>
            </div>
          )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
