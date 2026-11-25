"use client";

import { useEffect, useState } from "react";
import {
  DEFAULT_PAGE_IMAGES,
  fetchPageImages,
} from "@/lib/api/pageImages";

export default function PageImage({
  slot,
  alt = "",
  className = "",
  objectPosition,
  fallback,
}) {
  const initial = fallback || DEFAULT_PAGE_IMAGES[slot] || "";
  const [src, setSrc] = useState(initial);

  useEffect(() => {
    let active = true;
    fetchPageImages().then((images) => {
      if (!active) return;
      const value = images?.[slot];
      if (value) setSrc(value);
    });
    return () => {
      active = false;
    };
  }, [slot]);

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src || initial}
      alt={alt}
      className={className}
      style={objectPosition ? { objectPosition } : undefined}
    />
  );
}
