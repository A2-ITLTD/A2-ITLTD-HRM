"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Play } from "lucide-react";
import Loading from "@/components/shared/Loading";

const API_BASE = process.env.NEXT_PUBLIC_API_URL;
const INITIAL_VISIBLE = 12;
const LOAD_STEP = 8;

const galleryTileSizes = [
  "lg:col-span-2 lg:row-span-2",
  "lg:col-span-1 lg:row-span-2",
  "lg:col-span-1 lg:row-span-3",
  "lg:col-span-2 lg:row-span-2",
  "lg:col-span-1 lg:row-span-3",
  "lg:col-span-2 lg:row-span-2",
  "lg:col-span-1 lg:row-span-2",
  "lg:col-span-1 lg:row-span-2",
  "lg:col-span-1 lg:row-span-2",
  "lg:col-span-2 lg:row-span-3",
  "lg:col-span-1 lg:row-span-2",
  "lg:col-span-1 lg:row-span-2",
  "lg:col-span-2 lg:row-span-3",
];

function getImageTitle(resource) {
  const title = resource.display_name || resource.public_id?.split("/").pop() || "A2IT team moment";
  return title.replace(/[-_]/g, " ").replace(/\.[^.]+$/, "");
}

function getVideoPoster(url) {
  return String(url)
    .replace("/upload/", "/upload/so_0/")
    .replace(/\.[^.]+(?=\?|$)/, ".jpg");
}

