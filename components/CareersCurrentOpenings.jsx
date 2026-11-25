"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, CalendarDays, MapPin, Moon } from "lucide-react";
import { fetchJobs } from "@/lib/api/jobs";

export default function CareersCurrentOpenings() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    fetchJobs()
      .then((data) => {
        if (active) setJobs(data);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  if (loading) {
    return (
      <div className="mx-auto mt-9 max-w-2xl">
        <p className="rounded-2xl bg-white px-6 py-8 text-center text-sm text-slate-500 shadow-sm">
          Loading open positions…
        </p>
      </div>
    );
  }

  if (jobs.length === 0) {
    return (
      <div className="mx-auto mt-9 max-w-2xl">
        <p className="rounded-2xl bg-white px-6 py-8 text-center text-sm text-slate-500 shadow-sm">
          There are no open positions right now. Please check back soon.
        </p>
      </div>
    );
  }

  return (
    <div className="mx-auto mt-9 grid max-w-2xl gap-3">
      {jobs.map((job) => (
        <article
          key={job._id || job.slug}
          className="flex flex-col gap-4 rounded-2xl bg-white px-5 py-5 text-[#172033] shadow-sm transition-shadow hover:shadow-lg sm:flex-row sm:items-center sm:justify-between sm:px-6"
        >
          <div className="min-w-0">
            <h3 className="text-base font-semibold sm:text-lg">{job.title}</h3>
            <div className="mt-2 flex flex-wrap items-center gap-2">
              {job.shift ? (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#172033] px-2.5 py-1 text-[11px] font-semibold text-white">
                  <Moon aria-hidden="true" className="h-3 w-3" />
                  {job.shift}
                </span>
              ) : null}
              {job.deadline ? (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-medium text-slate-700">
                  <CalendarDays aria-hidden="true" className="h-3 w-3 text-blue-600" />
                  Deadline: {job.deadline}
                </span>
              ) : null}
              {job.location ? (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-medium text-slate-700">
                  <MapPin aria-hidden="true" className="h-3 w-3 text-blue-600" />
                  {job.location}
                </span>
              ) : null}
            </div>
          </div>
          <Link
            href={`/careers/jobs/${job.slug}/`}
            className="inline-flex min-h-10 shrink-0 items-center justify-center gap-2 self-start rounded-full border border-[#172033] px-4 text-xs font-semibold text-[#172033] transition hover:border-blue-600 hover:bg-blue-600 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 sm:self-center sm:text-sm"
          >
            View details
            <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
          </Link>
        </article>
      ))}
    </div>
  );
}
