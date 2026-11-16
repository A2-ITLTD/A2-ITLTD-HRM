"use client";

import { useRef, useState } from "react";
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { ClipboardList, Code2, FlaskConical, Lightbulb, Rocket } from "lucide-react";

const steps = [
  {
    title: "Research & discovery",
    description: "We learn about your business, audience, goals, and the challenges the project needs to solve.",
    focus: "Research & analysis",
    Icon: FlaskConical,
  },
  {
    title: "Plan the approach",
    description: "We define scope, priorities, and a practical roadmap so everyone knows what we’re building and why.",
    focus: "Scope & roadmap",
    Icon: ClipboardList,
  },
  {
    title: "Shape the MVP",
    description: "We map key user journeys and create a focused first version that can be tested and improved with feedback.",
    focus: "Prototype & validation",
    Icon: Lightbulb,
  },
  {
    title: "Build & test",
    description: "We develop in clear stages, sharing progress and testing the solution as it takes shape.",
    focus: "Engineering & QA",
    Icon: Code2,
  },
  {
    title: "Launch & support",
    description: "We prepare for launch, help your team get started, and support the product as it grows.",
    focus: "Launch & iteration",
    Icon: Rocket,
  },
];

const timelinePath = "M 100 82 C 180 82, 220 32, 300 32 S 420 112, 500 112 S 620 55, 700 55 S 820 82, 900 82";
const nodePositions = [
  { x: 100, y: 82 },
  { x: 300, y: 32 },
  { x: 500, y: 112 },
  { x: 700, y: 55 },
  { x: 900, y: 82 },
];

export default function PortfolioProcess() {
  const timelineRef = useRef(null);
  const [activeStep, setActiveStep] = useState(0);
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 75%", "end 82%"],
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
    <section className="overflow-hidden bg-white pb-16 pt-8 sm:pb-20 sm:pt-10 lg:pb-24 lg:pt-12" aria-labelledby="portfolio-process-title">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <header className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-blue-600 sm:text-sm">From brief to launch</p>
          <h2 id="portfolio-process-title" className="mt-3 text-balance text-3xl font-semibold tracking-[-0.04em] text-[#172033] sm:text-4xl lg:text-5xl">
            The stages behind every project
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
            A practical, collaborative approach that takes each engagement from early research through launch and ongoing improvement.
          </p>
        </header>

        <div ref={timelineRef} className="mt-12 sm:mt-16">
          <div aria-hidden="true" className="relative hidden h-36 lg:block">
            <svg className="absolute inset-0 h-full w-full overflow-visible" viewBox="0 0 1000 145" preserveAspectRatio="none" fill="none">
              <path d={timelinePath} pathLength="1" stroke="#dbe3ef" strokeWidth="3" strokeLinecap="round" />
              <motion.path
                d={timelinePath}
                pathLength="1"
                stroke="#2563eb"
                strokeWidth="3.5"
                strokeLinecap="round"
                style={{ pathLength: shouldReduceMotion ? 1 : progress }}
              />
              {nodePositions.map(({ x, y }, index) => (
                <g key={index} transform={`translate(${x - 7} ${y - 7})`}>
                  <rect x="-4" y="-4" width="22" height="22" rx="3" fill="#2563eb" opacity={index <= activeStep ? 0.14 : 0} />
                  <rect width="14" height="14" rx="2" fill={index <= activeStep ? "#2563eb" : "#cbd5e1"} />
                </g>
              ))}
            </svg>
          </div>

          <ol className="grid gap-0 lg:grid-cols-5 lg:gap-6">
            {steps.map(({ title, description, focus, Icon }, index) => {
              const isReached = index <= activeStep;
              return (
                <li key={title} className="relative min-h-[190px] border-l border-slate-200 pb-8 pl-12 last:min-h-0 last:border-transparent last:pb-0 lg:min-h-0 lg:border-0 lg:pb-0 lg:pl-0">
                  <div aria-hidden="true" className="absolute -left-px top-0 h-full w-px origin-top bg-blue-600 lg:hidden" style={{ transform: `scaleY(${index < activeStep ? 1 : index === activeStep ? 0.45 : 0})` }} />
                  <motion.span
                    animate={{ opacity: isReached ? 1 : 0.35, scale: isReached ? 1 : 0.82 }}
                    transition={{ duration: 0.35 }}
                    className={`absolute -left-[17px] top-0 flex h-8 w-8 items-center justify-center rounded-full border text-xs font-semibold tabular-nums lg:hidden ${isReached ? "border-blue-600 bg-blue-600 text-white" : "border-slate-300 bg-white text-slate-400"}`}
                  >
                    {String(index + 1).padStart(2, "0")}
                  </motion.span>

                  <motion.p
                    animate={{ opacity: isReached ? 1 : 0.3, scale: isReached ? 1 : 0.92 }}
                    transition={{ duration: 0.4 }}
                    className={`hidden text-4xl font-semibold leading-none tracking-tight tabular-nums lg:block ${isReached ? "text-blue-600" : "text-slate-300"}`}
                  >
                    {String(index + 1).padStart(2, "0")}
                  </motion.p>
                  <h3 className="text-lg font-semibold tracking-tight text-[#172033] sm:text-xl lg:mt-4">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600 sm:text-base">{description}</p>
                  <div className="mt-4 inline-flex items-center gap-2 rounded-lg border border-blue-100 bg-blue-50/70 px-3 py-2 text-xs font-medium text-blue-800 sm:text-sm">
                    <Icon aria-hidden="true" className="h-4 w-4 shrink-0 text-blue-600" />
                    {focus}
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
