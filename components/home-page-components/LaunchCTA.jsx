"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function LaunchCTA({
  label = "Ready for what’s next?",
  title = "Built for what happens after launch.",
  description = "Bring us your business challenge, existing platform, or next big idea. We’ll help you find the right technical path and move forward with clarity.",
  buttonText = "Discuss your initiative",
  centered = false,
  buttonRight = false,
  compact = false,
}) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className={`relative isolate overflow-hidden bg-[#0b1728] text-white ${compact ? "py-8 sm:py-10 lg:py-12" : centered ? "pt-10 pb-6 sm:pt-12 sm:pb-8 lg:pt-14 lg:pb-10" : "py-12 sm:py-16 lg:py-20"}`}>
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-0 -z-10 h-full w-[72%] opacity-25"
        viewBox="0 0 900 500"
        fill="none"
        preserveAspectRatio="none"
      >
        {[0, 1, 2, 3, 4, 5, 6, 7].map((line) => (
          <path
            key={line}
            d={`M${220 + line * 24} 520 C${330 + line * 16} ${340 - line * 8}, ${440 + line * 12} ${180 - line * 7}, 920 ${70 + line * 28}`}
            stroke="rgba(255,255,255,0.72)"
            strokeWidth="1"
          />
        ))}
        {[0, 1, 2, 3].map((line) => (
          <path
            key={`bottom-${line}`}
            d={`M-30 ${455 + line * 16} C${180 + line * 20} ${390 + line * 10}, ${340 + line * 12} ${520 + line * 4}, 610 560`}
            stroke="rgba(255,255,255,0.58)"
            strokeWidth="1"
          />
        ))}
      </svg>

      <motion.div
        initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: shouldReduceMotion ? 0 : 0.6, ease: "easeOut" }}
        className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10"
      >
        <div className={`relative ${buttonRight ? "grid grid-cols-1 gap-5 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center sm:gap-x-10" : `max-w-4xl ${centered ? "mx-auto text-center" : ""}`}`}>
          <div className={buttonRight ? "min-w-0 max-w-4xl" : ""}>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-300 sm:text-sm">
              {label}
            </p>
            <h2 className={`mt-3 max-w-3xl text-balance text-3xl font-bold leading-tight tracking-[-0.04em] sm:text-4xl lg:text-5xl ${centered ? "mx-auto" : ""}`}>
              {title}
            </h2>
            <p className={`mt-4 max-w-3xl text-base leading-7 text-slate-300 sm:text-lg sm:leading-8 ${centered ? "mx-auto" : ""}`}>
              {description}
            </p>
          </div>
          <Link
            href="/contact"
            className={`group inline-flex shrink-0 items-center justify-center gap-3 rounded-xl bg-white font-semibold text-slate-950 shadow-lg shadow-blue-950/15 transition-colors hover:bg-blue-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white ${buttonRight ? "min-h-11 justify-self-start px-5 text-sm sm:justify-self-end" : "mt-6 min-h-12 px-6 text-sm"} ${centered && !buttonRight ? "mx-auto" : ""}`}
          >
            {buttonText}
            <ArrowRight aria-hidden="true" className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
        </div>
      </motion.div>
    </section>
  );
}
