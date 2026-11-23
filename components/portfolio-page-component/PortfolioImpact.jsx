"use client";

import CountUp from "react-countup";
import { useInView } from "react-intersection-observer";
import {
  getDisplayValue,
  getLabel,
  recordsFor,
} from "@/lib/api/trackRecords";
import { useTrackRecords } from "@/lib/trackRecords/useTrackRecords";

function ImpactMetric({ record }) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.5 });
  const display = getDisplayValue(record);

  return (
    <div ref={ref} className="flex min-h-32 flex-col items-center justify-start border-t border-slate-200 pt-5 text-center first:border-t-0 sm:min-h-36 sm:border-l sm:border-t-0 sm:first:border-l-0">
      <p className="text-4xl font-semibold leading-none tracking-[-0.04em] text-[#0b1728] sm:text-5xl lg:text-[3.5rem]">
        {!inView
          ? "0"
          : record.countUp && record.value !== undefined ? (
              <CountUp
                end={record.value}
                duration={record.duration || 2}
                separator=","
              />
            ) : (
              display
            )}
        {inView && record.countUp ? (
          <span className="text-blue-600">{record.suffix}</span>
        ) : null}
      </p>
      <p className="mt-2 min-h-12 text-base font-medium leading-5 text-slate-600 sm:min-h-14 sm:text-lg">
        {getLabel(record, "portfolio")}
      </p>
    </div>
  );
}

export default function PortfolioImpact() {
  const records = useTrackRecords();
  const metrics = recordsFor(records, "portfolio");

  return (
    <section className="bg-[#f5f7fa] pb-4 pt-10 sm:pb-6 sm:pt-14 lg:pb-8 lg:pt-16" aria-labelledby="portfolio-impact-title">
      <div className="mx-auto grid max-w-7xl items-center gap-8 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14 lg:px-10">
        <div className="max-w-xl">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-blue-600 sm:text-sm">Our work in numbers</p>
          <h2 id="portfolio-impact-title" className="mt-3 text-balance text-3xl font-semibold leading-tight tracking-[-0.035em] text-[#172033] sm:text-4xl lg:text-5xl">
            A track record of meaningful delivery.
          </h2>
          <p className="mt-4 text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
            Our projects bring together long-term client relationships, practical technology, and experience across industries.
          </p>
        </div>

        <dl className="grid grid-cols-2 gap-x-4 sm:grid-cols-4 sm:gap-x-5">
          {metrics.map((metric) => (
            <ImpactMetric key={metric.key} record={metric} />
          ))}
        </dl>
      </div>
    </section>
  );
}
