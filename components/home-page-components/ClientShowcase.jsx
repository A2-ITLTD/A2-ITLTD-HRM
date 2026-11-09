"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";

export default function ClientShowcase() {
  const [logos, setLogos] = useState([]);

  useEffect(() => {
    let active = true;

    fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/client-logos`)
      .then((response) => (response.ok ? response.json() : null))
      .then((data) => {
        if (!active || !Array.isArray(data?.logos)) return;
        setLogos(data.logos.map((logo) => logo.image).filter(Boolean));
      })
      .catch((error) => console.error("Error fetching client logos:", error));

    return () => {
      active = false;
    };
  }, []);

  return (
    <section className="overflow-hidden border-y border-slate-200/80 bg-slate-50 py-14 sm:py-16">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-600">
            Trusted relationships
          </p>
          <h2 className="mt-3 text-2xl font-semibold tracking-[-0.03em] text-slate-950 sm:text-3xl">
            We grow through our clients’ success.
          </h2>
          <p className="mt-3 text-sm leading-6 text-slate-600 sm:text-base">
            A selection of the businesses and teams we’re proud to work with.
          </p>
        </div>

        {logos.length > 0 && (
          <div className="relative mt-10 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
            <div className="client-logo-track flex w-max items-center gap-12 py-2 sm:gap-16">
              {[...logos, ...logos].map((logo, index) => (
                <div
                  key={`${logo}-${index}`}
                  className="flex h-16 w-36 shrink-0 items-center justify-center rounded-xl border border-slate-200/80 bg-white px-5 py-3 sm:h-[4.5rem] sm:w-44"
                >
                  <Image
                    src={logo}
                    alt={`A2IT client ${index % logos.length + 1}`}
                    width={160}
                    height={72}
                    unoptimized
                    className="max-h-full max-w-full object-contain grayscale opacity-60 transition duration-300 hover:grayscale-0 hover:opacity-100"
                  />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
      <style jsx>{`
        .client-logo-track {
          animation: client-logo-scroll 32s linear infinite;
        }
        .client-logo-track:hover {
          animation-play-state: paused;
        }
        @keyframes client-logo-scroll {
          to {
            transform: translateX(calc(-50% - 1.5rem));
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .client-logo-track {
            animation: none;
          }
        }
      `}</style>
    </section>
  );
}
