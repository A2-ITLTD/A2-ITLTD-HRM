"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, CalendarDays, Moon, X } from "lucide-react";
import Link from "next/link";

const openings = [
  { title: "Training & Development Assistant", shift: "Night Shift", deadline: "30 Nov, 2026" },
  { title: "Business Development Analyst – Night Shift", shift: "Night Shift", deadline: "30 Nov, 2026" },
];

export default function CareersCurrentOpenings() {
  const [activeOpening, setActiveOpening] = useState(null);
  const closeButtonRef = useRef(null);

  useEffect(() => {
    if (!activeOpening) return undefined;

    const previousOverflow = document.body.style.overflow;
    const closeOnEscape = (event) => {
      if (event.key === "Escape") setActiveOpening(null);
    };

    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", closeOnEscape);
    closeButtonRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [activeOpening]);

  return (
    <>
      <div className="mx-auto mt-9 grid max-w-2xl gap-3">
        {openings.map((opening) => (
          <article key={opening.title} className="flex flex-col gap-4 rounded-2xl bg-white px-5 py-5 text-[#172033] shadow-sm transition-shadow hover:shadow-lg sm:flex-row sm:items-center sm:justify-between sm:px-6">
            <div className="min-w-0">
              <h3 className="text-base font-semibold sm:text-lg">{opening.title}</h3>
              <div className="mt-2 flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#172033] px-2.5 py-1 text-[11px] font-semibold text-white">
                  <Moon aria-hidden="true" className="h-3 w-3" />{opening.shift}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-medium text-slate-700">
                  <CalendarDays aria-hidden="true" className="h-3 w-3 text-blue-600" />Deadline: {opening.deadline}
                </span>
              </div>
            </div>
            <button type="button" onClick={() => setActiveOpening(opening)} className="inline-flex min-h-10 shrink-0 items-center justify-center gap-2 self-start rounded-full border border-[#172033] px-4 text-xs font-semibold text-[#172033] transition hover:border-blue-600 hover:bg-blue-600 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 sm:self-center sm:text-sm">
              View details
              <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
            </button>
          </article>
        ))}
      </div>

      {activeOpening && (
        <div className="fixed inset-0 z-[1000] flex items-start justify-center overflow-y-auto bg-[#101827]/75 px-4 pb-6 pt-20 backdrop-blur-sm sm:pt-24" onMouseDown={(event) => {
          if (event.target === event.currentTarget) setActiveOpening(null);
        }}>
          <section role="dialog" aria-modal="true" aria-labelledby="opening-modal-title" className="relative max-h-[calc(100dvh-7rem)] w-full max-w-3xl overflow-y-auto rounded-3xl bg-white p-6 text-[#172033] shadow-2xl sm:max-h-[calc(100dvh-9rem)] sm:p-9">
            <button ref={closeButtonRef} type="button" onClick={() => setActiveOpening(null)} aria-label="Close job details" className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-slate-600 transition hover:bg-slate-200 hover:text-[#172033] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 sm:right-6 sm:top-6">
              <X aria-hidden="true" className="h-5 w-5" />
            </button>

            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-blue-700">Current opening</p>
            <h2 id="opening-modal-title" className="mt-3 max-w-2xl pr-10 text-balance text-2xl font-semibold leading-tight tracking-[-0.035em] sm:text-3xl">
              {activeOpening.title}
            </h2>
            <div className="mt-5 flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#172033] px-3 py-1.5 text-xs font-semibold text-white"><Moon aria-hidden="true" className="h-3.5 w-3.5" />{activeOpening.shift}</span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1.5 text-xs font-medium text-slate-700"><CalendarDays aria-hidden="true" className="h-3.5 w-3.5 text-blue-600" />Apply by {activeOpening.deadline}</span>
            </div>

            <div className="mt-8 grid gap-7 border-t border-slate-200 pt-7 md:grid-cols-[1fr_0.82fr]">
              <div>
                <h3 className="text-lg font-semibold">Position details</h3>
                <p className="mt-3 text-sm leading-6 text-slate-600">
                  This is a current A2IT opening on the {activeOpening.shift.toLowerCase()} schedule. Please include the role title in your application so our team can direct your CV to the right people.
                </p>
                <p className="mt-4 text-sm leading-6 text-slate-600">
                  Application deadline: <span className="font-semibold text-[#172033]">{activeOpening.deadline}</span>
                </p>
              </div>
              <div className="rounded-2xl bg-[#f5f7fa] p-5 sm:p-6">
                <h3 className="text-lg font-semibold">How to apply</h3>
                <p className="mt-3 text-sm leading-6 text-slate-600">
                  Complete the application form and attach your CV. Your application will be stored securely for review.
                </p>
                <Link href={`/careers/apply?role=${encodeURIComponent(activeOpening.title)}`} className="group mt-5 inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-blue-600 px-5 text-sm font-semibold text-white transition hover:bg-blue-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600">
                  Apply here
                  <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          </section>
        </div>
      )}
    </>
  );
}
