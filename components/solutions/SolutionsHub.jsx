"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Bot,
  Brain,
  Check,
  ChevronDown,
  Cloud,
  Code2,
  GraduationCap,
  Layers,
  Package,
  Plus,
  Server,
  ShoppingBag,
  ShoppingCart,
  Smartphone,
  Sparkles,
  Store,
} from "lucide-react";
import LaunchCTA from "@/components/home-page-components/LaunchCTA";
import { ServiceIcon } from "@/lib/serviceIcons";
import { SOLUTION_FAQS, buildSolutionGroups } from "@/lib/solutions";
import { fetchSolutionGroups } from "@/lib/api/solutionGroups";
import { normalizeCaseStudy } from "@/lib/caseStudies";

const SOLUTION_ICON_MAP = {
  Code2,
  Layers,
  Smartphone,
  GraduationCap,
  ShoppingBag,
  Store,
  Package,
  ShoppingCart,
  Server,
  Brain,
  Bot,
  Cloud,
};

function SolutionIcon({ name, className }) {
  const Icon = SOLUTION_ICON_MAP[name] || Sparkles;
  return <Icon className={className} />;
}

const API = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

function Reveal({ children, delay = 0, className = "" }) {
  const shouldReduceMotion = useReducedMotion();
  return (
    <motion.div
      initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: shouldReduceMotion ? 0 : 0.55,
        delay: shouldReduceMotion ? 0 : delay,
        ease: "easeOut",
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function Eyebrow({ children, light = false }) {
  return (
    <p className={`text-xs font-semibold uppercase tracking-[0.2em] sm:text-sm ${light ? "text-blue-300" : "text-blue-600"}`}>
      {children}
    </p>
  );
}

export default function SolutionsHub({ studies = [], initialGroups = [] }) {
  const shouldReduceMotion = useReducedMotion();
  const [caseStudies, setCaseStudies] = useState(studies);
  const [packages, setPackages] = useState([]);
  const [groups, setGroups] = useState(initialGroups);
  const [openFaq, setOpenFaq] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    fetch(`${API}/api/portfolio`, { cache: "no-store", signal: controller.signal })
      .then((response) => (response.ok ? response.json() : null))
      .then((data) => {
        const list = data?.portfolios || data?.data;
        if (Array.isArray(list) && list.length > 0) {
          setCaseStudies(list.map(normalizeCaseStudy));
        }
      })
      .catch(() => {});
    return () => controller.abort();
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    Promise.all([
      fetch(`${API}/api/solutions`, { signal: controller.signal }).then((response) =>
        response.ok ? response.json() : null,
      ),
      fetchSolutionGroups({ signal: controller.signal }),
    ])
      .then(([data, solutionGroups]) => {
        if (Array.isArray(data?.solutions)) {
          setGroups(buildSolutionGroups(data.solutions, solutionGroups));
        }
      })
      .catch(() => {});
    return () => controller.abort();
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    fetch(`${API}/api/promotional-packages`, { signal: controller.signal })
      .then((response) => (response.ok ? response.json() : null))
      .then((data) => {
        if (data?.packages) setPackages(data.packages.filter((item) => item.isActive !== false));
      })
      .catch(() => {});
    return () => controller.abort();
  }, []);

  return (
    <main className="min-h-screen bg-[#f5f7fa] text-[#172033]">
      <section className="relative isolate overflow-hidden bg-[#07111f] text-white">
        <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-32 -z-10 h-[32rem] w-[32rem] rounded-full bg-blue-600/20 blur-[110px]" />
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 opacity-[0.06] bg-[linear-gradient(rgba(255,255,255,0.65)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.65)_1px,transparent_1px)] bg-[size:72px_72px]" />
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-14 sm:px-8 sm:py-18 lg:grid-cols-[1.05fr_0.95fr] lg:px-10 lg:py-20">
          <motion.div
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.65, ease: "easeOut" }}
          >
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-300 sm:text-sm">A2IT solutions</p>
            <h1 className="mt-4 text-balance text-4xl font-semibold leading-[1.08] tracking-[-0.045em] sm:text-5xl lg:text-6xl">
              The right solution for what’s next.
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-slate-300 sm:text-lg sm:leading-8">
              From the platform you build to the systems that run behind it — explore what we can put together for your business, and see the work behind it.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#solution-groups" className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-blue-600 px-5 text-sm font-semibold text-white transition hover:bg-blue-700">
                Explore solutions <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </a>
              <Link href="/contact" className="inline-flex min-h-12 items-center gap-2 rounded-xl border border-white/20 px-5 text-sm font-semibold text-white transition hover:border-white/40 hover:bg-white/10">
                Talk to our team <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: shouldReduceMotion ? 0 : 24, scale: shouldReduceMotion ? 1 : 0.98 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.7, delay: 0.12, ease: "easeOut" }}
            className="grid grid-cols-1 gap-3 sm:grid-cols-2"
          >
            {groups.map((group, index) => (
              <div key={group.id} className={`rounded-2xl border border-white/15 bg-white/[0.06] p-5 shadow-xl shadow-black/20 ${index === 0 ? "sm:col-span-2" : ""}`}>
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-blue-500/20 text-lg text-blue-100">
                  <ServiceIcon name={group.icon} />
                </span>
                <h2 className="mt-4 text-base font-semibold text-white">{group.title}</h2>
                <p className="mt-2 text-sm leading-6 text-slate-300">{group.description}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      <div id="solution-groups" className="scroll-mt-8">
        {groups.map((group, groupIndex) => (
          <section key={group.id} className={groupIndex % 2 === 0 ? "mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-14 lg:px-10" : "border-y border-slate-200 bg-white py-12 sm:py-14"}>
            <div className={groupIndex % 2 === 0 ? "mx-auto max-w-7xl" : "mx-auto max-w-7xl px-5 sm:px-8 lg:px-10"}>
              <Reveal>
                <Eyebrow>{group.eyebrow}</Eyebrow>
                <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">{group.headline}</h2>
                <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-600 sm:text-base">{group.description}</p>
              </Reveal>
              <div className="mt-7 space-y-4">
                {group.items[0] && (
                  <Reveal>
                    <div
                      id={group.items[0].key}
                      className="solution-featured relative isolate scroll-mt-24 overflow-hidden rounded-2xl border border-white/10 bg-[linear-gradient(110deg,#07111f_0%,#102451_60%,#123066_100%)] p-6 shadow-lg shadow-blue-950/20 target:ring-2 target:ring-blue-400/60 sm:p-8"
                    >
                      <svg
                        aria-hidden="true"
                        className="pointer-events-none absolute -right-20 bottom-0 -z-10 h-full w-[72%] opacity-25"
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
                      </svg>
                      <div className="relative grid gap-6 sm:grid-cols-[auto_1fr_auto] sm:items-center">
                        <span className="solution-icon-float grid h-14 w-14 place-items-center rounded-2xl border border-blue-300/30 bg-blue-500/20 text-2xl text-blue-100">
                          <SolutionIcon name={group.items[0].icon} className="h-6 w-6" />
                        </span>
                        <div>
                          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-blue-300">Featured solution</p>
                          <h3 className="mt-2 text-xl font-semibold text-white sm:text-2xl">{group.items[0].title}</h3>
                          <p className="mt-2 max-w-xl text-sm leading-6 text-slate-300">{group.items[0].description}</p>
                        </div>
                        <div className="flex flex-col gap-2 sm:items-end">
                          <Link href={group.items[0].path} className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700">
                            {group.items[0].path.startsWith("/contact") ? "Discuss this" : "Explore service"}
                            <ArrowRight aria-hidden="true" className="h-4 w-4" />
                          </Link>
                          <Link href="/case-studies/" className="inline-flex items-center gap-2 text-sm text-slate-200 transition hover:text-white">
                            See related work <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                          </Link>
                        </div>
                      </div>
                    </div>
                  </Reveal>
                )}

                <div className="grid gap-4 sm:grid-cols-3">
                  {group.items.slice(1).map((item, index) => {
                    const isContact = item.path.startsWith("/contact");
                    return (
                      <Reveal key={item.key} delay={index * 0.08}>
                        <div
                          id={item.key}
                          className="solution-card-shine group flex h-full scroll-mt-24 flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg target:border-blue-400 target:ring-2 target:ring-blue-500/30"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="grid h-10 w-10 place-items-center rounded-xl bg-blue-50 text-blue-700 transition-transform duration-300 group-hover:scale-110 group-hover:bg-blue-100">
                              <SolutionIcon name={item.icon} className="h-5 w-5" />
                            </span>
                            <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-400">
                              {isContact ? "Let’s talk" : "Service"}
                            </span>
                          </div>
                          <h3 className="mt-4 text-base font-semibold leading-snug">{item.title}</h3>
                          <p className="mt-2 flex-1 text-sm leading-6 text-slate-600">{item.description}</p>
                          <div className="mt-5 flex flex-col gap-3 border-t border-slate-100 pt-4">
                            <Link href={item.path} className="inline-flex items-center justify-between gap-2 text-sm font-semibold text-blue-700 transition hover:text-blue-800">
                              {isContact ? "Discuss this solution" : "Explore service"}
                              <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                            </Link>
                            <Link href="/case-studies/" className="inline-flex items-center justify-between gap-2 text-sm font-medium text-slate-600 transition hover:text-blue-700">
                              See related work
                              <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                            </Link>
                          </div>
                        </div>
                      </Reveal>
                    );
                  })}
                </div>
              </div>
            </div>
          </section>
        ))}
      </div>

      {caseStudies.length > 0 && (
        <section className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-14 lg:px-10">
          <Reveal>
            <Eyebrow>Proof</Eyebrow>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">See the work behind the solutions</h2>
            <p className="mt-3 text-sm text-slate-600 sm:text-base">Real projects, real outcomes. Have a look at what we’ve delivered.</p>
          </Reveal>
          <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {caseStudies.slice(0, 3).map((study, index) => (
              <Reveal key={study.id} delay={index * 0.05}>
                <Link href={`/case-studies/${study.slug}/`} className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg">
                  <div className="relative h-40 overflow-hidden bg-slate-100">
                    {study.image ? (
                      <img src={study.image} alt={study.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                    ) : (
                      <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(ellipse_at_75%_25%,rgba(37,99,235,0.22),transparent_45%),linear-gradient(135deg,#e8eef7,#f8fafc)]" />
                    )}
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-blue-600">{study.categories[0] || "Case study"}</p>
                    <h3 className="mt-2 line-clamp-2 text-lg font-semibold leading-snug transition-colors group-hover:text-blue-700">{study.title}</h3>
                    <span className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-semibold text-blue-700">
                      Read case study <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-7 flex flex-wrap gap-3">
            <Link href="/case-studies/" className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-blue-600 px-5 text-sm font-semibold text-white transition hover:bg-blue-700">
              All case studies <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
            <Link href="/portfolio/" className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 text-sm font-semibold text-slate-700 transition hover:border-blue-200 hover:bg-blue-50">
              View our work <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </Reveal>
        </section>
      )}

      {packages.length > 0 && (
        <section className="border-y border-slate-200 bg-white py-12 sm:py-14">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
            <Reveal>
              <Eyebrow>Ways to work with us</Eyebrow>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">Pick a starting point</h2>
              <p className="mt-3 text-sm leading-7 text-slate-600 sm:text-base">Simple packages to get moving — or talk to us about something tailored.</p>
            </Reveal>
            <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {packages.slice(0, 3).map((item, index) => (
                <Reveal key={item._id || item.id || item.name} delay={index * 0.05}>
                  <div className={`relative flex h-full flex-col overflow-hidden rounded-2xl border bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md ${item.highlight ? "z-10 border-blue-500 shadow-lg ring-2 ring-blue-100 lg:scale-[1.03]" : "border-slate-200 hover:border-blue-200"}`}>
                    {item.ribbon ? (
                      <div className="pointer-events-none absolute right-0 top-0 h-24 w-24 overflow-hidden rounded-tr-2xl">
                        <div className={`absolute right-[-32px] top-[18px] w-[140px] rotate-45 py-1 text-center text-[10px] font-bold uppercase tracking-wide text-white shadow-sm ${item.ribbon === "popular" ? "bg-blue-600" : "bg-emerald-600"}`}>
                          {item.ribbon === "popular" ? "Most Popular" : "Best Value"}
                        </div>
                      </div>
                    ) : null}
                    <div className="flex items-center justify-between gap-2">
                      <h3 className={`text-lg font-semibold ${item.ribbon ? "pr-14" : ""}`}>{item.name}</h3>
                      {item.badge && !item.ribbon && <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">{item.badge}</span>}
                    </div>
                    {(item.oldPrice || item.newPrice) && (
                      <div className="mt-4 flex items-baseline gap-3">
                        {item.oldPrice && <span className="text-base text-slate-400 line-through">{item.oldPrice}</span>}
                        {item.newPrice && <span className={`font-semibold tracking-tight text-blue-700 ${item.highlight ? "text-4xl" : "text-3xl"}`}>{item.newPrice}</span>}
                      </div>
                    )}
                    {item.description && <p className="mt-3 text-sm leading-6 text-slate-600">{item.description}</p>}
                    {Array.isArray(item.features) && item.features.length > 0 && (
                      <ul className="mt-5 flex-1 space-y-2">
                        {item.features.slice(0, 6).map((feature, featureIndex) => (
                          <li key={`${feature}-${featureIndex}`} className="flex items-start gap-2 text-sm text-slate-600">
                            <Check aria-hidden="true" className="mt-1 h-4 w-4 shrink-0 text-blue-600" />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                    <a href="/contact" className="mt-6 inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 text-sm font-semibold text-white transition hover:bg-blue-700">
                      Get started <ArrowRight aria-hidden="true" className="h-4 w-4" />
                    </a>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-14 lg:px-10">
        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <Reveal>
            <Eyebrow>FAQ</Eyebrow>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">Good questions, clear answers</h2>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="divide-y divide-slate-200 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
              {SOLUTION_FAQS.map((faq, index) => {
                const open = openFaq === index;
                return (
                  <div key={faq.q}>
                    <button type="button" onClick={() => setOpenFaq(open ? -1 : index)} aria-expanded={open} className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-semibold transition hover:bg-slate-50">
                      {faq.q}
                      {open ? <ChevronDown aria-hidden="true" className="h-4 w-4 shrink-0 text-blue-600" /> : <Plus aria-hidden="true" className="h-4 w-4 shrink-0 text-blue-600" />}
                    </button>
                    {open && <p className="px-5 pb-5 text-sm leading-7 text-slate-600">{faq.a}</p>}
                  </div>
                );
              })}
            </div>
          </Reveal>
        </div>
      </section>

      <LaunchCTA
        label="Let’s talk solutions"
        title="Tell us the goal. We’ll shape the solution."
        description="Share what you’re trying to achieve and we’ll put together the right people and approach."
        buttonText="Talk to our team"
        compact
      />
    </main>
  );
}