export default function CompanyGallery() {
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [visibleCount, setVisibleCount] = useState(INITIAL_VISIBLE);
  const [activeIndex, setActiveIndex] = useState(null);
  const [playingIndex, setPlayingIndex] = useState(null);
  const [previewPosition, setPreviewPosition] = useState(null);
  const [gridWidth, setGridWidth] = useState(0);
  const galleryGridRef = useRef(null);
  const masonryGridRef = useRef(null);
  const previewVideoRef = useRef(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const grid = masonryGridRef.current;
    if (!grid || typeof ResizeObserver === "undefined") return undefined;
    const observer = new ResizeObserver(([entry]) => setGridWidth(entry.contentRect.width));
    observer.observe(grid);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    let active = true;

    const loadGallery = async () => {
      try {
        const response = await fetch(`${API_BASE}/api/upload/gallery`);
        const contentType = response.headers.get("content-type") || "";
        if (!response.ok || !contentType.includes("application/json")) return;

        const data = await response.json();
        if (!active) return;

        setImages(
          (data.resources || []).map((resource) => {
            const title = getImageTitle(resource);
            return {
              id: resource.public_id,
              src: resource.secure_url,
              type: resource.resource_type === "video" ? "video" : "image",
              poster: getVideoPoster(resource.secure_url),
              width: resource.width || 4,
              height: resource.height || 3,
              title,
              alt: title,
              description: resource.context?.custom?.description || "",
            };
          }),
        );
        setVisibleCount(INITIAL_VISIBLE);
      } catch (error) {
        console.error("Failed to load company gallery:", error);
      } finally {
        if (active) setLoading(false);
      }
    };

    loadGallery();
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (playingIndex !== null && previewVideoRef.current) {
      previewVideoRef.current.play().catch(() => {});
    }
  }, [playingIndex, activeIndex]);

  if (loading) return <Loading label="Loading gallery…" compact />;
  if (images.length === 0) return null;

  const visibleImages = images.slice(0, visibleCount);
  const activeImage = activeIndex === null ? null : visibleImages[activeIndex];
  const gridGap = 12;
  const columnWidth = (gridWidth - gridGap * 3) / 4;
  const masonryRowHeight = Math.max(48, columnWidth * 0.7);

  const activatePreview = (index, event) => {
    setActiveIndex(index);
    setPlayingIndex((current) => (current === index ? current : null));
    const galleryBounds = galleryGridRef.current?.getBoundingClientRect();
    const imageBounds = event.currentTarget.getBoundingClientRect();
    if (galleryBounds && imageBounds) {
      const previewWidth = Math.min(galleryBounds.width < 640 ? galleryBounds.width * 0.82 : 380, galleryBounds.width - 24);
      const previewHeight = Math.min(previewWidth * 0.75, galleryBounds.height - 24);
      const rightSpace = galleryBounds.right - imageBounds.right;
      const leftSpace = imageBounds.left - galleryBounds.left;
      const preferRight = imageBounds.left + imageBounds.width / 2 < galleryBounds.left + galleryBounds.width / 2;
      const placeRight = rightSpace >= previewWidth + 16
        ? true
        : leftSpace >= previewWidth + 16
          ? false
          : preferRight;
      const preferredLeft = placeRight
        ? imageBounds.right - galleryBounds.left + 12
        : imageBounds.left - galleryBounds.left - previewWidth - 12;
      const left = Math.max(8, Math.min(preferredLeft, galleryBounds.width - previewWidth - 8));
      const centeredTop = imageBounds.top - galleryBounds.top + imageBounds.height / 2 - previewHeight / 2;
      const top = Math.max(8, Math.min(centeredTop, galleryBounds.height - previewHeight - 8));
      setPreviewPosition({ left, top, width: previewWidth, height: previewHeight });
    }
  };

  const clearPreview = () => {
    setActiveIndex(null);
    setPlayingIndex(null);
    setPreviewPosition(null);
  };

  return (
    <section className="bg-white px-5 pb-16 pt-12 sm:px-8 sm:pb-20 sm:pt-16 lg:px-10 lg:pb-24">
      <div className="mx-auto max-w-7xl">
        <header className="mx-auto mb-9 max-w-2xl text-center sm:mb-11">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#2563eb] sm:text-sm">A closer look at A2IT</p>
          <h2 className="mt-3 text-balance text-3xl font-semibold leading-tight tracking-[-0.04em] text-[#172033] sm:text-4xl lg:text-5xl">
            Our people, our workspace, our moments.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-6 text-slate-600 sm:text-base sm:leading-7">
            From team celebrations and shared ideas to the spaces where we work, take a look at everyday life at A2IT.
          </p>
          <Link
            href="/contact"
            className="group mt-6 inline-flex min-h-11 items-center gap-2 rounded-full bg-[#2563eb] px-5 text-sm font-semibold text-white shadow-[0_8px_18px_-8px_rgba(37,99,235,0.65)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1d4ed8] hover:shadow-[0_12px_22px_-8px_rgba(37,99,235,0.55)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2563eb]"
          >
            Talk to our team
            <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </header>

        <div
          className="relative mx-auto w-full max-w-7xl"
          ref={galleryGridRef}
          onMouseLeave={clearPreview}
          onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) clearPreview();
          }}
        >
          <div
            ref={masonryGridRef}
            className={`grid grid-flow-row-dense grid-cols-2 auto-rows-[120px] gap-3 transition-opacity duration-200 sm:grid-cols-3 sm:auto-rows-[140px] lg:auto-rows-[var(--masonry-row)] lg:grid-cols-4 ${activeIndex === null ? "opacity-100" : "opacity-25"}`}
            style={{ "--masonry-row": `${masonryRowHeight}px` }}
          >
            {visibleImages.map((image, index) => (
              <button
                key={image.id}
                type="button"
                aria-label={`${image.type === "video" ? "Play video" : "Preview gallery image"}: ${image.title}`}
                onMouseEnter={(event) => activatePreview(index, event)}
                onFocus={(event) => activatePreview(index, event)}
                onClick={(event) => {
                  activatePreview(index, event);
                  if (image.type === "video") setPlayingIndex(index);
                }}
                className={`group relative col-span-1 row-span-2 block min-h-0 w-full overflow-hidden rounded-xl bg-[#f5f7fa] text-left shadow-[0_10px_24px_-18px_rgba(23,32,51,0.35)] outline-none ring-1 ring-slate-200/70 transition-transform duration-300 hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:ring-[#2563eb] ${galleryTileSizes[index % galleryTileSizes.length]}`}
              >
                {image.type === "video" ? (
                  <>
                    <video
                      src={image.src}
                      poster={image.poster}
                      muted
                      loop
                      playsInline
                      preload="metadata"
                      onMouseEnter={(event) => {
                        const video = event.currentTarget;
                        video.muted = true;
                        video.play().catch(() => {});
                      }}
                      onMouseLeave={(event) => event.currentTarget.pause()}
                      className="h-full w-full object-cover"
                    />
                    <span className="pointer-events-none absolute inset-0 grid place-items-center">
                      <span className="grid h-10 w-10 place-items-center rounded-full bg-black/55 text-white backdrop-blur-sm transition-transform duration-300 group-hover:scale-110">
                        <Play aria-hidden="true" className="h-5 w-5 fill-current" />
                      </span>
                    </span>
                  </>
                ) : (
                  <img
                    src={image.src}
                    alt={image.alt}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                )}
              </button>
            ))}
          </div>

          <AnimatePresence>
            {activeImage && (
              <motion.div
                key={activeImage.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: reduceMotion ? 0 : 0.22 }}
                className="pointer-events-none absolute inset-0 z-20"
              >
                <motion.figure
                  initial={{ opacity: 0, scale: reduceMotion ? 1 : 0.96, y: reduceMotion ? 0 : 8 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: reduceMotion ? 1 : 0.98 }}
                  transition={{ duration: reduceMotion ? 0 : 0.28, ease: "easeOut" }}
                  style={previewPosition || undefined}
                  className={`absolute overflow-hidden rounded-xl border-[3px] border-white bg-[#172033] shadow-[0_20px_48px_-20px_rgba(23,32,51,0.45)] sm:rounded-2xl sm:border-4 ${
                    activeImage.type === "video" && playingIndex === activeIndex ? "pointer-events-auto" : ""
                  }`}
                >
                  {activeImage.type === "video" ? (
                    <video
                      ref={previewVideoRef}
                      src={activeImage.src}
                      poster={activeImage.poster}
                      controls={playingIndex === activeIndex}
                      autoPlay
                      muted={playingIndex !== activeIndex}
                      loop={playingIndex !== activeIndex}
                      playsInline
                      className="h-full w-full bg-black object-contain"
                      onEnded={() => setPlayingIndex(null)}
                    />
                  ) : (
                    <img
                      src={activeImage.src}
                      alt={activeImage.alt}
                      className="h-full w-full object-contain"
                    />
                  )}
                  {activeImage.description && (
                    <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#172033]/90 to-transparent px-3 pb-3 pt-8 text-xs leading-5 text-white sm:px-4 sm:pb-4">
                      {activeImage.description}
                    </figcaption>
                  )}
                </motion.figure>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {images.length > INITIAL_VISIBLE && (
          <div className="mt-8 flex flex-col items-center gap-3">
            <p className="text-sm text-slate-500">
              Showing {visibleImages.length} of {images.length} items
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              {visibleCount > INITIAL_VISIBLE && (
                <button
                  type="button"
                  onClick={() => {
                    clearPreview();
                    setVisibleCount(INITIAL_VISIBLE);
                  }}
                  className="min-h-11 rounded-full border border-slate-300 px-5 text-sm font-semibold text-slate-700 transition-colors hover:border-slate-400 hover:bg-slate-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2563eb]"
                >
                  Show less
                </button>
              )}
              {visibleCount < images.length && (
                <button
                  type="button"
                  onClick={() =>
                    setVisibleCount((count) =>
                      Math.min(count + LOAD_STEP, images.length),
                    )
                  }
                  className="group inline-flex min-h-11 items-center gap-2 rounded-full bg-[#2563eb] px-5 text-sm font-semibold text-white shadow-[0_8px_18px_-8px_rgba(37,99,235,0.65)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1d4ed8] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2563eb]"
                >
                  Load more
                  <ArrowRight
                    aria-hidden="true"
                    className="h-4 w-4 transition-transform group-hover:translate-x-1"
                  />
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
