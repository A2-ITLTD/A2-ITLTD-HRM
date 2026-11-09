"use client";

import React from "react";
import CountUp from "react-countup";
import { useInView } from "react-intersection-observer";

const metrics = [
  { count: 5, suffix: "+", label: "Years of experience" },
  { count: 200, suffix: "+", label: "Projects delivered" },
  { count: 100, suffix: "+", label: "Clients worldwide" },
  { count: 50000, suffix: "+", label: "Lines of code written" },
];

function Metric({ count, suffix, label }) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.5 });

  return (
    <div ref={ref} className="border-l-2 border-blue-400/70 pl-5 sm:pl-6">
      <p className="text-4xl font-semibold tracking-[-0.04em] text-white sm:text-5xl">
        {inView ? <CountUp end={count} duration={2.2} separator="," /> : "0"}
        <span className="text-blue-300">{suffix}</span>
      </p>
      <p className="mt-2 text-sm font-medium text-slate-300 sm:text-base">
        {label}
      </p>
    </div>
  );
}

export default function StatsSection() {
  return (
    <section className="relative overflow-hidden bg-[#0b1728] py-16 sm:py-20">
      <div className="pointer-events-none absolute -right-24 -top-40 h-96 w-96 rounded-full bg-blue-500/15 blur-[100px]" />
      <div className="pointer-events-none absolute -bottom-48 left-1/4 h-80 w-80 rounded-full bg-cyan-400/10 blur-[100px]" />
      <div className="relative mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 md:grid-cols-2 md:gap-12 lg:grid-cols-[1fr_2fr] lg:items-center lg:px-10">
        <div className="max-w-md">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-300">
            Our impact
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-[-0.035em] text-white sm:text-4xl">
            Experience you can build on.
          </h2>
          <p className="mt-4 text-base leading-7 text-slate-300">
            We bring proven experience and a practical mindset to every
            engagement.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-x-6 gap-y-9 sm:gap-x-10 sm:gap-y-10 lg:grid-cols-4">
          {metrics.map((metric) => (
            <Metric key={metric.label} {...metric} />
          ))}
        </div>
      </div>
    </section>
  );
}
