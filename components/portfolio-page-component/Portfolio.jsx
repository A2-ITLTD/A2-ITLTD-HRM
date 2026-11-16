"use client";
import React, { useState, useEffect } from "react";
import { Filter } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { GoArrowUpRight } from "react-icons/go";
import LaunchCTA from "@/components/home-page-components/LaunchCTA";
import PortfolioImpact from "./PortfolioImpact";
import PortfolioProcess from "./PortfolioProcess";

// Inject Cloudinary delivery transformations so images render crisp on
// retina/HD screens instead of being scaled-up (which looks blurry).
// Falls back to the original URL for non-Cloudinary sources.
const cldImage = (url, transform) => {
  if (!url || typeof url !== "string" || !url.includes("/upload/")) {
    return url;
  }
  return url.replace("/upload/", `/upload/${transform}/`);
};

const Portfolio = () => {
  const [activeFilter, setActiveFilter] = useState("All");
  const [hoveredProject, setHoveredProject] = useState(null);
  const [open, setOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [modalHiResLoaded, setModalHiResLoaded] = useState(false);
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const ITEMS_PER_LOAD = 4;

  const [visibleCount, setVisibleCount] = useState(ITEMS_PER_LOAD);

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/api/portfolio`,
        );
        const data = await response.json();

        if (!response.ok) {
          throw new Error(data?.message || "Failed to load portfolio projects");
        }

        setProjects(data.portfolios || []);
      } catch (fetchError) {
        setError(fetchError.message || "Failed to load portfolio projects");
        setProjects([]);
      } finally {
        setLoading(false);
      }
    };

    fetchProjects();
  }, []);

  useEffect(() => {
    setVisibleCount(ITEMS_PER_LOAD);
  }, [activeFilter]);

  const categories = [
    "All",
    "Web Development",
    "Mobile App",
    "UI/UX Design",
    "AI/ML",
    "eCommerce Development",
    "Digital Marketing",
    "Affiliate",
    "Wordpress",
    "Import Export",
  ];

  const filteredProjects =
    activeFilter === "All"
      ? projects
      : projects.filter((p) =>
          Array.isArray(p.category)
            ? p.category.includes(activeFilter)
            : p.category === activeFilter,
        );

  // Load more function
  const handleLoadMore = () => {
    setVisibleCount((prev) => {
      const nextCount = prev + ITEMS_PER_LOAD;
      // Don't exceed total filtered projects
      return Math.min(nextCount, filteredProjects.length);
    });
  };

  const handleLoadLess = () => {
    setVisibleCount((prev) => Math.max(ITEMS_PER_LOAD, prev - ITEMS_PER_LOAD));
  };

  // Reset visible count when filter changes
  useEffect(() => {
    setVisibleCount(ITEMS_PER_LOAD);
    setHoveredProject(null);
  }, [activeFilter]);
  return (
    <div className="bg-white text-[#172033]">
      <section className="relative isolate overflow-hidden bg-[#07111f] text-white">
        <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-0 z-0 hidden w-[62%] lg:block">
          <div className="absolute right-[5%] top-[8%] z-20 h-[82%] w-[61%] overflow-hidden rounded-2xl border border-white/25 bg-slate-800 shadow-2xl shadow-black/40">
            <Image src="/images/project (6).jpeg" alt="" fill sizes="34vw" className="object-cover object-top" />
          </div>
          <div className="absolute left-[4%] top-[28%] z-10 h-[40%] w-[38%] overflow-hidden rounded-xl border border-white/25 bg-slate-800 shadow-xl shadow-black/40">
            <Image src="/images/project (4).jpeg" alt="" fill sizes="22vw" className="object-cover object-top" />
          </div>
          <div className="absolute left-[28%] top-[50%] z-10 h-[31%] w-[38%] overflow-hidden rounded-xl border border-white/25 bg-slate-800 shadow-xl shadow-black/40">
            <Image src="/images/project (9).jpeg" alt="" fill sizes="24vw" className="object-cover object-top" />
          </div>
        </div>
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[1] hidden bg-[linear-gradient(90deg,#07111f_0%,rgba(7,17,31,0.98)_34%,rgba(7,17,31,0.78)_44%,rgba(7,17,31,0.42)_54%,rgba(7,17,31,0.12)_66%,transparent_80%)] lg:block" />
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_82%_42%,rgba(37,99,235,0.22),transparent_38%)]" />
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 opacity-[0.06] bg-[linear-gradient(rgba(255,255,255,0.6)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.6)_1px,transparent_1px)] bg-[size:72px_72px]" />
        <div className="relative z-10 mx-auto flex min-h-[440px] max-w-7xl items-center px-5 py-16 sm:px-8 sm:py-20 lg:min-h-[540px] lg:px-10 lg:py-24">
          <div className="max-w-3xl lg:max-w-[640px]">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-300 sm:text-sm">Selected work</p>
            <h1 className="mt-5 max-w-[640px] text-balance text-4xl font-semibold leading-[1.08] tracking-[-0.045em] sm:text-5xl lg:text-[3.5rem]">
              Ideas made real. <span className="text-blue-300">Results that matter.</span>
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-7 text-slate-300 sm:text-lg sm:leading-8 lg:max-w-[32rem]">
              Explore the digital products, platforms, and experiences we’ve created to help businesses move forward.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a href="#featured-work" className="group inline-flex min-h-12 items-center gap-3 rounded-full bg-blue-600 px-6 text-sm font-semibold text-white transition hover:bg-blue-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-300">
                Explore our work <GoArrowUpRight className="text-lg transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
              <Link href="/contact" className="inline-flex min-h-12 items-center rounded-full border border-white/25 px-6 text-sm font-semibold text-white transition hover:border-white/50 hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-300">
                Start a project
              </Link>
            </div>
          </div>
        </div>
      </section>

      <PortfolioImpact />

      {/* Filter Section */}
      <section id="featured-work" className="bg-[#f5f7fa] pb-8 pt-10 text-slate-900 sm:pb-10 sm:pt-12 lg:pb-12 lg:pt-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10 text-center sm:mb-12">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-blue-600">Project gallery</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-[-0.04em] text-[#172033] sm:text-4xl">
              Work built around real goals
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg">
              Browse a selection of projects spanning technology, commerce, and digital growth.
            </p>
          </div>

          {loading && (
            <div className="text-center py-10 text-slate-600">
              Loading projects from the database...
            </div>
          )}

          {!loading && error && (
            <div className="text-center py-10 text-red-500">{error}</div>
          )}

          {/* Filter Buttons */}
          <div className="mb-10 rounded-2xl border border-slate-200 bg-white p-4 shadow-[0_12px_35px_-28px_rgba(23,32,51,0.35)] sm:p-5">
            <div className="mb-4 flex items-center gap-2 text-sm font-semibold text-[#172033]">
              <Filter aria-hidden="true" className="h-4 w-4 text-blue-600" />
              Browse projects by service
            </div>
            {/* Mobile Dropdown */}
            <div className="block sm:hidden">
              <button
                onClick={() => setOpen(true)}
                className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-left font-semibold text-[#172033] shadow-sm transition hover:border-blue-300"
              >
                {activeFilter === "All" ? "Filter projects" : activeFilter}
              </button>

              {open && (
                <div
                  className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-end"
                  onClick={() => setOpen(false)} // tap outside → close
                >
                  <div
                    className="
          w-full bg-white rounded-t-3xl p-5
          max-h-[70vh] overflow-y-auto
          animate-slideUp
          border-t border-slate-200
        "
                    onClick={(e) => e.stopPropagation()} // prevent accidental close
                  >
                    {/* Drag / Minimize Handle */}
                    <button
                      onClick={() => setOpen(false)}
                      className="w-full flex justify-center mb-3"
                    >
                      <div className="h-1.5 w-12 bg-slate-300 rounded-full" />
                    </button>

                    {/* Title */}
                    <h3 className="text-center text-sm font-semibold text-slate-500 mb-4">
                      Select Category
                    </h3>

                    {categories.map((category) => (
                      <button
                        key={category}
                        onClick={() => {
                          setActiveFilter(category);
                          setOpen(false);
                        }}
                        className={`w-full border-b border-slate-100 py-3 text-left transition ${activeFilter === category ? "font-semibold text-blue-700" : "text-slate-700"} active:bg-slate-50`}
                      >
                        {category}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Desktop Buttons */}
            <div className="hidden sm:flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setActiveFilter(category)}
                  className={`rounded-lg border px-4 py-2.5 text-sm font-medium transition-all duration-200 ${
                    activeFilter === category
                      ? "border-blue-600 bg-blue-600 text-white shadow-md shadow-blue-900/10"
                      : "border-slate-200 bg-white text-slate-700 hover:border-blue-200 hover:bg-blue-50/60 hover:text-blue-800"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          {/* Projects Grid */}
          {!loading && !error && filteredProjects.length === 0 && (
            <div className="rounded-2xl border border-slate-200 bg-white py-12 text-center text-slate-600">
              No portfolio projects found in the database.
            </div>
          )}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-5">
            {filteredProjects.slice(0, visibleCount).map((project, index) => {
              const projectCategories = Array.isArray(project.category)
                ? project.category
                : [project.category].filter(Boolean);
              return (
                <div
                  key={`${project.id}-${index}`}
                  className="group relative flex cursor-pointer flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-slate-300 hover:shadow-lg"
                  onClick={() => {
                    setModalHiResLoaded(false);
                    setSelectedProject(project);
                  }}
                  onMouseEnter={() =>
                    window.innerWidth >= 768 &&
                    setHoveredProject(`${project.id}-${index}`)
                  }
                  onMouseLeave={() =>
                    window.innerWidth >= 768 && setHoveredProject(null)
                  }
                >
                  {/* IMAGE */}
                  <div className="relative h-56 shrink-0 overflow-hidden bg-slate-100 sm:h-64">
                    <img
                      src={cldImage(
                        project.image,
                        "f_auto,q_auto:best,dpr_auto,w_700,c_limit",
                      )}
                      alt={project.title}
                      loading="lazy"
                      className={`w-full h-full object-cover transition-transform duration-[600ms] ease-out ${
                        hoveredProject === `${project.id}-${index}`
                          ? "scale-[1.07]"
                          : "scale-100"
                      }`}
                    />
                    {/* Soft gradient for depth */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#07111f]/35 via-transparent to-transparent" />
                  </div>

                  <div className="flex min-w-0 flex-1 flex-col p-4 sm:p-5">
                    <div className="flex flex-wrap gap-2">
                      {projectCategories.slice(0, 2).map((category) => (
                        <span key={`${project.id}-${category}`} className="rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700">
                          {category}
                        </span>
                      ))}
                    </div>
                    <h3 className="mt-3 line-clamp-2 text-lg font-semibold leading-snug tracking-tight text-slate-950 transition-colors group-hover:text-blue-700 sm:text-xl">
                      {project.title}
                    </h3>
                    <p className="mt-2 line-clamp-3 text-sm leading-6 text-slate-600 sm:text-base sm:leading-7">
                      {project.description}
                    </p>

                    {project.metrics?.length > 0 && (
                      <div className="mt-4 grid grid-cols-2 border-y border-slate-200">
                        {project.metrics.slice(0, 4).map((metric, metricIndex) => (
                          <div key={`${project.id}-metric-${metricIndex}`} className={`min-w-0 py-3 pr-3 ${metricIndex % 2 === 0 ? "border-r border-slate-200" : "pl-3"} ${metricIndex >= 2 ? "border-t border-slate-200" : ""}`}>
                            <p className="text-sm font-semibold text-slate-950 sm:text-base">{metric.value}</p>
                            <p className="mt-1 line-clamp-1 text-xs leading-5 text-slate-600">{metric.label}</p>
                          </div>
                        ))}
                      </div>
                    )}

                    {project.technologies?.length > 0 && (
                      <div className="mt-4 flex flex-wrap gap-2">
                        {project.technologies.slice(0, 4).map((tech, techIndex) => (
                          <span key={`${project.id}-tech-${techIndex}`} className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-600">
                            {tech}
                          </span>
                        ))}
                      </div>
                    )}

                    {/* Footer */}
                    <div className="mt-auto pt-5">
                      <span className="inline-flex items-center gap-2 text-xs font-medium text-blue-700 sm:text-sm">
                        View case study <GoArrowUpRight className="text-base transition-transform group-hover:translate-x-1 group-hover:-translate-y-0.5" />
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}

            {/* --- LOAD MORE / LOAD LESS BUTTONS --- */}
            <div className="col-span-full flex justify-center gap-4">
              {visibleCount < filteredProjects.length && (
                <button
                  onClick={handleLoadMore}
                  className="rounded-full bg-blue-600 px-8 py-3 font-semibold text-white shadow-sm transition hover:bg-blue-700"
                >
                  Load More
                </button>
              )}

              {visibleCount > ITEMS_PER_LOAD && (
                <button
                  onClick={handleLoadLess}
                  className="rounded-full border border-slate-200 bg-white px-8 py-3 font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50"
                >
                  Load Less
                </button>
              )}
            </div>
          </div>

          {selectedProject && (
            <div
              className="fixed inset-0 z-[70] bg-black/75 backdrop-blur-sm p-3 sm:p-4 md:p-8 overflow-y-auto"
              onClick={() => setSelectedProject(null)}
            >
              <div
                className="relative mx-auto my-auto flex h-[90vh] w-full max-w-6xl flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#07111f] shadow-2xl shadow-black/40 lg:flex-row"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Close button (fixed to modal) */}
                <button
                  onClick={() => setSelectedProject(null)}
                  className="absolute right-3 top-3 z-20 rounded-full border border-white/20 bg-[#172033] px-4 py-2 text-sm font-medium text-white shadow-lg backdrop-blur transition hover:bg-slate-700"
                >
                  Close
                </button>

                {/* LEFT: Full image */}
                <div className="flex h-[38vh] shrink-0 items-start justify-center overflow-y-auto bg-[#0b1728] p-4 sm:p-5 lg:h-full lg:w-[48%]">
                  <div className="relative w-full flex items-start justify-center">
                    {/* Low-res placeholder (usually already cached from the grid) — shows instantly */}
                    <img
                      src={cldImage(
                        selectedProject.image,
                        "f_auto,q_auto:good,w_700,c_limit",
                      )}
                      alt={selectedProject.title}
                      aria-hidden="true"
                      className={`max-w-full h-auto rounded-xl object-contain transition-opacity duration-300 ${
                        modalHiResLoaded ? "opacity-0" : "opacity-100"
                      }`}
                    />
                    {/* High-res image fades in once fully loaded */}
                    <img
                      src={cldImage(
                        selectedProject.image,
                        "f_auto,q_auto:best,dpr_auto,w_1600,c_limit",
                      )}
                      alt={selectedProject.title}
                      onLoad={() => setModalHiResLoaded(true)}
                      className={`absolute inset-0 mx-auto max-w-full h-auto rounded-xl object-contain transition-opacity duration-500 ${
                        modalHiResLoaded ? "opacity-100" : "opacity-0"
                      }`}
                    />
                    {/* Spinner while the hi-res version is still loading */}
                    {!modalHiResLoaded && (
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="h-8 w-8 animate-spin rounded-full border-2 border-blue-300/30 border-t-blue-400" />
                      </div>
                    )}
                  </div>
                </div>

                {/* RIGHT: Details */}
                <div className="lg:w-[52%] p-5 sm:p-7 md:p-8 space-y-5 overflow-y-auto">
                  {/* Title + description */}
                  <div>
                    <h3 className="text-xl sm:text-2xl font-bold text-white leading-tight pr-16">
                      {selectedProject.title}
                    </h3>
                    <p className="mt-2 text-[#c8c8e8] text-sm sm:text-base leading-relaxed">
                      {selectedProject.description}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {(Array.isArray(selectedProject.category)
                      ? selectedProject.category
                      : [selectedProject.category]
                    ).map((cat, idx) => (
                      <span
                        key={`modal-cat-${idx}`}
                        className="rounded-full bg-blue-600 px-3 py-1 text-xs font-medium text-white"
                      >
                        {cat}
                      </span>
                    ))}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-sm">
                    <div className="bg-white/5 rounded-xl p-3 sm:p-4 border border-white/5">
                      <p className="text-blue-200">Duration</p>
                      <p className="text-white font-semibold">
                        {selectedProject.duration || "N/A"}
                      </p>
                    </div>
                    <div className="bg-white/5 rounded-xl p-3 sm:p-4 border border-white/5">
                      <p className="text-blue-200">Team Size</p>
                      <p className="text-white font-semibold">
                        {selectedProject.teamSize || "N/A"}
                      </p>
                    </div>
                    <div className="bg-white/5 rounded-xl p-3 sm:p-4 border border-white/5">
                      <p className="text-blue-200">Role</p>
                      <p className="text-white font-semibold">
                        {selectedProject.role || "N/A"}
                      </p>
                    </div>
                  </div>

                  <div>
                    <h4 className="text-base sm:text-lg font-semibold text-white mb-2">
                      Technologies
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedProject.technologies?.map((tech, idx) => (
                        <span
                          key={`modal-tech-${idx}`}
                          className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs text-slate-200"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {(selectedProject.challenge ||
                    selectedProject.solution ||
                    selectedProject.result) && (
                    <div className="grid grid-cols-1 gap-3">
                      {selectedProject.challenge && (
                        <div className="bg-white/5 rounded-xl p-4 border border-white/5">
                          <h4 className="mb-1.5 text-sm font-semibold text-blue-300">
                            Challenge
                          </h4>
                          <p className="text-[#c8c8e8] leading-relaxed text-sm">
                            {selectedProject.challenge}
                          </p>
                        </div>
                      )}

                      {selectedProject.solution && (
                        <div className="bg-white/5 rounded-xl p-4 border border-white/5">
                          <h4 className="mb-1.5 text-sm font-semibold text-blue-300">
                            Solution
                          </h4>
                          <p className="text-[#c8c8e8] leading-relaxed text-sm">
                            {selectedProject.solution}
                          </p>
                        </div>
                      )}

                      {selectedProject.result && (
                        <div className="bg-white/5 rounded-xl p-4 border border-white/5">
                          <h4 className="mb-1.5 text-sm font-semibold text-blue-300">
                            Results
                          </h4>
                          <p className="text-[#c8c8e8] leading-relaxed text-sm">
                            {selectedProject.result}
                          </p>
                        </div>
                      )}
                    </div>
                  )}

                  {selectedProject.features?.length > 0 && (
                    <div className="bg-white/5 rounded-xl p-4 border border-white/5">
                      <h4 className="text-base sm:text-lg font-semibold text-white mb-2">
                        Features
                      </h4>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[#c8c8e8]">
                        {selectedProject.features.map((feature, idx) => (
                          <li
                            key={`modal-feature-${idx}`}
                            className="flex gap-2"
                          >
                            <span className="mt-1 text-blue-300">•</span>
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {selectedProject.metrics?.length > 0 && (
                    <div className="bg-white/5 rounded-xl p-4 border border-white/5">
                      <h4 className="text-base sm:text-lg font-semibold text-white mb-3">
                        Metrics
                      </h4>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                        {selectedProject.metrics.map((metric, idx) => (
                          <div
                            key={`modal-metric-${idx}`}
                            className="rounded-lg border border-white/10 bg-white/5 p-3 text-center"
                          >
                            <p className="text-lg font-bold text-blue-300">
                              {metric.value}
                            </p>
                            <p className="mt-1 text-xs text-blue-200">
                              {metric.label}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {selectedProject.link && (
                    <div>
                      <a
                        href={selectedProject.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-5 py-2 font-semibold text-white shadow-lg transition hover:bg-blue-700"
                      >
                        Visit Project
                      </a>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      <PortfolioProcess />

      {/* CTA Section */}
      <LaunchCTA
        label="Have a project in mind?"
        title="Let’s build what’s next for your business."
        description="The work you’ve seen here starts with a real business goal. Tell us what you’re planning, and we’ll help shape the right solution and a clear next step."
        buttonText="Discuss your project"
        buttonRight
        compact
      />
    </div>
  );
};

export default Portfolio;
