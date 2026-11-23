"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Check, Copy, Share2 } from "lucide-react";
import { DEMO_BLOG } from "@/lib/demoBlog";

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
        if (slug === DEMO_BLOG.slug && !resp.ok) {
          setBlog(DEMO_BLOG);
          setRelatedBlogs([]);
          return;
        }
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
        if (slug === DEMO_BLOG.slug) {
          setBlog(DEMO_BLOG);
          setRelatedBlogs([]);
          return;
        }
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
        <header className="mx-auto max-w-4xl px-5 pb-8 pt-10 sm:px-8 sm:pb-12 sm:pt-16 lg:px-10 lg:pt-20">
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

        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-5 pt-10 sm:px-8 sm:pt-14 lg:grid-cols-[minmax(0,760px)_220px] lg:justify-center lg:gap-16 lg:px-10">
          <div
            className="blog-article-content min-w-0 text-[17px] leading-8 text-slate-700 sm:text-[18px] sm:leading-[1.9] [&_a]:font-medium [&_a]:text-blue-700 [&_a]:underline [&_a]:underline-offset-4 [&_blockquote]:my-10 [&_blockquote]:border-l-4 [&_blockquote]:border-blue-600 [&_blockquote]:pl-6 [&_blockquote]:text-xl [&_blockquote]:font-medium [&_blockquote]:leading-8 [&_blockquote]:text-slate-900 [&_h2]:mb-4 [&_h2]:mt-12 [&_h2]:text-2xl [&_h2]:font-semibold [&_h2]:leading-tight [&_h2]:tracking-tight [&_h2]:text-slate-950 sm:[&_h2]:text-3xl [&_h3]:mb-3 [&_h3]:mt-9 [&_h3]:text-xl [&_h3]:font-semibold [&_h3]:text-slate-950 [&_img]:my-8 [&_img]:h-auto [&_img]:rounded-xl [&_li]:my-2 [&_ol]:my-6 [&_ol]:list-decimal [&_ol]:pl-6 [&_p]:my-6 [&_strong]:font-semibold [&_strong]:text-slate-950 [&_ul]:my-6 [&_ul]:list-disc [&_ul]:pl-6"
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

        {/* Enhanced Additional Images Gallery */}
        {blog.additionalImages && blog.additionalImages.length > 0 && (
          <div className="mb-8">
            <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-4">
              <div className="text-center mb-8">
                <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 mb-2">
                  Explore more by visualizing
                </h3>
                <div className="w-16 h-1 bg-gradient-to-r from-blue-400 to-cyan-400 mx-auto rounded-full"></div>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 lg:gap-6">
                {blog.additionalImages.map((image, index) => (
                  <div
                    key={index}
                    className="group relative aspect-[4/3] rounded-xl overflow-hidden bg-gray-100 shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer"
                    onClick={() => {
                      setLightboxImage(image.url);
                      setLightboxOpen(true);
                    }}
                  >
                    <Image
                      src={image.url}
                      alt={`Gallery image ${index + 1}`}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-500"
                      sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, 33vw"
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-300 flex items-center justify-center">
                      <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <svg
                          className="w-6 h-6 text-white"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="3"
                            d="M12 6v6m0 0v6m0-6h6m-6 0H6"
                          />
                        </svg>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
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

        {/* Enhanced Dynamic Sections - Steps First, then FAQ and Accordion */}
        {blog.dynamicSections && blog.dynamicSections.length > 0 && (
          <div className="mb-12 space-y-8">
            {/* Steps Section */}
            {blog.dynamicSections
              .filter((section) => section.type === "steps")
              .map((section, index) => (
                <div
                  key={`steps-${index}`}
                  className="bg-white rounded-2xl shadow-lg border border-gray-100 p-4 sm:p-6 md:p-8"
                >
                  <div className="text-center mb-8">
                    <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2 capitalize">
                      {section.type}
                    </h3>
                    <div className="w-16 h-1 bg-gradient-to-r from-blue-400 to-cyan-400 mx-auto rounded-full"></div>
                  </div>

                  <div className="space-y-6">
                    {section.items.map((item, i) => (
                      <div
                        key={i}
                        className="flex gap-2 sm:gap-4 items-start p-3 sm:p-5 bg-gradient-to-r from-gray-50 to-gray-50/50 rounded-xl border border-gray-200/50"
                      >
                        <div className="flex-shrink-0 w-8 sm:w-9 md:w-12 h-8 sm:h-9 md:h-12 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-full flex items-center justify-center font-semibold text-xs sm:text-sm md:text-lg shadow-lg">
                          {i + 1}
                        </div>
                        <div className="flex-1 min-w-0">
                          <h4 className="font-bold text-base sm:text-lg text-gray-900 mb-2">
                            {item.title}
                          </h4>
                          <div
                            className="text-gray-700 leading-relaxed text-sm sm:text-base"
                            dangerouslySetInnerHTML={{ __html: item.content }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}

            {/* FAQ Section */}
            {blog.dynamicSections
              .filter((section) => section.type === "faq")
              .map((section, index) => (
                <div
                  key={`faq-${index}`}
                  className="bg-white rounded-2xl shadow-lg border border-gray-100 p-4 sm:p-6 md:p-8"
                >
                  <div className="text-center mb-8">
                    <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2 capitalize">
                      FAQ
                    </h3>
                    <div className="w-16 h-1 bg-gradient-to-r from-blue-400 to-cyan-400 mx-auto rounded-full"></div>
                  </div>

                  <div className="space-y-4">
                    {section.items.map((item, i) => (
                      <details
                        key={i}
                        className="group border border-gray-200 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow"
                      >
                        <summary className="flex justify-between items-center cursor-pointer p-6 text-gray-900 font-semibold group-open:bg-gradient-to-r group-open:from-blue-50 group-open:to-cyan-50 hover:bg-gray-50 transition-all">
                          <span className="text-lg">{item.title}</span>
                          <svg
                            className="w-6 h-6 transform group-open:rotate-180 transition-transform text-blue-500"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth="2"
                              d="M19 9l-7 7-7-7"
                            />
                          </svg>
                        </summary>
                        <div
                          className="px-6 pb-6 pt-2 text-gray-600 leading-relaxed"
                          dangerouslySetInnerHTML={{ __html: item.content }}
                        />
                      </details>
                    ))}
                  </div>
                </div>
              ))}

            {/* Accordion Section */}
            {blog.dynamicSections
              .filter((section) => section.type === "accordion")
              .map((section, index) => (
                <div
                  key={`accordion-${index}`}
                  className="bg-white rounded-2xl shadow-lg border border-gray-100 p-8"
                >
                  <div className="text-center mb-8">
                    <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2 capitalize">
                      {section.type}
                    </h3>
                    <div className="w-16 h-1 bg-gradient-to-r from-blue-400 to-cyan-400 mx-auto rounded-full"></div>
                  </div>

                  <div className="space-y-4">
                    {section.items.map((item, i) => (
                      <details
                        key={i}
                        className="group border border-gray-200 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow"
                      >
                        <summary className="flex justify-between items-center cursor-pointer p-6 text-gray-900 font-semibold group-open:bg-gradient-to-r group-open:from-blue-50 group-open:to-cyan-50 hover:bg-gray-50 transition-all">
                          <span className="text-lg">{item.title}</span>
                          <svg
                            className="w-6 h-6 transform group-open:rotate-180 transition-transform text-blue-500"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth="2"
                              d="M19 9l-7 7-7-7"
                            />
                          </svg>
                        </summary>
                        <div
                          className="px-6 pb-6 pt-2 text-gray-600 leading-relaxed"
                          dangerouslySetInnerHTML={{ __html: item.content }}
                        />
                      </details>
                    ))}
                  </div>
                </div>
              ))}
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
                    href={`/blog`}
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

      {/* Enhanced Related Blogs */}
      {relatedBlogs.length > 0 && (
        <section className="bg-gradient-to-r from-blue-50 to-cyan-50 py-4 sm:py-4 md:py-6 lg:py-10">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-4 md:mb-8">
              <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 mb-2">
                You Might Also Like
              </h2>
              <p className="text-gray-600 max-w-4xl mx-auto text-sm md:text-base px-4">
                Discover more insightful articles and expert reviews to enhance
                your tech knowledge
              </p>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
              {relatedBlogs.map((relBlog) => (
                <Link
                  key={relBlog._id || relBlog.id}
                  href={`/blog/${relBlog.slug}`}
                  className="group bg-white rounded-xl md:rounded-2xl overflow-hidden shadow-md md:shadow-lg hover:shadow-xl md:hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 md:hover:-translate-y-2"
                >
                  <div className="relative aspect-[16/10] overflow-hidden bg-gray-100">
                    {getImageUrl(relBlog.featuredImage, relBlog.thumbnail) ? (
                      <Image
                        src={getImageUrl(
                          relBlog.featuredImage,
                          relBlog.thumbnail,
                        )}
                        alt={relBlog.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-blue-100 to-cyan-100">
                        <div className="text-center">
                          <div className="text-3xl md:text-4xl mb-2">📱</div>
                          <span className="text-blue-600 font-semibold text-sm md:text-base">
                            Electronics
                          </span>
                        </div>
                      </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </div>
                  <div className="px-4 py-2 md:px-6">
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      {relBlog.categories && relBlog.categories.length > 0 && (
                        <span className="inline-block bg-gradient-to-r from-blue-100 to-cyan-100 text-blue-700 text-xs font-semibold px-2 md:px-3 py-1 rounded-full">
                          {relBlog.categories[0].name || relBlog.categories[0]}
                        </span>
                      )}
                      {relBlog.isFeatured && (
                        <span className="inline-block bg-gradient-to-r from-yellow-100 to-yellow-200 text-yellow-700 text-xs font-semibold px-2 md:px-3 py-1 rounded-full">
                          ⭐ Featured
                        </span>
                      )}
                    </div>
                    <h3 className="font-bold text-base md:text-lg text-gray-900 group-hover:text-cyan-700 transition-colors line-clamp-2 mb-2 leading-tight">
                      {relBlog.title}
                    </h3>
                    <p className="text-gray-600 text-xs md:text-sm mb-1 md:mb-2 line-clamp-2 md:line-clamp-3 leading-relaxed">
                      {truncateText(
                        relBlog.excerpt ||
                          relBlog.content?.replace(/<[^>]*>/g, ""),
                        100,
                      )}
                    </p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center text-cyan-600 group-hover:text-cyan-700 transition-colors ">
                        <span className="text-xs md:text-sm font-semibold mr-1">
                          Read More
                        </span>
                        <svg
                          className="w-3 h-3 md:w-4 md:h-4 transform group-hover:translate-x-1 transition-transform"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M9 5l7 7-7 7"
                          />
                        </svg>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Enhanced Share */}
      <section className="mx-auto mb-10 max-w-7xl px-5 sm:px-8 lg:px-10" aria-labelledby="share-article-title">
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
              <span aria-hidden="true" className="font-bold text-blue-700">f</span> Facebook
            </button>
            <button
              onClick={shareOnTwitter}
              className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-slate-200 bg-white px-3.5 text-sm font-medium text-slate-700 transition hover:border-slate-400 hover:bg-slate-100"
              aria-label="Share on X"
            >
              <span aria-hidden="true" className="font-semibold">𝕏</span> X
            </button>
            <button
              onClick={shareOnWhatsApp}
              className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-slate-200 bg-white px-3.5 text-sm font-medium text-slate-700 transition hover:border-green-200 hover:bg-green-50 hover:text-green-700"
              aria-label="Share on WhatsApp"
            >
              <span aria-hidden="true" className="font-bold text-green-700">WA</span> WhatsApp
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
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6 md:py-8">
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
