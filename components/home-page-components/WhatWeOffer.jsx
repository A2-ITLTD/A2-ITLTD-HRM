"use client";
import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  Code,
  Smartphone,
  ShoppingCart,
  Database,
  TrendingUp,
  Share2,
  Store,
  Tag,
  ShoppingBag,
  Palette,
  Server,
  Loader2,
  ArrowRight,
} from "lucide-react";
import { useRouter } from "next/navigation";

const WhatWeOffer = () => {
  const router = useRouter();
  const shouldReduceMotion = useReducedMotion();
  const [activeCategory, setActiveCategory] = useState("all");
  const [visibleCount, setVisibleCount] = useState(6);
  const [services, setServices] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [categoriesLoading, setCategoriesLoading] = useState(true);
  const [error, setError] = useState("");

  const formatCategoryLabel = (value) =>
    String(value || "")
      .trim()
      .split(/[-_\s]+/)
      .filter(Boolean)
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");

  useEffect(() => {
    let isMounted = true;

    const fetchServices = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/api/services`,
        );
        const data = await response.json();

        if (!response.ok || !data.success) {
          throw new Error(data.message || "Failed to load services");
        }

        if (isMounted) {
          setServices(Array.isArray(data.services) ? data.services : []);
        }
      } catch (fetchError) {
        if (isMounted) {
          setError(fetchError.message || "Failed to load services");
          setServices([]);
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchServices();

    const fetchCategories = async () => {
      try {
        setCategoriesLoading(true);

        const response = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/api/service-categories`,
        );
        const data = await response.json();

        if (!response.ok || !data.success) {
          throw new Error(data.message || "Failed to load categories");
        }

        if (isMounted) {
          setCategories(Array.isArray(data.categories) ? data.categories : []);
        }
      } catch (fetchError) {
        if (isMounted) {
          setCategories([]);
        }
      } finally {
        if (isMounted) {
          setCategoriesLoading(false);
        }
      }
    };

    fetchCategories();

    return () => {
      isMounted = false;
    };
  }, []);

  const iconMap = {
    Code,
    Smartphone,
    ShoppingCart,
    Database,
    TrendingUp,
    Share2,
    Store,
    Tag,
    ShoppingBag,
    Palette,
    Server,
  };

  const categoryIconMap = {
    ecommerce: ShoppingBag,
    development: Code,
    marketing: TrendingUp,
    design: Palette,
  };

  const serviceIconMap = {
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
  };

  const resolveServiceIcon = (service) => {
    const categoryIcon = categoryIconMap[service?.category];
    if (categoryIcon) {
      return categoryIcon.name;
    }

    const pathKey = (service?.path || "")
      .replace(/^\/services\//, "")
      .replace(/^\//, "")
      .toLowerCase();

    if (serviceIconMap[pathKey]) {
      return serviceIconMap[pathKey].name;
    }

    const titleKey = (service?.title || "")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "");

    if (serviceIconMap[titleKey]) {
      return serviceIconMap[titleKey].name;
    }

    return Code.name;
  };

  const colorPalette = ["bg-[#0066ff]", "bg-[#00a0ff]", "bg-[#00f0ff]"];

  const categoryColors = {
    ecommerce: "bg-[#0066ff]",
    development: "bg-[#00a0ff]",
    marketing: "bg-[#00f0ff]",
    design: "bg-[#0066ff]",
  };

  const resolveCategoryColor = (category) => {
    const preset = categoryColors[category];
    if (preset) return preset;

    const palette = ["bg-[#0066ff]", "bg-[#00a0ff]", "bg-[#00f0ff]"];
    const hash = String(category || "")
      .split("")
      .reduce((acc, char) => acc + char.charCodeAt(0), 0);

    return palette[hash % palette.length];
  };

  const servicesWithPresentation = useMemo(
    () =>
      services.map((service, index) => ({
        ...service,
        color: service.color || colorPalette[index % colorPalette.length],
        iconName: resolveServiceIcon(service),
        features: Array.isArray(service.features) ? service.features : [],
      })),
    [services],
  );

  const filteredServices =
    activeCategory === "all"
      ? servicesWithPresentation
      : servicesWithPresentation.filter(
          (service) => service.category === activeCategory,
        );

  const visibleServices = filteredServices.slice(0, visibleCount);

  const allLoaded = visibleCount >= filteredServices.length;

  const categoryButtons = useMemo(
    () => [
      {
        id: "all",
        label: "All Services",
        count: servicesWithPresentation.length,
      },
      ...categories.map((category) => ({
        id: category.name,
        label: category.displayName || formatCategoryLabel(category.name),
        count: servicesWithPresentation.filter(
          (service) => service.category === category.name,
        ).length,
      })),
    ],
    [categories, servicesWithPresentation],
  );

  const renderIcon = (iconName) => {
    const Icon = iconMap[iconName] || Code;
    return <Icon className="h-6 w-6 text-blue-700" />;
  };

  return (
    <section className="relative overflow-hidden bg-slate-50 py-14 sm:py-20">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 rounded-full bg-gradient-to-br from-[#00f0ff] to-[#0066ff] filter blur-[100px]"></div>
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 rounded-full bg-gradient-to-br from-[#00a0ff] to-[#0066ff] filter blur-[100px]"></div>
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.65 }}
          viewport={{ once: true, amount: 0.2 }}
          className="mb-12 text-center md:mb-14"
        >
          <div className="mb-5 inline-flex items-center justify-center rounded-2xl border border-blue-100 bg-white p-3 shadow-sm">
            <Code className="h-6 w-6 text-blue-600" />
          </div>
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-blue-600">
            What we do
          </p>
          <h2 className="mb-4 text-3xl font-semibold tracking-[-0.035em] text-slate-950 sm:text-4xl md:text-5xl">
            Technology for your next stage of growth
          </h2>
          <motion.div
            className="mx-auto mb-5 h-1 w-16 rounded-full bg-blue-600"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            transition={{ duration: 1, delay: 0.3 }}
            viewport={{ once: true }}
          />
          <p className="mx-auto max-w-2xl px-2 text-base leading-7 text-slate-600 md:text-lg">
            A connected team across design, engineering, commerce, and digital
            growth—ready to solve the challenges your business is facing.
          </p>
        </motion.div>

        {/* Categories */}
        <div className="mb-9 flex flex-wrap justify-center gap-2.5 md:mb-12 md:gap-3">
          {categoriesLoading && categories.length === 0 ? (
            <div className="text-sm text-slate-500">Loading categories...</div>
          ) : null}
          {categoryButtons.map((category) => (
            <motion.button
              key={category.id}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                setActiveCategory(category.id);
                setVisibleCount(4); // Reset
              }}
              className={`px-4 md:px-6 py-2 md:py-3 rounded-full text-sm md:text-base font-medium transition-all duration-300 ${
                activeCategory === category.id
                  ? "bg-blue-700 text-white shadow-md shadow-blue-900/10"
                  : "border border-slate-200 bg-white text-slate-600 hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700"
              }`}
            >
              {category.label}
            </motion.button>
          ))}
        </div>

        {loading && (
          <div className="flex items-center justify-center py-12 text-slate-600">
            <Loader2 className="w-5 h-5 mr-2 animate-spin" />
            Loading services...
          </div>
        )}

        {!loading && error && (
          <div className="max-w-xl mx-auto mb-8 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {error}
          </div>
        )}

        {/* Services Grid */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {visibleServices.map((service, index) => (
            <motion.div
              key={service._id || service.title}
              layout
              initial={{ opacity: shouldReduceMotion ? 1 : 0, y: shouldReduceMotion ? 0 : 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: shouldReduceMotion ? 0 : 0.45, delay: shouldReduceMotion ? 0 : index * 0.05 }}
              whileHover={{
                y: -8,
                transition: { type: "spring", stiffness: 300, damping: 25 },
              }}
              className="group"
            >
              <div className="relative h-full overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 group-hover:-translate-y-1 group-hover:border-blue-200 group-hover:shadow-xl group-hover:shadow-slate-900/5">
                <div className="flex h-full flex-col p-6">
                  <div className="mb-4">
                    <div className="flex items-start justify-between mb-3">
                      <div
                        className="flex h-12 w-12 items-center justify-center overflow-hidden rounded-xl bg-blue-50 text-blue-700"
                      >
                        {service.image ? (
                          <img
                            src={service.image}
                            alt={service.title}
                            className="h-full w-full object-cover"
                          />
                        ) : (
                          renderIcon(service.iconName)
                        )}
                      </div>
                        <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600">
                        {categories.find((cat) => cat.name === service.category)
                          ?.displayName ||
                          formatCategoryLabel(service.category)}
                      </span>
                    </div>
                    <h3 className="mb-2 text-lg font-semibold tracking-tight text-slate-950">
                      {service.title}
                    </h3>
                    <p className="mb-4 line-clamp-3 text-sm leading-6 text-slate-600">
                      {service.description}
                    </p>
                  </div>

                  <div className="mt-auto">
                    <div className="space-y-2 mb-5">
                      {service.features.slice(0, 3).map((feature, idx) => (
                        <div key={idx} className="flex items-center">
                          <div
                            className={`w-2 h-2 rounded-full ${resolveCategoryColor(service.category) || service.color} mr-3 flex-shrink-0`}
                          ></div>
                            <span className="text-sm leading-5 text-slate-600">
                            {feature}
                          </span>
                        </div>
                      ))}
                      {service.features.length > 3 && (
                        <p className="text-xs text-slate-500">
                          +{service.features.length - 3} more
                        </p>
                      )}
                    </div>

                    <motion.button
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.97 }}
                      onClick={() => router.push(service.path)}
                      className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-blue-600 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
                    >
                      View Details
                      <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </motion.button>
                  </div>
                </div>
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${service.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-300 pointer-events-none`}
                ></div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Load More / Show Less Button */}
        {!loading && filteredServices.length > 4 && (
          <div className="text-center mt-8">
            <button
              onClick={() => setVisibleCount(allLoaded ? 4 : visibleCount + 4)}
              className="rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-800 transition hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700"
            >
              {allLoaded ? "Show Less" : "Load More"}
            </button>
          </div>
        )}

        {!loading && !error && filteredServices.length === 0 && (
          <div className="text-center py-12 text-gray-500">
            No services found.
          </div>
        )}
      </div>
    </section>
  );
};

export default WhatWeOffer;
