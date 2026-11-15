"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const values = [
  {
    title: "User-Focused Solutions",
    description: [
      "We create intuitive digital solutions by deeply understanding user needs through research and testing.",
      "Our human-centered design approach helps make experiences clear and useful.",
      "We use feedback throughout development to reduce risk and encourage adoption.",
    ],
  },
  {
    title: "Agile, Timely Delivery",
    description: [
      "Our agile approach adapts to changing requirements while maintaining quality and clear communication.",
      "Disciplined planning helps us manage risks and keep projects moving forward.",
      "We work toward delivery timelines that support your goals and time to market.",
    ],
  },
  {
    title: "Skilled and Collaborative Team",
    description: [
      "Our team brings different perspectives together to solve complex challenges.",
      "We keep learning and developing our skills as technology evolves.",
      "We build solutions with scalability, reliability, and lasting value in mind.",
    ],
  },
  {
    title: "Transparent Communication",
    description: [
      "We keep clients informed and involved throughout the work.",
      "Open conversations help everyone stay aligned on priorities and progress.",
      "Clear communication supports trust and stronger partnerships.",
    ],
  },
  {
    title: "Innovative Excellence",
    description: [
      "We explore thoughtful ways to use technology to solve real problems.",
      "Creative thinking and practical experience guide our approach.",
      "We aim to deliver work that is useful, considered, and built to last.",
    ],
  },
];

export default function ValuesSection() {
  const [activeValue, setActiveValue] = useState(0);
  const sectionRef = useRef(null);
  const active = values[activeValue];

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleCards = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        const index = Number(visibleCards[0]?.target.dataset.valueIndex);
        if (Number.isInteger(index)) setActiveValue(index);
      },
      { rootMargin: "-38% 0px -42% 0px", threshold: [0, 0.25, 0.5, 0.75, 1] },
    );

    section.querySelectorAll("[data-value-index]").forEach((card) => observer.observe(card));
    return () => observer.disconnect();
  }, []);

  return (
    <section className="bg-slate-50 px-5 py-16 sm:px-8 sm:py-20 lg:px-10 lg:py-24" aria-labelledby="values-heading">
      <div className="mx-auto max-w-7xl">
        <header className="mx-auto mb-10 max-w-3xl text-center sm:mb-12">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-600 sm:text-sm">
            How we work
          </p>
          <h2 id="values-heading" className="mt-3 text-balance text-3xl font-semibold tracking-[-0.035em] text-slate-950 sm:text-4xl lg:text-5xl">
            Values that set us apart.
          </h2>
          <p className="mt-4 text-base leading-7 text-slate-600 sm:text-lg">
            The principles behind how we work, collaborate, and build for our clients.
          </p>
        </header>

        <div ref={sectionRef} className="grid gap-4 lg:grid-cols-[0.82fr_1.18fr] lg:items-start lg:gap-6">
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:flex lg:flex-col lg:gap-0">
            {values.map((value, index) => {
              const isActive = activeValue === index;

              return (
                <button
                  key={value.title}
                  type="button"
                  style={{ zIndex: index + 1 }}
                  data-value-index={index}
                  aria-pressed={isActive}
                  aria-controls="active-value-details"
                  onMouseEnter={() => setActiveValue(index)}
                  onFocus={() => setActiveValue(index)}
                  onClick={() => setActiveValue(index)}
                  className={`group relative flex min-h-[116px] items-start gap-3 rounded-2xl border p-4 text-left transition-all duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 sm:min-h-[128px] sm:p-5 lg:min-h-[156px] lg:items-center lg:gap-4 ${index > 0 ? "lg:-mt-8" : ""} ${
                    isActive
                      ? "border-[#07111f] bg-[#07111f] text-white shadow-lg shadow-slate-900/10"
                      : "border-slate-200 bg-white text-slate-900 hover:border-blue-200 hover:bg-blue-50/40"
                  }`}
                >
                  <span className={`shrink-0 pt-0.5 text-sm font-semibold tabular-nums tracking-[0.12em] transition-colors ${isActive ? "text-blue-300" : "text-blue-700"}`}>
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className={`block text-sm font-semibold leading-5 sm:text-base sm:leading-6 ${isActive ? "text-white" : "text-slate-900"}`}>
                      {value.title}
                    </span>
                    <span className={`mt-2 hidden text-xs font-medium uppercase tracking-[0.14em] lg:block ${isActive ? "text-blue-200" : "text-slate-400"}`}>
                      {isActive ? "Selected value" : "Explore value"}
                    </span>
                  </span>
                  <span aria-hidden="true" className={`mt-1 h-2 w-2 shrink-0 rounded-full transition-colors lg:mt-0 ${isActive ? "bg-blue-300" : "bg-slate-200 group-hover:bg-blue-300"}`} />
                </button>
              );
            })}
          </div>

          <div id="active-value-details" className="relative isolate min-h-[360px] overflow-hidden rounded-3xl bg-[#07111f] p-6 text-white shadow-xl shadow-slate-900/10 sm:min-h-[400px] sm:p-9 lg:sticky lg:top-24 lg:min-h-[440px] lg:p-12" aria-live="polite">
            <svg aria-hidden="true" className="pointer-events-none absolute -right-24 bottom-0 -z-10 h-full w-[78%] opacity-20" viewBox="0 0 900 500" fill="none" preserveAspectRatio="none">
              {[0, 1, 2, 3, 4, 5, 6, 7].map((line) => (
                <path key={line} d={`M${220 + line * 24} 520 C${330 + line * 16} ${340 - line * 8}, ${440 + line * 12} ${180 - line * 7}, 920 ${70 + line * 28}`} stroke="white" strokeWidth="1" />
              ))}
            </svg>

            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={activeValue}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
                className="relative z-10"
              >
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-200 sm:text-sm">
                  Value {String(activeValue + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-4 max-w-2xl text-balance text-2xl font-semibold leading-tight tracking-[-0.03em] sm:text-3xl lg:text-4xl">
                  {active.title}
                </h3>
                <ul className="mt-7 grid max-w-3xl gap-4 sm:mt-8 sm:gap-5">
                  {active.description.map((point) => (
                    <li key={point} className="flex items-start gap-3 text-sm leading-6 text-slate-300 sm:text-base sm:leading-7">
                      <span aria-hidden="true" className="mt-[0.65rem] h-1.5 w-1.5 shrink-0 rounded-full bg-blue-300" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
