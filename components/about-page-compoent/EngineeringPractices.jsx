"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Check, ClipboardCheck, Cloud, Code2, ShieldCheck } from "lucide-react";

const practices = [
  {
    title: "Architecture & code quality",
    icon: Code2,
    description: "Clean structure, reviewable code, and documentation your team can build on.",
    points: [
      "Modular, maintainable architecture",
      "Peer reviews and coding standards",
      "Clear handover documentation",
    ],
  },
  {
    title: "QA & testing",
    icon: ClipboardCheck,
    description: "Quality built into every release, not checked at the end.",
    points: [
      "Automated test suites",
      "Real-device and cross-browser checks",
      "Release readiness reviews",
    ],
  },
  {
    title: "DevSecOps & security",
    icon: ShieldCheck,
    description: "Secure delivery pipelines and proactive protection from day one.",
    points: [
      "Secure CI/CD pipelines",
      "Access control and secrets management",
      "Monitoring and dependency updates",
    ],
  },
  {
    title: "Cloud & delivery",
    icon: Cloud,
    description: "Reliable launches and steady operations long after go-live.",
    points: [
      "Cloud setup and scaling",
      "Backups and recovery planning",
      "Ongoing monitoring and support",
    ],
  },
];

export default function EngineeringPractices() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="bg-white py-16 sm:py-20 lg:py-24" aria-labelledby="engineering-practices-heading">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.55, ease: "easeOut" }}
          className="max-w-3xl"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-600 sm:text-sm">How we build</p>
          <h2 id="engineering-practices-heading" className="mt-3 text-balance text-3xl font-semibold tracking-[-0.04em] text-[#172033] sm:text-4xl lg:text-5xl">
            Engineering practices that hold up in the real world.
          </h2>
          <p className="mt-4 text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
            Good software is more than working code. These are the habits that keep what we build secure, reliable, and easy to change.
          </p>
        </motion.div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {practices.map(({ title, icon: Icon, description, points }, index) => (
            <motion.article
              key={title}
              initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.18 }}
              transition={{
                duration: shouldReduceMotion ? 0 : 0.5,
                delay: shouldReduceMotion ? 0 : index * 0.07,
                ease: "easeOut",
              }}
              className="group flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg"
            >
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-blue-50 text-blue-700 transition-colors group-hover:bg-blue-600 group-hover:text-white">
                <Icon aria-hidden="true" className="h-5 w-5" />
              </span>
              <h3 className="mt-5 text-lg font-semibold leading-snug tracking-tight text-[#172033]">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{description}</p>
              <ul className="mt-5 flex-1 space-y-2.5 border-t border-slate-100 pt-5">
                {points.map((point) => (
                  <li key={point} className="flex items-start gap-2.5 text-sm leading-6 text-slate-600">
                    <Check aria-hidden="true" className="mt-1 h-4 w-4 shrink-0 text-blue-600" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.5, ease: "easeOut" }}
          className="mt-8"
        >
          <Link href="/services/" className="group inline-flex items-center gap-2 text-sm font-semibold text-blue-700 transition hover:text-blue-800">
            Explore our services
            <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
