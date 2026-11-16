"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, CalendarDays, Clock3, Search } from "lucide-react";
import LaunchCTA from "@/components/home-page-components/LaunchCTA";
import { DEMO_BLOG } from "@/lib/demoBlog";

const API = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";
const BLOGS_PER_PAGE = 9;

const getImageUrl = (featuredImage, thumbnail) => {
  if (typeof featuredImage === "string") return featuredImage;
  if (featuredImage && typeof featuredImage === "object" && featuredImage.url) {
    return featuredImage.url;
  }
  return thumbnail || null;
};

const getCategoryLabel = (category) => {
  if (!category) return "";
  if (typeof category === "string") return category;
  return category.name || category.slug || "";
};

const getCategorySlug = (category) => {
  if (!category) return "";
  if (typeof category === "string") {
    return category.toLowerCase().trim().replace(/\s+/g, "-");
  }
  return category.slug || getCategorySlug(category.name || "");
};

const getPrimaryCategory = (blog) => {
  const category = blog?.categories?.[0];
  if (category) return getCategoryLabel(category);
  const tag = blog?.tags?.[0];
  if (tag) return getCategoryLabel(tag) || "Insight";
  return "Insight";
};

const getReadingMinutes = (blog) => {
  const value = Number.parseInt(String(blog?.readingTime ?? blog?.readTime ?? ""), 10);
  return Number.isFinite(value) && value > 0 ? value : 5;
};

const getExcerpt = (blog, maxLength = 150) => {
  const text = String(blog?.excerpt || blog?.content || "")
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  return text.length > maxLength ? `${text.slice(0, maxLength).trim()}…` : text;
};

const formatDate = (dateString) => {
  if (!dateString) return "Recent";
  const date = new Date(dateString);
  if (Number.isNaN(date.getTime())) return "Recent";
  return date.toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" });
};

const getBlogHref = (blog) => `/blog/${encodeURIComponent(blog.slug || blog._id || blog.id)}`;

