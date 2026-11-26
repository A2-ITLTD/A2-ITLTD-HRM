"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Loading from "@/components/shared/Loading";

export default function ClientShowcase() {
  const [logos, setLogos] = useState([]);
  const [loading, setLoading] = useState(true);
  const firstRow = logos.filter((_, index) => index % 2 === 0);
  const secondRow = logos.filter((_, index) => index % 2 === 1);
  const rows = secondRow.length ? [firstRow, secondRow] : [firstRow];

  useEffect(() => {
    let active = true;

    fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/client-logos`)
      .then((response) => (response.ok ? response.json() : null))
      .then((data) => {
        if (!active || !Array.isArray(data?.logos)) return;
        setLogos(
          data.logos
            .map((logo) => ({ src: logo.image, name: logo.name || "" }))
            .filter((logo) => logo.src),
        );
      })
      .catch((error) => console.error("Error fetching client logos:", error))
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  return (
    <section className="overflow-hidden bg-slate-50 pb-14 pt-8 sm:pb-20 sm:pt-10">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-600 sm:text-sm">
            Trusted relationships
          </p>
          <h2 className="mt-3 text-3xl font-semibold leading-tight tracking-[-0.035em] text-slate-950 sm:text-4xl lg:text-5xl">
            Growing together with our clients
          </h2>
          <p className="mt-4 text-base leading-7 text-slate-600 sm:text-lg">
            A selection of the businesses and teams we’re proud to work with.
          </p>
        </div>

        {loading && <Loading label="Loading clients…" compact />}

        {!loading && logos.length > 0 && (
          <div className="mx-auto mt-10 max-w-7xl space-y-0 sm:mt-12">
            {rows.map((row, rowIndex) => (
              <div
                key={rowIndex}
                className="client-logo-window relative overflow-hidden border-x border-blue-100 py-3 sm:py-4"
              >
                <div className={`client-logo-track flex w-max items-center gap-3 sm:gap-4 ${rowIndex === 1 ? "client-logo-track-reverse" : ""}`}>
                  {[...row, ...row].map((logo, index) => (
                    <div key={`${logo.src}-${index}`} className="flex h-24 w-56 shrink-0 items-center justify-center rounded-xl border border-blue-100 bg-white px-5 py-4 sm:h-28 sm:w-64 sm:px-7">
                      <Image
                        src={logo.src}
                        alt={logo.name ? `${logo.name} logo` : `A2IT client logo ${index % row.length + 1}`}
                        width={240}
                        height={96}
                        unoptimized
                        className="h-full w-full object-contain opacity-80 grayscale transition duration-300 hover:opacity-100 hover:grayscale-0"
                      />
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
      <style jsx>{`
        .client-logo-track {
          animation: client-logo-scroll 36s linear infinite;
        }
        .client-logo-track-reverse {
          animation-direction: reverse;
        }
        .client-logo-track:hover {
          animation-play-state: paused;
        }
        @keyframes client-logo-scroll {
          to {
            transform: translateX(calc(-50% - 0.375rem));
          }
        }
        @media (min-width: 640px) {
          @keyframes client-logo-scroll {
            to {
              transform: translateX(calc(-50% - 0.5rem));
            }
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
