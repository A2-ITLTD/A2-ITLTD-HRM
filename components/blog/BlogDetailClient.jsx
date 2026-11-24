"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Check, Copy, Image as ImageIcon, Plus, Share2 } from "lucide-react";
import { FaFacebookF, FaWhatsapp } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";



const API = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

// Helper function to safely get image URL from featuredImage (object or string)
const getImageUrl = (featuredImage, thumbnail = null) => {
  if (!featuredImage && !thumbnail) return null;

  // If featuredImage is an object with url property
  if (featuredImage && typeof featuredImage === "object" && featuredImage.url) {
    return featuredImage.url;
  }

  // If featuredImage is a string
  if (featuredImage && typeof featuredImage === "string") {
    return featuredImage;
  }

  // Fall back to thumbnail
  return thumbnail || null;
};

const getReadingMinutes = (blog) => {
  const raw = blog?.readingTime ?? blog?.readTime;
  const parsed = Number.parseInt(String(raw ?? ""), 10);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : 5;
};

const getYouTubeVideoId = (url) => {
  try {
    const parsed = new URL(url);
    const host = parsed.hostname.replace("www.", "");

    if (host === "youtu.be") {
      return parsed.pathname.slice(1);
    }

    if (host === "youtube.com" || host === "m.youtube.com") {
      if (parsed.pathname.startsWith("/watch")) {
        return parsed.searchParams.get("v");
      }
      if (parsed.pathname.startsWith("/embed/")) {
        return parsed.pathname.split("/embed/")[1]?.split("/")[0] || null;
      }
      if (parsed.pathname.startsWith("/shorts/")) {
        return parsed.pathname.split("/shorts/")[1]?.split("/")[0] || null;
      }
    }
  } catch {
    return null;
  }

  return null;
};

function SectionHeading({ id, title, meta }) {
  return (
    <div className="mb-5 flex flex-wrap items-end justify-between gap-3 border-b border-slate-200 pb-4">
      <h2 id={id} className="text-xl font-semibold tracking-tight text-slate-950 sm:text-2xl">
        {title}
      </h2>
      {meta ? <span className="text-xs font-medium text-slate-500">{meta}</span> : null}
    </div>
  );
}

function AccordionItem({ item }) {
  return (
    <details className="group rounded-xl border border-slate-200 bg-white transition hover:border-blue-200">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-sm font-semibold text-slate-900 transition hover:bg-slate-50">
        <span>{item.title}</span>
        <Plus aria-hidden="true" className="h-4 w-4 shrink-0 text-blue-700 transition-transform group-open:rotate-45" />
      </summary>
      <div
        className="border-t border-slate-100 px-5 py-4 text-sm leading-7 text-slate-600"
        dangerouslySetInnerHTML={{ __html: item.content }}
      />
    </details>
  );
}