function ArticleImage({ blog, priority = false, className = "" }) {
  const imageUrl = getImageUrl(blog.featuredImage, blog.thumbnail);
  return (
    <div className={`relative overflow-hidden bg-slate-100 ${className}`}>
      {imageUrl ? (
        <Image
          src={imageUrl}
          alt={blog.title || "A2IT article"}
          fill
          priority={priority}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 40vw"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
      ) : (
        <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(ellipse_at_75%_25%,rgba(37,99,235,0.22),transparent_42%),linear-gradient(135deg,#e8eef7,#f8fafc)]" />
      )}
    </div>
  );
}

export default function BlogListClient() {
  const [blogs, setBlogs] = useState([]);
  const [featuredBlogs, setFeaturedBlogs] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [selectedCategory, setSelectedCategory] = useState("");
  const [searchInput, setSearchInput] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const postsSectionRef = useRef(null);

  useEffect(() => {
    const controller = new AbortController();
    const fetchFeatured = async () => {
      try {
        const response = await fetch(`${API}/api/blog?featured=true&limit=1`, { signal: controller.signal });
        if (!response.ok) return;
        const data = await response.json();
        setFeaturedBlogs(data.data || data.blogs || []);
      } catch (fetchError) {
        if (fetchError.name !== "AbortError") console.error("Failed to load featured article:", fetchError);
      }
    };
    fetchFeatured();
    return () => controller.abort();
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    const fetchCategories = async () => {
      try {
        const response = await fetch(`${API}/api/blog/categories`, { signal: controller.signal });
        if (!response.ok) return;
        const data = await response.json();
        setCategories(data.categories || []);
      } catch (fetchError) {
        if (fetchError.name !== "AbortError") console.error("Failed to load blog categories:", fetchError);
      }
    };
    fetchCategories();
    return () => controller.abort();
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    const fetchBlogs = async () => {
      setLoading(true);
      setError("");
      const params = new URLSearchParams({
        page: String(currentPage),
        limit: String(BLOGS_PER_PAGE),
        featured: "false",
      });
      if (selectedCategory) params.set("category", selectedCategory);
      if (searchQuery) params.set("q", searchQuery);

      try {
        const response = await fetch(`${API}/api/blog?${params.toString()}`, { signal: controller.signal });
        const data = await response.json();
        if (!response.ok) throw new Error(data.error || data.message || "Failed to load articles.");
        const posts = [...(data.data || data.blogs || [])];
        const demoMatchesCategory = !selectedCategory || selectedCategory === "web-development";
        const demoMatchesSearch = !searchQuery || `${DEMO_BLOG.title} ${DEMO_BLOG.excerpt} ${DEMO_BLOG.tags.join(" ")}`
          .toLowerCase()
          .includes(searchQuery.toLowerCase());
        const includeDemo = currentPage === 1 && demoMatchesCategory && demoMatchesSearch;
        if (includeDemo && !posts.some((post) => post.slug === DEMO_BLOG.slug)) {
          posts.push(DEMO_BLOG);
        }
        setBlogs(posts);
        const total = (data.total ?? data.pagination?.total ?? posts.length) + (includeDemo ? 1 : 0);
        setTotalPages(Math.max(1, Math.ceil(total / BLOGS_PER_PAGE)));
      } catch (fetchError) {
        if (fetchError.name !== "AbortError") {
          setError(fetchError.message || "Failed to load articles.");
          setBlogs([]);
        }
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    };
    fetchBlogs();
    return () => controller.abort();
  }, [currentPage, selectedCategory, searchQuery]);

  const scrollToPosts = () => {
    postsSectionRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const selectCategory = (slug) => {
    setSelectedCategory(slug);
    setCurrentPage(1);
    scrollToPosts();
  };

  const handleSearchSubmit = (event) => {
    event.preventDefault();
    setSearchQuery(searchInput.trim());
    setCurrentPage(1);
    scrollToPosts();
  };

  const clearSearch = () => {
    setSearchInput("");
    setSearchQuery("");
    setCurrentPage(1);
  };

  const featured = featuredBlogs[0];

  return (
    <main className="min-h-screen bg-[#f5f7fa] text-[#172033]">
      <section className="relative isolate overflow-hidden bg-[#07111f] text-white">
        <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-32 -z-10 h-[32rem] w-[32rem] rounded-full bg-blue-600/20 blur-[110px]" />
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 opacity-[0.06] bg-[linear-gradient(rgba(255,255,255,0.65)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.65)_1px,transparent_1px)] bg-[size:72px_72px]" />
        <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-18 lg:px-10 lg:py-20">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-300 sm:text-sm">A2IT insights</p>
            <h1 className="mt-4 text-balance text-4xl font-semibold leading-[1.08] tracking-[-0.045em] sm:text-5xl lg:text-6xl">
              Ideas and insight for what’s next.
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-slate-300 sm:text-lg sm:leading-8">
              Practical perspectives on software, digital commerce, business systems, and the technology helping businesses grow.
            </p>
            <form onSubmit={handleSearchSubmit} className="mt-8 max-w-2xl">
              <label htmlFor="blog-search" className="sr-only">Search articles</label>
              <div className="flex min-h-14 items-center gap-3 rounded-2xl border border-white/20 bg-white p-1.5 pl-4 shadow-xl shadow-black/20 focus-within:ring-4 focus-within:ring-blue-400/20">
                <Search aria-hidden="true" className="h-5 w-5 shrink-0 text-slate-400" />
                <input
                  id="blog-search"
                  type="search"
                  value={searchInput}
                  onChange={(event) => setSearchInput(event.target.value)}
                  placeholder="Search articles, topics, or ideas"
                  className="min-w-0 flex-1 bg-transparent text-sm text-slate-900 outline-none placeholder:text-slate-400 sm:text-base"
                />
                {searchInput && (
                  <button type="button" onClick={clearSearch} className="rounded-lg px-2 py-2 text-sm font-medium text-slate-500 transition hover:bg-slate-100 hover:text-slate-900">
                    Clear
                  </button>
                )}
                <button type="submit" className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-xl bg-blue-600 px-4 text-sm font-semibold text-white transition hover:bg-blue-700 sm:px-5">
                  Search <ArrowRight aria-hidden="true" className="h-4 w-4" />
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <section className="py-8 sm:py-10" aria-label="Article topics">
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
            <div className="mb-3 flex items-center justify-between gap-3">
              <h2 className="text-sm font-semibold text-[#172033] sm:text-base">Browse by topic</h2>
              {searchQuery && (
                <p className="text-xs text-slate-500 sm:text-sm">Results for <span className="font-semibold text-slate-700">“{searchQuery}”</span></p>
              )}
            </div>
            <div className="flex gap-2 overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible">
              <button
                type="button"
                onClick={() => selectCategory("")}
                aria-pressed={!selectedCategory}
                className={`shrink-0 rounded-lg border px-4 py-2.5 text-sm font-medium transition ${!selectedCategory ? "border-blue-600 bg-blue-600 text-white" : "border-slate-200 bg-white text-slate-700 hover:border-blue-200 hover:bg-blue-50"}`}
              >
                All articles
              </button>
              {categories.map((category) => {
                const slug = getCategorySlug(category);
                const active = selectedCategory === slug;
                return (
                  <button
                    key={category._id || slug || getCategoryLabel(category)}
                    type="button"
                    onClick={() => selectCategory(slug)}
                    aria-pressed={active}
                    className={`shrink-0 rounded-lg border px-4 py-2.5 text-sm font-medium transition ${active ? "border-blue-600 bg-blue-600 text-white" : "border-slate-200 bg-white text-slate-700 hover:border-blue-200 hover:bg-blue-50"}`}
                  >
                    {getCategoryLabel(category) || "Other"}
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {featured && (
          <section className="pb-10 sm:pb-14" aria-labelledby="featured-article-title">
            <div className="mb-5 flex items-end justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-blue-600">Editor’s pick</p>
                <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[#172033] sm:text-3xl">Featured article</h2>
              </div>
            </div>
            <Link href={getBlogHref(featured)} className="group grid overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-xl lg:grid-cols-[1.1fr_0.9fr]">
              <ArticleImage blog={featured} priority className="aspect-[16/10] min-h-56 sm:aspect-[16/9] lg:aspect-auto lg:min-h-[390px]" />
              <div className="flex flex-col justify-center p-5 sm:p-8 lg:p-10">
                <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500 sm:text-sm">
                  <span className="rounded-full bg-blue-50 px-3 py-1 text-blue-700">{getPrimaryCategory(featured)}</span>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1.5"><CalendarDays aria-hidden="true" className="h-4 w-4" />{formatDate(featured.publishDate || featured.createdAt)}</span>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1.5"><Clock3 aria-hidden="true" className="h-4 w-4" />{getReadingMinutes(featured)} min read</span>
                </div>
                <h2 id="featured-article-title" className="mt-5 text-balance text-2xl font-semibold leading-tight tracking-[-0.03em] text-[#172033] transition-colors group-hover:text-blue-700 sm:text-3xl lg:text-4xl">
                  {featured.title}
                </h2>
                <p className="mt-4 line-clamp-3 text-sm leading-6 text-slate-600 sm:text-base sm:leading-7">
                  {getExcerpt(featured, 220)}
                </p>
                <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-blue-700">
                  Read featured article <ArrowUpRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </div>
            </Link>
          </section>
        )}

        <section ref={postsSectionRef} className="scroll-mt-24 pb-14 sm:pb-20" aria-labelledby="latest-articles-title">
          <div className="mb-6 flex flex-col gap-3 sm:mb-8 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-blue-600">The latest</p>
              <h2 id="latest-articles-title" className="mt-2 text-2xl font-semibold tracking-tight text-[#172033] sm:text-3xl">Explore our articles</h2>
            </div>
            <p className="text-sm text-slate-500">Fresh thinking from the A2IT team</p>
          </div>

          {loading && (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3" aria-label="Loading articles">
              {Array.from({ length: 6 }, (_, index) => (
                <div key={index} className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
                  <div className="aspect-[16/10] animate-pulse bg-slate-200" />
                  <div className="space-y-3 p-5">
                    <div className="h-3 w-1/3 animate-pulse rounded bg-slate-200" />
                    <div className="h-5 w-4/5 animate-pulse rounded bg-slate-200" />
                    <div className="h-12 animate-pulse rounded bg-slate-100" />
                  </div>
                </div>
              ))}
            </div>
          )}

          {error && !loading && (
            <div role="alert" className="rounded-2xl border border-red-200 bg-white p-8 text-center">
              <h3 className="text-lg font-semibold text-[#172033]">We couldn’t load the articles</h3>
              <p className="mt-2 text-sm text-slate-600">Please refresh the page and try again.</p>
            </div>
          )}

          {!loading && !error && blogs.length === 0 && (
            <div className="rounded-2xl border border-slate-200 bg-white px-6 py-14 text-center">
              <h3 className="text-xl font-semibold text-[#172033]">No articles found</h3>
              <p className="mt-2 text-slate-600">{searchQuery ? `No results for “${searchQuery}”. Try another search or topic.` : "There are no articles in this topic yet. Check back soon."}</p>
              {(searchQuery || selectedCategory) && (
                <button type="button" onClick={() => { clearSearch(); selectCategory(""); }} className="mt-5 rounded-full bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700">
                  Clear filters
                </button>
              )}
            </div>
          )}

          {!loading && !error && blogs.length > 0 && (
            <>
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {blogs.map((blog) => (
                  <Link key={blog._id || blog.id} href={getBlogHref(blog)} className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg">
                    <ArticleImage blog={blog} className="aspect-[16/10]" />
                    <div className="flex flex-1 flex-col p-5">
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-medium text-slate-500">
                        <span className="rounded-full bg-blue-50 px-3 py-1 text-blue-700">{getPrimaryCategory(blog)}</span>
                        <span>{getReadingMinutes(blog)} min read</span>
                      </div>
                      <h3 className="mt-4 line-clamp-2 text-lg font-semibold leading-snug tracking-tight text-[#172033] transition-colors group-hover:text-blue-700 sm:text-xl">
                        {blog.title}
                      </h3>
                      <p className="mt-2 line-clamp-3 flex-1 text-sm leading-6 text-slate-600">{getExcerpt(blog, 150)}</p>
                      <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4 text-xs text-slate-500">
                        <span className="inline-flex items-center gap-1.5"><CalendarDays aria-hidden="true" className="h-4 w-4" />{formatDate(blog.publishDate || blog.createdAt || blog.publishedAt)}</span>
                        <span className="inline-flex items-center gap-1 font-semibold text-blue-700">Read article <ArrowRight aria-hidden="true" className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" /></span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>

              {totalPages > 1 && (
                <nav className="mt-10 flex flex-wrap items-center justify-center gap-2" aria-label="Article pages">
                  <button type="button" onClick={() => setCurrentPage((page) => Math.max(1, page - 1))} disabled={currentPage === 1} className="min-h-10 rounded-lg border border-slate-200 bg-white px-4 text-sm font-medium text-slate-700 transition hover:border-blue-200 hover:bg-blue-50 disabled:cursor-not-allowed disabled:opacity-50">
                    Previous
                  </button>
                  {Array.from({ length: Math.min(5, totalPages) }, (_, index) => {
                    const pageNumber = totalPages <= 5
                      ? index + 1
                      : currentPage <= 3
                        ? index + 1
                        : currentPage >= totalPages - 2
                          ? totalPages - 4 + index
                          : currentPage - 2 + index;
                    return (
                      <button key={pageNumber} type="button" onClick={() => setCurrentPage(pageNumber)} aria-current={currentPage === pageNumber ? "page" : undefined} className={`h-10 min-w-10 rounded-lg px-3 text-sm font-semibold transition ${currentPage === pageNumber ? "bg-blue-600 text-white" : "text-slate-700 hover:bg-blue-50 hover:text-blue-700"}`}>
                        {pageNumber}
                      </button>
                    );
                  })}
                  <button type="button" onClick={() => setCurrentPage((page) => Math.min(totalPages, page + 1))} disabled={currentPage === totalPages} className="min-h-10 rounded-lg border border-slate-200 bg-white px-4 text-sm font-medium text-slate-700 transition hover:border-blue-200 hover:bg-blue-50 disabled:cursor-not-allowed disabled:opacity-50">
                    Next
                  </button>
                </nav>
              )}
            </>
          )}
        </section>
      </div>

      <LaunchCTA
        label="Have a question about your next step?"
        title="Let’s put good ideas to work."
        description="Talk with A2IT about the technology, strategy, or digital experience your business needs next."
        buttonText="Talk to our team"
        compact
      />
    </main>
  );
}
