"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import CountUp from "react-countup";
import { useInView } from "react-intersection-observer";
import {
  getDisplayValue,
  getLabel,
  recordsFor,
} from "@/lib/api/trackRecords";
import { useTrackRecords } from "@/lib/trackRecords/useTrackRecords";

function Metric({ record, index }) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.5 });
  const isSecondRow = index >= 2;
  const isSecondColumn = index % 2 === 1;
  const display = getDisplayValue(record);

  return (
    <div
      ref={ref}
      className={`flex min-h-32 flex-col items-center justify-center text-center sm:min-h-36 ${
        isSecondRow ? "border-t border-slate-200 pt-5 sm:pt-6" : ""
      } ${isSecondColumn ? "border-l border-slate-200 pl-3 sm:pl-5" : "pr-3 sm:pr-5"}`}
    >
      <p className="text-4xl font-semibold tracking-[-0.04em] text-[#0b1728] sm:text-5xl lg:text-[3.5rem]">
        {!inView
          ? "0"
          : record.countUp && record.value !== undefined ? (
              <CountUp
                end={record.value}
                duration={record.duration || 2.2}
                separator=","
              />
            ) : (
              display
            )}
        {inView && record.countUp ? (
          <span className="text-blue-600">{record.suffix}</span>
        ) : null}
      </p>
      <p className="mt-2 text-base font-medium text-slate-600 sm:text-lg">
        {getLabel(record, "home")}
      </p>
    </div>
  );
}

export default function StatsSection() {
  const records = useTrackRecords();
  const metrics = recordsFor(records, "home");

  return (
    <section className="relative z-10 bg-slate-50 pb-8 pt-16 sm:pb-10 sm:pt-24">
      <div className="mx-auto grid max-w-7xl items-center gap-8 px-5 sm:px-8 md:grid-cols-2 md:gap-9 lg:grid-cols-[0.9fr_1.1fr] lg:px-10">
        <div className="max-w-xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-600 sm:text-sm">
            Our track record
          </p>
          <h2 className="mt-3 text-3xl font-semibold leading-tight tracking-[-0.035em] text-[#111827] sm:text-4xl lg:text-5xl">
            Experience you can build on.
          </h2>
          <p className="mt-4 text-base leading-7 text-slate-600 sm:text-lg lg:leading-8">
            We bring proven experience and a practical mindset to every
            engagement, helping businesses turn ambitious ideas into real results.
          </p>
          <Link
            href="/portfolio"
            className="group mt-6 inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-blue-600 px-7 text-sm font-semibold text-white transition hover:bg-blue-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600"
          >
            Explore our work
            <ArrowRight
              aria-hidden="true"
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
            />
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:gap-4">
          {metrics.map((metric, index) => (
            <Metric key={metric.key} record={metric} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
