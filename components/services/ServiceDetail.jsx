"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, ChevronDown, Plus } from "lucide-react";
import LaunchCTA from "@/components/home-page-components/LaunchCTA";
import AnimatedNumber from "@/components/shared/AnimatedNumber";
import { ServiceIcon } from "@/lib/serviceIcons";
import { serviceContentKey } from "@/lib/serviceContent/registry";
import { useSectionContent } from "@/lib/serviceContent/useSectionContent";
import {
  buildServiceContentDefaults,
  SHARED_CTA,
} from "@/lib/serviceContent/serviceDefaults";
import { useTrackRecords } from "@/lib/trackRecords/useTrackRecords";

const serviceHref = (path) => `${String(path || "/services").replace(/\/$/, "")}/`;

function Reveal({ children, delay = 0, className = "" }) {
  const shouldReduceMotion = useReducedMotion();
  return (
    <motion.div
      initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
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

function Eyebrow({ children }) {
  return <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-600 sm:text-sm">{children}</p>;
}

export default function ServiceDetail({ service, slug, related = [] }) {
  const shouldReduceMotion = useReducedMotion();
  const [openFaq, setOpenFaq] = useState(0);
  const trackRecords = useTrackRecords();

  const defaults = useMemo(
    () => buildServiceContentDefaults(service, trackRecords),
    [service, trackRecords],
  );

  const content = useSectionContent(serviceContentKey(slug), defaults);
  const list = (value) => (Array.isArray(value) ? value : []);
  const splitList = (value) =>
    String(value || "")
      .split(/[\n,]/)
      .map((item) => item.trim())
      .filter(Boolean);
  const packages = list(content.packages);
  const middlePackageIndex = Math.floor((packages.length - 1) / 2);

  return (
    <main className="min-h-screen bg-[#f5f7fa] text-[#172033]">
      <section className="relative isolate overflow-hidden bg-[#07111f] text-white">
        {service.image ? (
          <>
            <div
              role="img"
              aria-label={service.title}
              className="pointer-events-none absolute inset-0 bg-cover bg-center lg:left-auto lg:w-[55%]"
              style={{
                backgroundImage: `url("${service.image}")`,
                maskImage: "linear-gradient(to right, transparent 0%, rgba(0,0,0,0.4) 10%, #000 30%)",
                WebkitMaskImage: "linear-gradient(to right, transparent 0%, rgba(0,0,0,0.4) 10%, #000 30%)",
              }}
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#07111f] via-[#07111f]/85 to-[#07111f]/50 lg:via-[#07111f]/35 lg:to-transparent" />
          </>
        ) : null}
        <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-32 -z-10 h-[32rem] w-[32rem] rounded-full bg-blue-600/20 blur-[110px]" />
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 opacity-[0.06] bg-[linear-gradient(rgba(255,255,255,0.65)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.65)_1px,transparent_1px)] bg-[size:72px_72px]" />
        <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-12 px-5 py-14 sm:px-8 sm:py-16 lg:grid-cols-[1.05fr_0.95fr] lg:px-10 lg:py-20">
          <motion.div
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.65, ease: "easeOut" }}
          >
            <Link href="/services" className="inline-flex items-center gap-2 text-sm font-medium text-slate-300 transition hover:text-white">
              <ArrowLeft aria-hidden="true" className="h-4 w-4" /> All services
            </Link>
            <p className="mt-8 text-xs font-semibold uppercase tracking-[0.2em] text-blue-300 sm:text-sm">{content.eyebrow}</p>
            <h1 className="mt-4 text-balance text-4xl font-semibold leading-[1.08] tracking-[-0.045em] sm:text-5xl lg:text-6xl">
              {content.heroTitle}
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-slate-300 sm:text-lg sm:leading-8">{content.heroDesc}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="/contact" className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-blue-600 px-5 text-sm font-semibold text-white transition hover:bg-blue-700">
                {SHARED_CTA.ctaButton} <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
              </a>
              <Link href="/portfolio" className="inline-flex min-h-12 items-center gap-2 rounded-xl border border-white/20 px-5 text-sm font-semibold text-white transition hover:border-white/40 hover:bg-white/10">
                See our work <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: shouldReduceMotion ? 0 : 24, scale: shouldReduceMotion ? 1 : 0.98 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.7, delay: 0.12, ease: "easeOut" }}
            className={service.image ? "relative mx-auto w-full max-w-[520px] lg:hidden" : "relative mx-auto w-full max-w-[520px]"}
          >
            <div aria-hidden="true" className="pointer-events-none absolute -inset-8 -z-10 rounded-full bg-blue-600/20 blur-3xl" />
            <div className="service-hero-float overflow-hidden rounded-2xl border border-white/15 bg-[#0b1830] p-2 shadow-2xl shadow-black/40">
              {service.image ? (
                <div
                  role="img"
                  aria-label={service.title}
                  className="aspect-[16/10] w-full rounded-xl bg-cover bg-center"
                  style={{ backgroundImage: `url("${service.image}")` }}
                />
              ) : (
                <div className="grid aspect-[16/10] place-items-center rounded-xl bg-[radial-gradient(ellipse_at_75%_25%,rgba(37,99,235,0.35),transparent_45%),linear-gradient(135deg,#0d1b33,#172a4d)] p-5 sm:p-7">
                  <div className="w-full max-w-[360px] rounded-2xl border border-white/15 bg-white/[0.06] p-5 shadow-2xl shadow-black/30">
                    <div className="flex items-start justify-between gap-3">
                      <span className="grid h-12 w-12 place-items-center rounded-xl border border-blue-300/30 bg-blue-500/20 text-2xl text-blue-100">
                        <ServiceIcon name={service.icon} />
                      </span>
                      <span className="rounded-full border border-blue-300/30 bg-blue-500/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-blue-100">
                        {service.category || "Service"}
                      </span>
                    </div>
                    <h3 className="mt-5 text-balance text-xl font-semibold leading-snug text-white">{service.title}</h3>
                    {service.features.length > 0 && (
                      <div className="mt-4 space-y-2">
                        {service.features.slice(0, 3).map((feature, index) => (
                          <div key={`${feature}-${index}`} className="flex items-center gap-2.5 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2 text-xs text-slate-200">
                            <Check aria-hidden="true" className="h-3.5 w-3.5 shrink-0 text-blue-300" />
                            <span className="truncate">{feature}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-14 lg:px-10">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_340px]">
          <Reveal>
            <Eyebrow>Overview</Eyebrow>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">{content.overviewHeading}</h2>
            <p className="mt-5 text-base leading-8 text-slate-600 sm:text-lg">{content.overviewBody}</p>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <p className="text-sm font-semibold text-[#172033]">What you get</p>
              <ul className="mt-4 space-y-3">
                {list(content.features).slice(0, 5).map((feature, index) => (
                  <li key={`${feature.title}-${index}`} className="flex items-start gap-2.5 text-sm text-slate-600">
                    <Check aria-hidden="true" className="mt-1 h-4 w-4 shrink-0 text-blue-600" />
                    <span className="font-medium text-[#172033]">{feature.title}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="border-y border-slate-200 bg-white py-12 sm:py-14">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <Reveal>
            <Eyebrow>Features</Eyebrow>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">{content.featuresHeading}</h2>
          </Reveal>
          <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {list(content.features).map((feature, index) => (
              <Reveal key={`${feature.title}-${index}`} delay={Math.min(index, 6) * 0.05}>
                <div className="h-full rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-md">
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-blue-50 text-blue-700"><Check aria-hidden="true" className="h-5 w-5" /></span>
                  <h3 className="mt-4 text-base font-semibold">{feature.title}</h3>
                  {feature.desc && <p className="mt-2 text-sm leading-6 text-slate-600">{feature.desc}</p>}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {content.techStackVisible && list(content.techStack).length > 0 && (
        <section className="border-y border-slate-200 bg-white py-12 sm:py-14">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
            <Reveal>
              <Eyebrow>Tech stack</Eyebrow>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">{content.techStackHeading}</h2>
              {content.techStackIntro && <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-600 sm:text-base">{content.techStackIntro}</p>}
            </Reveal>
            <div className="mt-7 flex flex-wrap gap-2">
              {list(content.techStack).map((item, index) => (
                <Reveal key={`${item.name}-${index}`} delay={Math.min(index, 6) * 0.05}>
                  <span className="inline-flex rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-sm font-medium text-slate-700">
                    {item.name}
                  </span>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {content.packagesVisible && packages.length > 0 && (
        <section className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-14 lg:px-10">
          <Reveal>
            <Eyebrow>Packages</Eyebrow>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">{content.packagesHeading}</h2>
            {content.packagesIntro && <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-600 sm:text-base">{content.packagesIntro}</p>}
          </Reveal>
          <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {packages.map((item, index) => (
              <Reveal key={`${item.name}-${index}`} delay={index * 0.05}>
                <div
                  className={`relative flex h-full flex-col overflow-hidden rounded-2xl bg-white p-6 transition hover:-translate-y-0.5 hover:shadow-md ${
                    content.highlightMiddlePackage && packages.length > 1 && index === middlePackageIndex
                      ? "border-2 border-blue-600 ring-4 ring-blue-100 md:-translate-y-1 md:shadow-lg"
                      : "border border-slate-200 hover:border-blue-200"
                  }`}
                >
                  {item.badge ? (
                    <div className="pointer-events-none absolute right-0 top-0 h-24 w-24 overflow-hidden rounded-tr-2xl">
                      <div
                        className={`absolute right-[-32px] top-[18px] w-[140px] rotate-45 py-1 text-center text-[10px] font-bold uppercase tracking-wide text-white shadow-sm ${
                          item.badge === "popular" ? "bg-blue-600" : "bg-emerald-600"
                        }`}
                      >
                        {item.badge === "popular" ? "Most Popular" : "Best Value"}
                      </div>
                    </div>
                  ) : null}
                  <h3 className={`text-lg font-semibold ${item.badge ? "pr-14" : ""}`}>{item.name}</h3>
                  {item.price && (
                    <p className="mt-3 text-3xl font-semibold tracking-tight text-blue-700">
                      {item.currency || ""}{item.price}
                    </p>
                  )}
                  {item.description && <p className="mt-3 text-sm leading-6 text-slate-600">{item.description}</p>}
                  {splitList(item.features).length > 0 && (
                    <ul className="mt-5 flex-1 space-y-2">
                      {splitList(item.features).map((feature, featureIndex) => (
                        <li key={`${feature}-${featureIndex}`} className="flex items-start gap-2 text-sm text-slate-600">
                          <Check aria-hidden="true" className="mt-1 h-4 w-4 shrink-0 text-blue-600" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                  <a
                    href={`/contact?service=${slug}`}
                    className="mt-6 inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 text-sm font-semibold text-white transition hover:bg-blue-700"
                  >
                    Get started <ArrowRight aria-hidden="true" className="h-4 w-4" />
                  </a>
                </div>
              </Reveal>
            ))}
          </div>
        </section>
      )}

      <section className="relative isolate overflow-hidden bg-[linear-gradient(115deg,#07111f_0%,#0b1830_58%,#101b38_100%)] py-12 text-white sm:py-14">
        <div aria-hidden="true" className="pointer-events-none absolute -right-20 -top-24 -z-10 h-72 w-72 rounded-full bg-blue-600/20 blur-[90px]" />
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
        <div className="mx-auto flex max-w-7xl flex-col gap-7 px-5 sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-10">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-300 sm:text-sm">Our work</p>
            <h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">See what we’ve built.</h2>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-300 sm:text-base">
              Browse real projects and see how we turn ideas like this into work that delivers results.
            </p>
          </Reveal>
          <Reveal delay={0.08}>
            <Link
              href="/portfolio/"
              className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-xl bg-white px-6 text-sm font-semibold text-slate-950 shadow-lg shadow-blue-950/20 transition hover:bg-blue-50"
            >
              Check our work <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-14 lg:px-10">
        <Reveal>
          <Eyebrow>Process</Eyebrow>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">{content.processHeading}</h2>
        </Reveal>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {list(content.steps).map((step, index) => (
            <Reveal key={`${step.title}-${index}`} delay={index * 0.06}>
              <div className="relative h-full rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <span className="text-sm font-semibold text-blue-600">{String(index + 1).padStart(2, "0")}</span>
                <h3 className="mt-3 text-base font-semibold">{step.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{step.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {list(content.stats).length > 0 && (
        <section className="relative isolate overflow-hidden bg-[linear-gradient(115deg,#07111f_0%,#0b1830_58%,#101b38_100%)] py-12 text-white sm:py-14">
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
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
            <Reveal>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-300 sm:text-sm">Why A2IT</p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-white sm:text-3xl">{content.statsHeading}</h2>
            </Reveal>
            <div className="mt-7 grid grid-cols-2 gap-4 lg:grid-cols-4">
              {list(content.stats).map((stat, index) => (
                <Reveal key={`${stat.label}-${index}`} delay={index * 0.05}>
                  <div className="rounded-2xl border border-white/15 bg-white/[0.06] p-5 backdrop-blur-sm transition hover:border-blue-300/40 hover:bg-white/[0.09]">
                    <p className="text-3xl font-semibold tracking-tight text-blue-200">
                      <AnimatedNumber value={stat.value} duration={1.8} />
                    </p>
                    <p className="mt-2 text-sm text-slate-200">{stat.label}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {content.testimonialsVisible && list(content.testimonials).length > 0 && (
        <section className="border-y border-slate-200 bg-white py-12 sm:py-14">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
            <Reveal>
              <Eyebrow>Testimonials</Eyebrow>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">{content.testimonialsHeading}</h2>
            </Reveal>
            <div className="mt-7 grid gap-5 lg:grid-cols-3">
              {list(content.testimonials).map((item, index) => (
                <Reveal key={`${item.name}-${index}`} delay={index * 0.05}>
                  <figure className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                    <span className="text-4xl leading-none text-blue-200" aria-hidden="true">“</span>
                    <blockquote className="mt-2 flex-1 text-sm leading-7 text-slate-600">{item.quote}</blockquote>
                    <figcaption className="mt-5 border-t border-slate-100 pt-4">
                      <p className="text-sm font-semibold text-[#172033]">{item.name}</p>
                      <p className="mt-1 text-xs text-slate-500">
                        {[item.role, item.company].filter(Boolean).join(" · ")}
                      </p>
                    </figcaption>
                  </figure>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {list(content.faqs).length > 0 && (
        <section className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-14 lg:px-10">
          <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
            <Reveal>
              <Eyebrow>FAQ</Eyebrow>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">{content.faqHeading}</h2>
            </Reveal>
            <Reveal delay={0.08}>
              <div className="divide-y divide-slate-200 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                {list(content.faqs).map((faq, index) => {
                  const open = openFaq === index;
                  return (
                    <div key={`${faq.q}-${index}`}>
                      <button
                        type="button"
                        onClick={() => setOpenFaq(open ? -1 : index)}
                        aria-expanded={open}
                        className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-semibold transition hover:bg-slate-50"
                      >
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
      )}

      {related.length > 0 && (
        <section className="border-t border-slate-200 bg-white py-12 sm:py-14">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
            <Reveal>
              <Eyebrow>Explore more</Eyebrow>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">{content.relatedHeading}</h2>
            </Reveal>
            <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((item, index) => (
                <Reveal key={`${item.path}-${index}`} delay={index * 0.05}>
                  <Link href={serviceHref(item.path)} className="group flex h-full items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-md">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-blue-50 text-lg text-blue-700 transition group-hover:bg-blue-600 group-hover:text-white">
                      <ServiceIcon name={item.icon} />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-semibold transition group-hover:text-blue-700">{item.title}</span>
                      <span className="mt-1 block text-xs text-slate-500">{item.description}</span>
                    </span>
                    <ArrowRight aria-hidden="true" className="h-4 w-4 shrink-0 text-blue-700 transition-transform group-hover:translate-x-1" />
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      <LaunchCTA label="Let’s talk" title={SHARED_CTA.ctaTitle} description={SHARED_CTA.ctaDesc} buttonText={SHARED_CTA.ctaButton} compact />
    </main>
  );
}
