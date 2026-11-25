"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { ArrowRight, ChevronDown } from "lucide-react";

const reasons = [
  {
    number: "01",
    title: "Business-first thinking",
    description:
      "We start with your goals and challenges, then shape technology around what will make a practical difference.",
  },
  {
    number: "02",
    title: "Connected expertise",
    description:
      "Bring business solutions, software development, and commerce and growth together with one collaborative team.",
  },
  {
    number: "03",
    title: "A partner beyond launch",
    description:
      "We stay engaged through delivery and beyond, helping you adapt, improve, and keep moving forward.",
  },
  {
    number: "04",
    title: "Clear communication",
    description:
      "You stay informed with straightforward conversations, shared priorities, and clear next steps throughout the work.",
  },
  {
    number: "05",
    title: "Designed to evolve",
    description:
      "We build with the future in mind, so your digital tools can adapt as your needs and ambitions change.",
  },
];

export default function WhyChooseUs() {
  const shouldReduceMotion = useReducedMotion();
  const [activeReason, setActiveReason] = useState(0);
  const [isDesktop, setIsDesktop] = useState(false);
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });
  const smoothScrollProgress = useSpring(scrollYProgress, {
    stiffness: 80,
    damping: 24,
    restDelta: 0.001,
  });

  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 1024px)");
    const updateViewport = () => setIsDesktop(mediaQuery.matches);
    updateViewport();
    mediaQuery.addEventListener("change", updateViewport);
    return () => mediaQuery.removeEventListener("change", updateViewport);
  }, []);

  useMotionValueEvent(smoothScrollProgress, "change", (progress) => {
    if (!isDesktop || shouldReduceMotion) return;
    const index = Math.min(reasons.length - 1, Math.floor(progress * reasons.length));
    setActiveReason(index);
  });

  return (
    <section
      ref={sectionRef}
      className="relative isolate overflow-clip bg-[#0b1728] py-14 text-white sm:py-20 motion-safe:lg:min-h-[400vh] lg:py-0"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 -top-40 -z-10 h-96 w-96 rounded-full bg-blue-600/20 blur-[110px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-48 left-1/4 -z-10 h-80 w-80 rounded-full bg-cyan-400/10 blur-[100px]"
      />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 hidden overflow-clip motion-safe:lg:block">
        <svg
          className="sticky top-0 ml-auto block h-screen w-[80%] opacity-10"
          viewBox="0 0 1400 500"
          fill="none"
          preserveAspectRatio="none"
        >
          {[0, 1, 2, 3, 4, 5, 6, 7].map((line) => (
            <path
              key={line}
              d={`M${650 + line * 18} 520 C${820 + line * 18} ${340 - line * 8}, ${1040 + line * 12} ${180 - line * 7}, 1600 ${70 + line * 28}`}
              stroke="rgba(255,255,255,0.72)"
              strokeWidth="1"
            />
          ))}
        </svg>
      </div>

      <div className="mx-auto grid max-w-7xl min-w-0 items-center gap-12 px-5 py-0 sm:px-8 motion-safe:lg:sticky motion-safe:lg:top-0 motion-safe:lg:min-h-screen motion-safe:lg:items-center motion-safe:lg:translate-y-12 motion-safe:lg:py-14 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-20 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.6, ease: "easeOut" }}
          className="min-w-0"
        >
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.16em] text-cyan-300 sm:text-sm">
            Why choose A2IT
          </p>
          <h2 className="max-w-lg text-balance text-3xl font-bold leading-tight tracking-[-0.04em] text-white sm:text-4xl lg:text-5xl">
            Business insight meets{" "}
            <span className="text-[#0066ff]">technology.</span>
          </h2>
          <p className="mt-6 max-w-md text-base leading-7 text-slate-300 sm:text-lg">
            We connect business insight with technical expertise to create
            practical solutions around your goals.
          </p>
          <Link
            href="/contact"
            className="group mt-7 inline-flex min-h-11 items-center gap-2 rounded-full bg-blue-600 px-6 text-sm font-semibold text-white transition-colors hover:bg-blue-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-300"
          >
            Let’s talk about your goals
            <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.65, delay: shouldReduceMotion ? 0 : 0.12, ease: "easeOut" }}
          className="min-w-0 border-t border-white/20"
        >
          {reasons.map(({ number, title, description }, index) => {
            const isActive = activeReason === index;
            return (
              <div key={number} className="border-b border-white/20">
                <button
                  type="button"
                  aria-expanded={isActive}
                  onClick={() => setActiveReason(isActive ? -1 : index)}
                  className="group flex w-full items-center gap-5 py-5 text-left sm:py-6"
                >
                  <span className={`w-8 shrink-0 text-sm font-medium ${isActive ? "text-cyan-300" : "text-slate-500"}`}>
                    {number}
                  </span>
                  <span className={`flex-1 text-base font-bold tracking-tight transition-colors sm:text-lg ${isActive ? "text-white" : "text-slate-300 group-hover:text-white"}`}>
                    {title}
                  </span>
                  <ChevronDown
                    aria-hidden="true"
                    className={`h-5 w-5 shrink-0 text-cyan-300 transition-transform duration-300 ease-out ${isActive ? "rotate-180" : ""}`}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {isActive && (
                    <motion.div
                      initial={shouldReduceMotion ? false : { height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={shouldReduceMotion ? undefined : { height: 0, opacity: 0 }}
                      transition={{ duration: shouldReduceMotion ? 0 : 0.42, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="max-w-2xl pb-6 pl-[3.25rem] text-base leading-7 text-slate-300 sm:pb-7 sm:pl-[3.75rem] sm:text-lg sm:leading-8">
                        {description}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