export default function BlogDetailClient({ slug }) {
  const [blog, setBlog] = useState(null);
  const [relatedBlogs, setRelatedBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [lightboxImage, setLightboxImage] = useState(null);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [linkCopied, setLinkCopied] = useState(false);

  useEffect(() => {
    if (!slug) return;

    const fetchBlog = async () => {
      setLoading(true);
      setError(null);
      try {
        const resp = await fetch(`${API}/api/blog/${slug}`);
        const data = await resp.json();

        if (!resp.ok) {
          throw new Error(data.error || "Blog not found");
        }

        // API returns both 'blog' and 'post' for compatibility
        const blogData = data.blog || data.post;
        setBlog(blogData);

        // Fetch related blogs
        try {
          const relResp = await fetch(
            `${API}/api/blog/${slug}/related?limit=3`,
          );
          if (relResp.ok) {
            const relData = await relResp.json();
            setRelatedBlogs(relData.blogs || relData.relatedPosts || []);
          }
        } catch (relError) {
          console.error("Error fetching related blogs:", relError);
        }
      } catch (err) {
        console.error("Error fetching blog:", err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchBlog();
  }, [slug]);

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
    });
  };

  const truncateText = (text, maxLength = 100) => {
    if (!text) return "";
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength).trim() + "...";
  };

  // Share functions
  const shareOnFacebook = () => {
    const url = encodeURIComponent(window.location.href);
    window.open(
      `https://www.facebook.com/sharer/sharer.php?u=${url}`,
      "_blank",
      "width=600,height=400",
    );
  };

  const shareOnTwitter = () => {
    const url = encodeURIComponent(window.location.href);
    const text = encodeURIComponent(blog?.title || "");
    window.open(
      `https://twitter.com/intent/tweet?url=${url}&text=${text}`,
      "_blank",
      "width=600,height=400",
    );
  };

  const shareOnWhatsApp = () => {
    const url = encodeURIComponent(window.location.href);
    const text = encodeURIComponent(blog?.title || "");
    window.open(`https://wa.me/?text=${text}%20${url}`, "_blank");
  };

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setLinkCopied(true);
      window.setTimeout(() => setLinkCopied(false), 2000);
    } catch (copyError) {
      console.error("Could not copy article link:", copyError);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex justify-center items-center py-20">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-cyan-500 border-t-transparent"></div>
      </div>
    );
  }

  if (error || !blog) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col justify-center items-center py-20 px-4">
        <div className="text-6xl mb-4">😔</div>
        <h1 className="text-2xl font-semibold text-gray-800 mb-2">
          Blog Not Found
        </h1>
        <p className="text-gray-500 mb-6">
          {error || "The blog you are looking for does not exist."}
        </p>
        <Link
          href="/blog"
          className="px-6 py-2 bg-cyan-600 text-white rounded-full hover:bg-cyan-700 transition-colors"
        >
          Back to Blog
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <div className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-5 py-4 sm:px-8 lg:px-10">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-slate-500">
            <Link href="/" className="transition hover:text-blue-700">Home</Link>
            <span aria-hidden="true">/</span>
            <Link href="/blog" className="transition hover:text-blue-700">Ideas &amp; Insights</Link>
            <span aria-hidden="true">/</span>
            <span className="max-w-[45vw] truncate font-medium text-slate-800">{blog.title}</span>
          </nav>
        </div>
      </div>

      <article className="pb-14 sm:pb-20">
        <header className="mx-auto max-w-[1044px] px-5 pb-6 pt-10 sm:px-8 sm:pb-8 sm:pt-16 lg:px-0 lg:pt-20">
          <Link href="/blog" className="inline-flex items-center gap-2 text-sm font-semibold text-blue-700 transition hover:text-blue-900">
            <span aria-hidden="true">←</span> Ideas &amp; Insights
          </Link>
          {blog.categories?.[0] && (
            <p className="mt-8 text-xs font-bold uppercase tracking-[0.18em] text-blue-700">
              {blog.categories[0]?.name || blog.categories[0]}
            </p>
          )}
          <h1 className="mt-4 text-balance text-4xl font-semibold leading-[1.08] tracking-[-0.045em] text-slate-950 sm:text-5xl lg:text-6xl">
            {blog.title}
          </h1>
          {blog.excerpt && (
            <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-600 sm:text-xl sm:leading-9">
              {blog.excerpt}
            </p>
          )}
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4 border-t border-slate-200 pt-6">
            <div className="flex items-center gap-3">
              <div className="relative h-11 w-11 overflow-hidden rounded-full border border-slate-200 bg-white">
                <Image src={blog.author?.avatar || "/logo/A2ITLogo.png"} alt="" fill className="object-contain p-1" />
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-900">{blog.author?.name || "A2IT Ltd"}</p>
                <p className="mt-0.5 text-xs text-slate-500">A2IT Editorial Team</p>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-slate-500">
              <span>{formatDate(blog.publishDate || blog.createdAt || blog.publishedAt)}</span>
              <span>{getReadingMinutes(blog)} min read</span>
            </div>
          </div>
        </header>

        {getImageUrl(blog.featuredImage, blog.thumbnail) && (
          <figure className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
            <div className="relative aspect-[16/9] overflow-hidden rounded-2xl bg-slate-100 sm:rounded-3xl">
              <Image
                src={getImageUrl(blog.featuredImage, blog.thumbnail)}
                alt={blog.title}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 1280px"
                priority
              />
            </div>
          </figure>
        )}

        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-5 pt-6 sm:px-8 sm:pt-8 lg:grid-cols-[minmax(0,760px)_220px] lg:justify-center lg:gap-16 lg:px-10">
          <div
            className="blog-article-content min-w-0 [&>*:first-child]:mt-0 [&_img]:max-w-full text-[17px] leading-8 text-slate-700 sm:text-[18px] sm:leading-[1.9] [&_a]:font-medium [&_a]:text-blue-700 [&_a]:underline [&_a]:underline-offset-4 [&_blockquote]:my-10 [&_blockquote]:border-l-4 [&_blockquote]:border-blue-600 [&_blockquote]:pl-6 [&_blockquote]:text-xl [&_blockquote]:font-medium [&_blockquote]:leading-8 [&_blockquote]:text-slate-900 [&_h2]:mb-4 [&_h2]:mt-12 [&_h2]:text-2xl [&_h2]:font-semibold [&_h2]:leading-tight [&_h2]:tracking-tight [&_h2]:text-slate-950 sm:[&_h2]:text-3xl [&_h3]:mb-3 [&_h3]:mt-9 [&_h3]:text-xl [&_h3]:font-semibold [&_h3]:text-slate-950 [&_img]:my-8 [&_img]:h-auto [&_img]:rounded-xl [&_li]:my-2 [&_ol]:my-6 [&_ol]:list-decimal [&_ol]:pl-6 [&_p]:my-6 [&_strong]:font-semibold [&_strong]:text-slate-950 [&_ul]:my-6 [&_ul]:list-disc [&_ul]:pl-6"
            dangerouslySetInnerHTML={{ __html: blog.content }}
          />
          <aside className="hidden lg:block">
            <div className="sticky top-28 border-t-2 border-blue-600 pt-5">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-slate-500">About this article</p>
              <p className="mt-3 text-sm leading-6 text-slate-600">Practical perspectives from the A2IT team on technology, digital experiences, and business growth.</p>
              <Link href="/blog" className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-blue-700 hover:text-blue-900">
                More insights <span aria-hidden="true">→</span>
              </Link>
            </div>
          </aside>
        </div>

        {/* Article gallery */}
        {blog.additionalImages && blog.additionalImages.length > 0 && (
          <section className="mx-auto mb-12 max-w-[1044px] px-5 sm:px-8 lg:px-0" aria-labelledby="article-gallery-title">
            <SectionHeading
              id="article-gallery-title"
              title="Gallery"
              meta={`${blog.additionalImages.length} images`}
            />
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
              {blog.additionalImages.map((image, index) => (
                <button
                  key={image.url || index}
                  type="button"
                  onClick={() => {
                    setLightboxImage(image.url);
                    setLightboxOpen(true);
                  }}
                  className="group relative aspect-[4/3] overflow-hidden rounded-xl border border-slate-200 bg-slate-100 transition hover:border-blue-200"
                >
                  <Image
                    src={image.url}
                    alt={`${blog.title} - image ${index + 1}`}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 640px) 50vw, 33vw"
                  />
                  <span className="absolute bottom-2 right-2 rounded-md bg-white/90 px-2 py-1 text-xs font-medium text-slate-700 opacity-0 transition group-hover:opacity-100">
                    View
                  </span>
                </button>
              ))}
            </div>
          </section>
        )}

        {/* Enhanced Videos */}
        {blog.videos && blog.videos.length > 0 && (
          <div className="mb-12">
            <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-4">
              <div className="text-center mb-8">
                <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
                  Videos
                </h3>
                <div className="w-16 h-1 bg-gradient-to-r from-blue-400 to-cyan-400 mx-auto rounded-full"></div>
              </div>
              <div className="grid grid-cols-1 gap-8">
                {blog.videos.map((video, index) => {
                  const youtubeId = getYouTubeVideoId(video.url);

                  const VideoPlayer = () => {
                    const [isPlaying, setIsPlaying] = React.useState(false);
                    const [youtubeStarted, setYoutubeStarted] =
                      React.useState(false);
                    const videoRef = React.useRef(null);

                    const handlePlayPause = () => {
                      if (videoRef.current) {
                        if (isPlaying) {
                          videoRef.current.pause();
                        } else {
                          videoRef.current.play();
                        }
                      }
                    };

                    if (youtubeId) {
                      return (
                        <div className="relative aspect-video sm:aspect-[21/9] rounded-xl overflow-hidden shadow-xl group bg-black">
                          {!youtubeStarted ? (
                            <button
                              type="button"
                              onClick={() => setYoutubeStarted(true)}
                              className="absolute inset-0 w-full h-full"
                              aria-label={`Play video ${index + 1}`}
                            >
                              <img
                                src={`https://img.youtube.com/vi/${youtubeId}/hqdefault.jpg`}
                                alt={`Video ${index + 1}`}
                                className="w-full h-full object-cover"
                              />
                              <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                                <div className="w-12 sm:w-16 md:w-20 h-12 sm:h-16 md:h-20 bg-red-600 hover:bg-red-700 rounded-full flex items-center justify-center shadow-2xl transform hover:scale-110 transition-all duration-300">
                                  <svg
                                    className="w-8 h-8 text-white ml-1"
                                    fill="currentColor"
                                    viewBox="0 0 24 24"
                                  >
                                    <path d="M8 5v14l11-7z" />
                                  </svg>
                                </div>
                              </div>
                            </button>
                          ) : (
                            <iframe
                              className="w-full h-full"
                              src={`https://www.youtube.com/embed/${youtubeId}?autoplay=1&rel=0`}
                              title={`YouTube video ${index + 1}`}
                              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                              referrerPolicy="strict-origin-when-cross-origin"
                              allowFullScreen
                            />
                          )}
                        </div>
                      );
                    }

                    return (
                      <div className="relative aspect-video sm:aspect-[21/9] rounded-xl overflow-hidden shadow-xl group">
                        {/* Video Element */}
                        <video
                          ref={videoRef}
                          src={video.url}
                          className="w-full h-full object-cover rounded-xl"
                          preload="metadata"
                          onPlay={() => setIsPlaying(true)}
                          onPause={() => setIsPlaying(false)}
                          onEnded={() => setIsPlaying(false)}
                          controls={isPlaying}
                        >
                          Your browser does not support the video tag.
                        </video>

                        {/* YouTube-like Interface Overlay - Only when not playing */}
                        {!isPlaying && (
                          <div
                            className="absolute inset-0 flex items-center justify-center cursor-pointer transition-all duration-300"
                            onClick={handlePlayPause}
                          >
                            {/* Large Play Button */}
                            <div className="w-12 sm:w-16 md:w-20 h-12 sm:h-16 md:h-20 bg-red-600 hover:bg-red-700 rounded-full flex items-center justify-center shadow-2xl transform hover:scale-110 transition-all duration-300">
                              <svg
                                className="w-8 h-8 text-white ml-1"
                                fill="currentColor"
                                viewBox="0 0 24 24"
                              >
                                <path d="M8 5v14l11-7z" />
                              </svg>
                            </div>
                          </div>
                        )}

                        {/* Video Info Bar */}
                        <div className="absolute top-2 sm:top-4 left-2 sm:left-4 right-2 sm:right-4">
                          <div className="flex items-center justify-between">
                            <div className="bg-black/70 backdrop-blur-sm rounded-lg px-2 sm:px-4 py-1.5 sm:py-2">
                              <div className="flex items-center gap-1 sm:gap-2 text-white">
                                <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                                <span className="text-xs sm:text-sm font-medium">
                                  Video Content
                                </span>
                              </div>
                            </div>

                            <div className="bg-black/70 backdrop-blur-sm rounded-lg px-2 sm:px-3 py-1 sm:py-1.5">
                              <div className="flex items-center gap-1 sm:gap-2 text-white text-xs">
                                <svg
                                  className="w-3 sm:w-4 h-3 sm:h-4"
                                  fill="none"
                                  stroke="currentColor"
                                  viewBox="0 0 24 24"
                                >
                                  <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth="2"
                                    d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"
                                  />
                                </svg>
                                <span>HD</span>
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Bottom Controls Bar */}
                        <div className="absolute bottom-2 sm:bottom-4 left-2 sm:left-4 right-2 sm:right-4">
                          <div className="bg-black/70 backdrop-blur-sm rounded-lg p-2 sm:p-3">
                            <div className="flex items-center justify-between text-white">
                              <div className="flex items-center gap-3">
                                <button
                                  onClick={handlePlayPause}
                                  className="w-8 h-8 hover:bg-white/20 rounded-full flex items-center justify-center transition-colors"
                                >
                                  {isPlaying ? (
                                    <svg
                                      className="w-4 h-4"
                                      fill="currentColor"
                                      viewBox="0 0 24 24"
                                    >
                                      <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" />
                                    </svg>
                                  ) : (
                                    <svg
                                      className="w-4 h-4 ml-0.5"
                                      fill="currentColor"
                                      viewBox="0 0 24 24"
                                    >
                                      <path d="M8 5v14l11-7z" />
                                    </svg>
                                  )}
                                </button>

                                <span className="text-sm font-medium">
                                  Video {index + 1}
                                </span>
                              </div>

                              <div className="flex items-center gap-3 text-xs opacity-70">
                                <span>
                                  {isPlaying ? "Playing..." : "Click to play"}
                                </span>
                                <svg
                                  className="w-4 h-4"
                                  fill="none"
                                  stroke="currentColor"
                                  viewBox="0 0 24 24"
                                >
                                  <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth="2"
                                    d="M15 3h4a2 2 0 012 2v14a2 2 0 01-2 2h-4m-6 0H5a2 2 0 01-2-2V5a2 2 0 012-2h4m0 0V3m0 14V3"
                                  />
                                </svg>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  };

                  return <VideoPlayer key={index} />;
                })}
              </div>
            </div>
          </div>
        )}

        {/* Dynamic sections: steps as a list, FAQ/accordion as one clean accordion */}
        {blog.dynamicSections && blog.dynamicSections.length > 0 && (
          <div className="mx-auto mb-12 max-w-[1044px] space-y-10 px-5 sm:px-8 lg:px-0">
            {blog.dynamicSections.map((section, index) => {
              const title =
                section.title ||
                (section.type === "faq"
                  ? "Frequently asked questions"
                  : section.type === "steps"
                    ? "Steps"
                    : "More details");

              return (
                <section key={`${section.type}-${index}`} aria-labelledby={`article-section-${index}`}>
                  <SectionHeading
                    id={`article-section-${index}`}
                    title={title}
                    meta={`${section.items?.length || 0} ${section.type === "steps" ? "steps" : "questions"}`}
                  />
                  {section.type === "steps" ? (
                    <ol className="space-y-4">
                      {section.items.map((item, i) => (
                        <li
                          key={i}
                          className="flex gap-4 rounded-xl border border-slate-200 bg-white p-5"
                        >
                          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-50 text-sm font-semibold text-blue-700">
                            {i + 1}
                          </span>
                          <div className="min-w-0">
                            <h3 className="font-semibold text-slate-900">{item.title}</h3>
                            <div
                              className="mt-2 text-sm leading-7 text-slate-600"
                              dangerouslySetInnerHTML={{ __html: item.content }}
                            />
                          </div>
                        </li>
                      ))}
                    </ol>
                  ) : (
                    <div className="space-y-3">
                      {section.items.map((item, i) => (
                        <AccordionItem key={i} item={item} />
                      ))}
                    </div>
                  )}
                </section>
              );
            })}
          </div>
        )}

        {/* Enhanced Tags */}
        {blog.tags && blog.tags.length > 0 && (
          <section className="mx-auto mt-12 max-w-3xl border-t border-slate-200 pt-7" aria-labelledby="related-topics-title">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:gap-8">
              <div className="shrink-0">
                <h2 id="related-topics-title" className="text-sm font-semibold text-slate-900">Related topics</h2>
                <p className="mt-1 text-xs text-slate-500">Explore more ideas</p>
              </div>
              <div className="flex flex-wrap gap-2">
                {blog.tags.map((tag) => (
                  <Link
                    key={tag}
                    href={`/blog?tag=${encodeURIComponent(tag)}`}
                    className="rounded-full border border-slate-200 bg-white px-3.5 py-2 text-sm font-medium text-slate-600 transition hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                  >
                    {tag}
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}
      </article>

      {/* Related articles */}
      {relatedBlogs.length > 0 && (
        <section className="border-t border-slate-200 bg-slate-50 py-12 sm:py-16" aria-labelledby="related-articles-title">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
            <SectionHeading
              id="related-articles-title"
              title="Related articles"
              meta={`${relatedBlogs.length} more reads`}
            />
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {relatedBlogs.map((relBlog) => (
                <Link
                  key={relBlog._id || relBlog.id}
                  href={`/blog/${relBlog.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-xl border border-slate-200 bg-white transition hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-md"
                >
                  <div className="relative aspect-[16/10] bg-slate-100">
                    {getImageUrl(relBlog.featuredImage, relBlog.thumbnail) ? (
                      <Image
                        src={getImageUrl(relBlog.featuredImage, relBlog.thumbnail)}
                        alt={relBlog.title}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                        sizes="(max-width: 640px) 100vw, 33vw"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center text-slate-400">
                        <ImageIcon aria-hidden="true" className="h-8 w-8" />
                      </div>
                    )}
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <div className="flex flex-wrap gap-2">
                      {relBlog.categories?.length ? (
                        <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600">
                          {relBlog.categories[0].name || relBlog.categories[0]}
                        </span>
                      ) : null}
                      {relBlog.isFeatured ? (
                        <span className="rounded-full bg-blue-50 px-2.5 py-1 text-xs font-medium text-blue-700">
                          Featured
                        </span>
                      ) : null}
                    </div>
                    <h3 className="mt-3 line-clamp-2 text-lg font-semibold leading-snug text-slate-950 transition group-hover:text-blue-700">
                      {relBlog.title}
                    </h3>
                    <p className="mt-2 line-clamp-2 flex-1 text-sm leading-6 text-slate-600">
                      {truncateText(
                        relBlog.excerpt || relBlog.content?.replace(/<[^>]*>/g, ""),
                        100,
                      )}
                    </p>
                    <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-blue-700">
                      Read article
                      <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Enhanced Share */}
      <section className="mx-auto mb-16 max-w-7xl px-5 sm:px-8 lg:px-10" aria-labelledby="share-article-title">
        <div className="mx-auto flex max-w-4xl flex-col gap-5 rounded-2xl border border-slate-200 bg-slate-50 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
          <div className="flex items-start gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-blue-700 shadow-sm ring-1 ring-slate-200">
              <Share2 aria-hidden="true" className="h-5 w-5" />
            </span>
            <div>
              <h2 id="share-article-title" className="text-base font-semibold text-slate-900">Share this article</h2>
              <p className="mt-1 text-sm text-slate-500">Pass it along to someone who might find it useful.</p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={shareOnFacebook}
              className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-slate-200 bg-white px-3.5 text-sm font-medium text-slate-700 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700"
              aria-label="Share on Facebook"
            >
              <FaFacebookF aria-hidden="true" className="h-4 w-4 text-blue-700" /> Facebook
            </button>
            <button
              onClick={shareOnTwitter}
              className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-slate-200 bg-white px-3.5 text-sm font-medium text-slate-700 transition hover:border-slate-400 hover:bg-slate-100"
              aria-label="Share on X"
            >
              <FaXTwitter aria-hidden="true" className="h-4 w-4" /> X
            </button>
            <button
              onClick={shareOnWhatsApp}
              className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-slate-200 bg-white px-3.5 text-sm font-medium text-slate-700 transition hover:border-green-200 hover:bg-green-50 hover:text-green-700"
              aria-label="Share on WhatsApp"
            >
              <FaWhatsapp aria-hidden="true" className="h-4 w-4 text-green-700" /> WhatsApp
            </button>
            <button
              onClick={copyLink}
              className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-blue-700 px-3.5 text-sm font-semibold text-white transition hover:bg-blue-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
              aria-label="Copy link"
            >
              {linkCopied ? <Check aria-hidden="true" className="h-4 w-4" /> : <Copy aria-hidden="true" className="h-4 w-4" />}
              {linkCopied ? "Copied" : "Copy link"}
            </button>
          </div>
        </div>

        {/* Back to Blog */}
        <div className="mx-auto max-w-4xl px-4 pb-12 pt-2 sm:px-6 lg:px-8">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-cyan-600 hover:text-cyan-700 font-medium transition-colors"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M10 19l-7-7m0 0l7-7m-7 7h18"
              />
            </svg>
            Back to all articles
          </Link>
        </div>

        {/* Lightbox Modal */}
        {lightboxOpen && (
          <div
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setLightboxOpen(false)}
          >
            <div
              className="relative max-w-4xl max-h-[90vh] bg-white rounded-xl overflow-hidden shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                onClick={() => setLightboxOpen(false)}
                className="absolute top-4 right-4 z-10 w-10 h-10 bg-black/50 hover:bg-black/70 text-white rounded-full flex items-center justify-center transition-colors"
              >
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>

              {/* Lightbox Image */}
              <div className="relative w-full h-[80vh] sm:h-[70vh] lg:h-[80vh]">
                <img
                  src={lightboxImage}
                  alt="Lightbox image"
                  className="w-full h-full object-contain"
                />
              </div>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
