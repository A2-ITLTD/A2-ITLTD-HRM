"use client";

import Link from "next/link";
import dynamic from "next/dynamic";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
} from "lucide-react";

const DigitalGlobe = dynamic(() => import("@/components/hero/DigitalGlobe"), {
  ssr: false,
  loading: () => <div aria-hidden="true" className="mx-auto aspect-square w-full max-w-[570px]" />,
});

const fadeUp = {
  hidden: { opacity: 0, y: 22 },
  visible: { opacity: 1, y: 0 },
};

export default function Banner() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="relative z-0 isolate overflow-hidden bg-[#07111f] text-white lg:sticky lg:top-0">
      <div className="pointer-events-none absolute inset-0 -z-20 overflow-hidden bg-[radial-gradient(ellipse_at_76%_45%,rgba(37,99,235,0.18),transparent_42%),linear-gradient(115deg,#07111f_0%,#0b1830_58%,#101b38_100%)]" />
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 -top-48 -z-10 h-[38rem] w-[38rem] rounded-full bg-blue-600/20 blur-[130px]"
        animate={shouldReduceMotion ? undefined : { x: [0, -28, 0], y: [0, 22, 0], opacity: [0.55, 0.8, 0.55] }}
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-64 left-[26%] -z-10 h-[34rem] w-[34rem] rounded-full bg-indigo-500/10 blur-[130px]"
        animate={shouldReduceMotion ? undefined : { x: [0, 24, 0], y: [0, -18, 0], opacity: [0.35, 0.6, 0.35] }}
        transition={{ duration: 26, repeat: Infinity, ease: "easeInOut" }}
      />
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 h-full w-full opacity-45"
        viewBox="0 0 1440 820"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <pattern id="hero-grid" width="72" height="72" patternUnits="userSpaceOnUse">
            <path d="M72 0H0V72" fill="none" stroke="rgba(148,163,184,0.13)" strokeWidth="1" />
          </pattern>
          <linearGradient id="hero-network-line" x1="0" x2="1">
            <stop offset="0" stopColor="#2563eb" stopOpacity="0.03" />
            <stop offset="0.55" stopColor="#60a5fa" stopOpacity="0.42" />
            <stop offset="1" stopColor="#93c5fd" stopOpacity="0.12" />
          </linearGradient>
        </defs>
        <rect width="1440" height="820" fill="url(#hero-grid)" opacity="0.52" />
        <g fill="none" stroke="url(#hero-network-line)" strokeWidth="1.25">
          <path d="M590 132 735 210 866 160 1012 252 1170 204 1322 288" />
          <path d="M650 392 786 314 940 370 1080 316 1214 396 1380 344" />
          <path d="M720 612 842 526 1000 580 1126 496 1282 564 1410 510" />
          <path d="M735 210 786 314 842 526M866 160 940 370 1000 580M1012 252 1080 316 1126 496M1170 204 1214 396 1282 564" />
        </g>
        <g fill="#93c5fd">
          <motion.circle cx="735" cy="210" r="3" animate={shouldReduceMotion ? undefined : { opacity: [0.35, 0.9, 0.35], scale: [0.85, 1.2, 0.85] }} transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }} />
          <motion.circle cx="1012" cy="252" r="3.5" animate={shouldReduceMotion ? undefined : { opacity: [0.25, 0.8, 0.25], scale: [0.8, 1.15, 0.8] }} transition={{ duration: 5.5, delay: 0.8, repeat: Infinity, ease: "easeInOut" }} />
          <motion.circle cx="940" cy="370" r="3" animate={shouldReduceMotion ? undefined : { opacity: [0.3, 0.85, 0.3], scale: [0.8, 1.2, 0.8] }} transition={{ duration: 5, delay: 1.4, repeat: Infinity, ease: "easeInOut" }} />
          <motion.circle cx="1126" cy="496" r="3.5" animate={shouldReduceMotion ? undefined : { opacity: [0.25, 0.75, 0.25], scale: [0.8, 1.15, 0.8] }} transition={{ duration: 6, delay: 0.4, repeat: Infinity, ease: "easeInOut" }} />
          <motion.circle cx="842" cy="526" r="3" animate={shouldReduceMotion ? undefined : { opacity: [0.25, 0.8, 0.25], scale: [0.8, 1.18, 0.8] }} transition={{ duration: 5.8, delay: 1.8, repeat: Infinity, ease: "easeInOut" }} />
        </g>
        {!shouldReduceMotion && (
          <motion.path
            d="M590 132 735 210 866 160 1012 252 1170 204 1322 288"
            fill="none"
            stroke="#bfdbfe"
            strokeWidth="2"
            strokeLinecap="round"
            strokeDasharray="2 22"
            animate={{ strokeDashoffset: [0, -192] }}
            transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
          />
        )}
      </svg>
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(7,17,31,0.28)_0%,transparent_48%,rgba(7,17,31,0.12)_100%)]" />

      <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 pb-16 pt-24 sm:gap-12 sm:px-8 sm:pb-20 sm:pt-28 lg:min-h-[800px] lg:grid-cols-[1fr_0.95fr] lg:gap-8 lg:px-10 lg:py-28">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          transition={{ duration: shouldReduceMotion ? 0 : 0.65, ease: "easeOut" }}
          className="relative z-10 max-w-2xl text-left"
        >
          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-blue-200 sm:text-sm">
            Technology that moves business forward
          </p>
          <h1 className="text-balance text-4xl font-semibold leading-[1.05] tracking-[-0.045em] sm:text-5xl lg:text-[4rem]">
            Build what’s next
            <span className="mt-2 block bg-gradient-to-r from-cyan-300 via-blue-300 to-indigo-300 bg-clip-text pb-2 text-transparent">
              for your business.
            </span>
          </h1>
          <p className="mt-6 max-w-xl text-pretty text-base leading-7 text-slate-300 sm:mt-7 sm:text-lg sm:leading-8">
            From digital products and eCommerce to growth-focused technology,
            A2IT brings the people and expertise to turn ambitious ideas into
            real-world results.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:mt-9 sm:flex-row">
            <Link
              href="/contact"
              className="group inline-flex min-h-14 w-full items-center justify-center gap-3 rounded-full bg-blue-600 px-6 text-base font-semibold text-white shadow-xl shadow-blue-950/40 transition hover:bg-blue-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-300 sm:w-auto sm:px-7"
            >
              Let’s talk about your project
              <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              href="/portfolio"
              className="inline-flex min-h-14 w-full items-center justify-center gap-2 rounded-full border border-white/20 bg-white/[0.04] px-6 text-base font-semibold text-white transition hover:border-white/40 hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-300 sm:w-auto sm:px-7"
            >
              Explore our work
              <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-3 border-t border-white/15 pt-5 text-slate-300 sm:mt-10 sm:gap-x-5 sm:pt-6">
            {[
              "Business Solutions",
              "Software Development",
              "Commerce & Growth",
            ].map((label, index) => (
              <div key={label} className="flex items-center gap-4 sm:gap-5">
                <div className="flex shrink-0 items-center gap-2 whitespace-nowrap text-[13px] font-medium text-slate-300 sm:text-sm">
                  <span aria-hidden="true" className="h-2 w-2 shrink-0 rounded-full bg-cyan-300" />
                  <span>{label}</span>
                </div>
                {index < 2 && (
                  <span aria-hidden="true" className="hidden h-4 w-px bg-white/20 sm:block" />
                )}
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: shouldReduceMotion ? 0 : 18, scale: shouldReduceMotion ? 1 : 0.98 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.7, delay: 0.12, ease: "easeOut" }}
          className="relative mx-auto w-full max-w-[320px] sm:max-w-[440px] lg:max-w-[570px]"
        >
          <DigitalGlobe />
        </motion.div>
      </div>

      <a
        href="#home-content"
        className="absolute bottom-5 left-1/2 hidden -translate-x-1/2 items-center gap-2 text-xs font-medium text-slate-300 transition hover:text-white lg:flex"
        >
        Scroll to explore
        <motion.span
          aria-hidden="true"
          animate={shouldReduceMotion ? undefined : { y: [0, 4, 0, -2, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        >
          <ArrowDown className="h-4 w-4" />
        </motion.span>
      </a>
    </section>
  );
}
