"use client";

import { useRef, useState } from "react";
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useSpring } from "framer-motion";

const steps = [
  {
    title: "Discover",
    description:
      "We learn about your business, the people you serve, and the challenge you want to solve. Together, we define what success should look like before the work begins.",
    outcome: "Shared goals, priorities, and a clear project scope",
  },
  {
    title: "Plan",
    description:
      "We turn the agreed goals into a practical roadmap, align on the right approach, and make the milestones and responsibilities clear.",
    outcome: "A focused roadmap, delivery plan, and agreed next steps",
  },
  {
    title: "Design",
    description:
      "We shape the experience around real user needs, refining the structure and interface before development gets underway.",
    outcome: "User flows, interface direction, and a testable prototype",
  },
  {
    title: "Build & test",
    description:
      "We develop in focused stages, sharing progress and testing along the way so feedback can guide the work early.",
    outcome: "A reliable solution reviewed against the agreed goals",
  },
  {
    title: "Launch & support",
    description:
      "We prepare the solution for launch, help your team get started, and stay available as you learn and grow.",
    outcome: "A confident launch and a clear path for what comes next",
  },
];

export default function HowWeWork() {
  const shouldReduceMotion = useReducedMotion();
  const timelineRef = useRef(null);
  const [activeStep, setActiveStep] = useState(0);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start center", "end center"],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 26,
    restDelta: 0.001,
  });
  const progress = shouldReduceMotion ? scrollYProgress : smoothProgress;

  useMotionValueEvent(progress, "change", (value) => {
    const normalized = Math.max(0, Math.min(1, value));
    setActiveStep(Math.min(steps.length - 1, Math.floor(normalized * steps.length)));
  });

  return (
    <section className="bg-white py-14 sm:py-20">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20 lg:px-10">
        <div className="self-start lg:sticky lg:top-24">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-600 sm:text-sm">
            How we work
          </p>
          <h2 className="mt-4 max-w-lg text-balance text-3xl font-bold leading-tight tracking-[-0.04em] text-slate-950 sm:text-4xl lg:text-5xl">
            A clear path from first idea to launch.
          </h2>
          <p className="mt-5 max-w-lg text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
            Every phase moves your project forward with clear decisions,
            thoughtful collaboration, and work you can build on.
          </p>
        </div>

        <div ref={timelineRef} className="relative">
          <div
            aria-hidden="true"
            className="absolute bottom-10 left-5 top-5 w-px bg-slate-200"
          >
            <motion.div
              className="absolute inset-x-0 top-0 h-full origin-top bg-blue-600"
              style={{ scaleY: progress }}
            />
          </div>

          <ol className="relative">
            {steps.map(({ title, description, outcome }, index) => {
              const isReached = index <= activeStep;

              return (
                <li
                  key={title}
                  className="relative min-h-[300px] pb-12 pl-16 pt-1 last:min-h-0 last:pb-0 sm:min-h-[340px] lg:min-h-[42vh]"
                >
                  <span
                    className={`absolute left-0 top-0 z-10 flex h-10 w-10 items-center justify-center rounded-full border text-sm font-semibold tabular-nums transition-colors duration-300 ${
                      isReached
                        ? "border-blue-600 bg-blue-600 text-white"
                        : "border-slate-300 bg-white text-slate-500"
                    }`}
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="text-2xl font-semibold tracking-[-0.025em] text-slate-950 sm:text-3xl">
                    {title}
                  </h3>
                  <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
                    {description}
                  </p>
                  <p className="mt-5 text-sm leading-6 text-slate-500 sm:text-base">
                    <span className="font-semibold text-slate-800">You get:</span>{" "}
                    {outcome}
                  </p>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
