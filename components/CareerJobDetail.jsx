"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  Check,
  MapPin,
  Moon,
} from "lucide-react";
import { fetchJobBySlug } from "@/lib/api/jobs";
import Loading from "@/components/shared/Loading";

export default function CareerJobDetail({ slug }) {
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    fetchJobBySlug(slug)
      .then((data) => {
        if (active) setJob(data);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [slug]);

  if (loading) {
    return (
      <main className="min-h-[60vh] bg-[#f5f7fa]">
        <Loading label="Loading position…" fullScreen />
      </main>
    );
  }

  if (!job) {
    return (
      <main className="flex min-h-[60vh] flex-col items-center justify-center gap-5 bg-[#f5f7fa] px-5 text-center">
        <h1 className="text-2xl font-semibold text-[#172033]">
          This position is no longer available
        </h1>
        <Link
          href="/careers#current-roles-heading"
          className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-700"
        >
          <ArrowLeft aria-hidden="true" className="h-4 w-4" />
          View open positions
        </Link>
      </main>
    );
  }

  const applyHref = `/careers/apply?role=${encodeURIComponent(job.title)}&jobId=${encodeURIComponent(job.slug)}`;

  return (
    <main className="min-h-screen bg-[#f5f7fa]">
      <section className="relative isolate overflow-hidden bg-[#172033] px-5 pb-28 pt-16 text-white sm:px-8 sm:pb-36 sm:pt-20 lg:px-10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-36 -z-10 h-96 w-96 rounded-full bg-blue-600/20 blur-[100px]"
        />
        <div className="mx-auto max-w-7xl">
          <Link
            href="/careers#current-roles-heading"
            className="group inline-flex items-center gap-2 text-sm font-medium text-blue-200 transition hover:text-white"
          >
            <ArrowLeft
              aria-hidden="true"
              className="h-4 w-4 transition-transform group-hover:-translate-x-1"
            />
            Back to open positions
          </Link>
          <p className="mt-8 text-xs font-semibold uppercase tracking-[0.2em] text-blue-300 sm:text-sm">
            Current opening
          </p>
          <h1 className="mt-3 max-w-3xl text-balance text-4xl font-semibold leading-tight tracking-[-0.04em] sm:text-5xl">
            {job.title}
          </h1>
          <div className="mt-6 flex flex-wrap items-center gap-2">
            {job.shift ? (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5 text-xs font-semibold">
                <Moon aria-hidden="true" className="h-3.5 w-3.5" />
                {job.shift}
              </span>
            ) : null}
            {job.employmentType ? (
              <span className="rounded-full bg-white/10 px-3 py-1.5 text-xs font-medium">
                {job.employmentType}
              </span>
            ) : null}
            {job.location ? (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5 text-xs font-medium">
                <MapPin aria-hidden="true" className="h-3.5 w-3.5" />
                {job.location}
              </span>
            ) : null}
            {job.salary ? (
              <span className="rounded-full bg-blue-500/25 px-3 py-1.5 text-xs font-semibold text-blue-100">
                {job.salary}
              </span>
            ) : null}
            {job.deadline ? (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5 text-xs font-medium">
                <CalendarDays aria-hidden="true" className="h-3.5 w-3.5" />
                Apply by {job.deadline}
              </span>
            ) : null}
          </div>
        </div>
      </section>

      <div className="relative mx-auto -mt-20 max-w-7xl px-5 pb-16 sm:-mt-24 sm:px-8 sm:pb-20 lg:px-10">
        <div className="mx-auto grid max-w-5xl gap-6 lg:grid-cols-[1.4fr_0.9fr]">
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-9">
            <h2 className="text-2xl font-semibold tracking-tight text-[#172033]">
              About the role
            </h2>
            <p className="mt-4 whitespace-pre-line text-sm leading-7 text-slate-600 sm:text-base">
              {job.description || "Full details will be shared with shortlisted candidates."}
            </p>

            {Array.isArray(job.benefits) && job.benefits.length > 0 ? (
              <div className="mt-9">
                <h3 className="text-lg font-semibold text-[#172033]">Benefits</h3>
                <ul className="mt-4 space-y-3">
                  {job.benefits.map((item, index) => (
                    <li key={index} className="flex items-start gap-3 text-sm leading-6 text-slate-600">
                      <Check aria-hidden="true" className="mt-1 h-4 w-4 shrink-0 text-blue-600" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}

            {Array.isArray(job.responsibilities) && job.responsibilities.length > 0 ? (
              <div className="mt-9">
                <h3 className="text-lg font-semibold text-[#172033]">What you will do</h3>
                <ul className="mt-4 space-y-3">
                  {job.responsibilities.map((item, index) => (
                    <li key={index} className="flex items-start gap-3 text-sm leading-6 text-slate-600">
                      <Check aria-hidden="true" className="mt-1 h-4 w-4 shrink-0 text-blue-600" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}

            {Array.isArray(job.requirements) && job.requirements.length > 0 ? (
              <div className="mt-9">
                <h3 className="text-lg font-semibold text-[#172033]">What we look for</h3>
                <ul className="mt-4 space-y-3">
                  {job.requirements.map((item, index) => (
                    <li key={index} className="flex items-start gap-3 text-sm leading-6 text-slate-600">
                      <Check aria-hidden="true" className="mt-1 h-4 w-4 shrink-0 text-blue-600" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>

          <aside className="h-fit rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-blue-700">
              How to apply
            </p>
            <h2 className="mt-3 text-xl font-semibold text-[#172033]">
              Ready to join A2IT?
            </h2>
            <p className="mt-3 text-sm leading-6 text-slate-600">
              Complete the application form and attach your CV. Your application
              will be stored securely for our team to review.
            </p>
            <Link
              href={applyHref}
              className="group mt-6 inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-blue-600 px-5 text-sm font-semibold text-white transition hover:bg-blue-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600"
            >
              Apply now
              <ArrowRight
                aria-hidden="true"
                className="h-4 w-4 transition-transform group-hover:translate-x-1"
              />
            </Link>
          </aside>
        </div>
      </div>
    </main>
  );
}
