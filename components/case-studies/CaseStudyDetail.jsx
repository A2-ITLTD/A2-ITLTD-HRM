"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BriefcaseBusiness,
  Check,
  Clock3,
  Layers3,
  Lightbulb,
  Target,
  TrendingUp,
  Users,
} from "lucide-react";
import LaunchCTA from "@/components/home-page-components/LaunchCTA";

const fadeUp = {
  hidden: { opacity: 0, y: 22 },
  visible: { opacity: 1, y: 0 },
};

function Reveal({ children, delay = 0, className = "" }) {
  const shouldReduceMotion = useReducedMotion();
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={fadeUp}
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
  return (
    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-600 sm:text-sm">
      {children}
    </p>
  );
}

function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#f5f7fa] px-5 text-center text-[#172033]">
      <div className="max-w-lg">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-600">Case study</p>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight">This story isn’t here yet.</h1>
        <p className="mt-4 text-slate-600">
          The case study you were looking for doesn’t exist. Browse the portfolio to find another project.
        </p>
        <Link
          href="/portfolio"
          className="mt-8 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
        >
          <ArrowLeft aria-hidden="true" className="h-4 w-4" /> Back to portfolio
        </Link>
      </div>
    </main>
  );
}

export default function CaseStudyDetail({ study, related = [] }) {
  const shouldReduceMotion = useReducedMotion();

  if (!study) return <NotFound />;

  const storyBlocks = [
    { title: "The challenge", body: study.challenge, icon: Target },
    { title: "Our solution", body: study.solution, icon: Lightbulb },
    { title: "The outcome", body: study.result, icon: TrendingUp },
  ].filter((block) => block.body);
  const fullStory = Boolean(study.challenge || study.solution || study.result);

  const facts = [
    { label: "Client", value: study.client || "A2IT Client", icon: BriefcaseBusiness },
    { label: "Duration", value: study.duration || "—", icon: Clock3 },
    { label: "Team size", value: study.teamSize || "—", icon: Users },
    { label: "Our role", value: study.role || "—", icon: Layers3 },
  ];

  return (
    <main className="min-h-screen bg-[#f5f7fa] text-[#172033]">
      <section className="relative isolate overflow-hidden bg-[#07111f] text-white">
        <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-32 -z-10 h-[32rem] w-[32rem] rounded-full bg-blue-600/20 blur-[110px]" />
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 opacity-[0.06] bg-[linear-gradient(rgba(255,255,255,0.65)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.65)_1px,transparent_1px)] bg-[size:72px_72px]" />
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-14 sm:px-8 sm:py-16 lg:grid-cols-[1.05fr_0.95fr] lg:px-10 lg:py-20">
          <motion.div
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.65, ease: "easeOut" }}
          >
            <Link href="/portfolio" className="inline-flex items-center gap-2 text-sm font-medium text-slate-300 transition hover:text-white">
              <ArrowLeft aria-hidden="true" className="h-4 w-4" /> All projects
            </Link>
            <p className="mt-8 text-xs font-semibold uppercase tracking-[0.2em] text-blue-300 sm:text-sm">Case study</p>
            {study.categories.length > 0 && (
              <div className="mt-4 flex flex-wrap gap-2">
                {study.categories.slice(0, 3).map((category, index) => (
                  <span key={`${category}-${index}`} className="rounded-full border border-blue-300/30 bg-blue-500/15 px-3 py-1 text-xs font-medium text-blue-100">
                    {category}
                  </span>
                ))}
              </div>
            )}
            <h1 className="mt-5 text-balance text-4xl font-semibold leading-[1.08] tracking-[-0.045em] sm:text-5xl lg:text-6xl">
              {study.title}
            </h1>
            {study.description && (
              <p className="mt-5 max-w-2xl text-base leading-7 text-slate-300 sm:text-lg sm:leading-8">
                {study.description}
              </p>
            )}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              {study.link && (
                <a
                  href={study.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-blue-600 px-5 text-sm font-semibold text-white transition hover:bg-blue-700"
                >
                  Visit live project <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                </a>
              )}
              <a
                href="#case-study-story"
                className="inline-flex min-h-12 items-center gap-2 rounded-xl border border-white/20 px-5 text-sm font-semibold text-white transition hover:border-white/40 hover:bg-white/10"
              >
                {fullStory ? "Read the story" : "Explore the project"} <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </a>
            </div>
          </motion.div>

          {study.image && (
            <motion.div
              initial={{ opacity: 0, x: shouldReduceMotion ? 0 : 24, scale: shouldReduceMotion ? 1 : 0.98 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              transition={{ duration: shouldReduceMotion ? 0 : 0.7, delay: 0.12, ease: "easeOut" }}
              className="relative mx-auto w-full max-w-[540px]"
            >
              <div aria-hidden="true" className="pointer-events-none absolute -inset-8 -z-10 rounded-full bg-blue-600/20 blur-3xl" />
              <div className="case-study-hero-float overflow-hidden rounded-2xl border border-white/15 bg-[#0b1830] p-2 shadow-2xl shadow-black/40">
                <img
                  src={study.image}
                  alt={study.title}
                  className="aspect-[16/10] w-full rounded-xl object-cover"
                />
              </div>
            </motion.div>
          )}
        </div>
      </section>

      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-4 px-5 py-6 sm:px-8 sm:py-7 lg:grid-cols-4 lg:px-10">
          {facts.map(({ label, value, icon: Icon }, index) => (
            <Reveal key={label} delay={index * 0.05} className="flex items-center gap-3">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-blue-50 text-blue-700">
                <Icon aria-hidden="true" className="h-5 w-5" />
              </span>
              <div className="min-w-0">
                <p className="text-xs font-medium text-slate-500">{label}</p>
                <p className="mt-0.5 truncate text-sm font-semibold text-[#172033]">{value}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {study.metrics.length > 0 && (
        <section className="mx-auto max-w-7xl px-5 py-10 sm:px-8 sm:py-12 lg:px-10">
          <Reveal>
            <Eyebrow>Impact at a glance</Eyebrow>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">The numbers behind the work</h2>
          </Reveal>
          <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {study.metrics.map((metric, index) => (
              <Reveal key={`${metric.label}-${index}`} delay={index * 0.06}>
                <div className="h-full rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-md">
                  <p className="text-3xl font-semibold tracking-tight text-blue-700">{metric.value}</p>
                  <p className="mt-2 text-sm text-slate-600">{metric.label}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>
      )}

      <section id="case-study-story" className="mx-auto max-w-7xl scroll-mt-8 px-5 pb-14 sm:px-8 sm:pb-16 lg:px-10">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_320px]">
          <div>
            <Reveal>
              <Eyebrow>{fullStory ? "The story" : "Project overview"}</Eyebrow>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
                {fullStory ? "How we got there" : "What we built"}
              </h2>
            </Reveal>

            <div className="mt-7 space-y-5">
              {fullStory ? (
                storyBlocks.map(({ title, body, icon: Icon }, index) => (
                  <Reveal key={title} delay={index * 0.08}>
                    <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-7">
                      <div className="flex items-start gap-4">
                        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-blue-50 text-blue-700">
                          <Icon aria-hidden="true" className="h-5 w-5" />
                        </span>
                        <div>
                          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-blue-600">
                            {String(index + 1).padStart(2, "0")}
                          </p>
                          <h3 className="mt-1 text-lg font-semibold">{title}</h3>
                          <p className="mt-3 text-sm leading-7 text-slate-600 sm:text-base">{body}</p>
                        </div>
                      </div>
                    </article>
                  </Reveal>
                ))
              ) : (
                <Reveal>
                  <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-7">
                    <p className="text-base leading-8 text-slate-600">
                      {study.description || `${study.title} was designed and delivered by the A2IT team.`}
                    </p>
                  </article>
                </Reveal>
              )}
            </div>

            {study.features.length > 0 && (
              <Reveal className="mt-6">
                <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-7">
                  <h3 className="text-lg font-semibold">What we delivered</h3>
                  <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                    {study.features.map((feature, index) => (
                      <li key={`${feature}-${index}`} className="flex items-start gap-2.5 text-sm leading-6 text-slate-600">
                        <Check aria-hidden="true" className="mt-1 h-4 w-4 shrink-0 text-blue-600" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            )}
          </div>

          <aside className="lg:sticky lg:top-6 lg:self-start">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <h3 className="text-base font-semibold">Technology stack</h3>
              {study.technologies.length > 0 ? (
                <div className="mt-4 flex flex-wrap gap-2">
                  {study.technologies.map((tech, index) => (
                    <span key={`${tech}-${index}`} className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700">
                      {tech}
                    </span>
                  ))}
                </div>
              ) : (
                <p className="mt-3 text-sm text-slate-500">Technologies will be added soon.</p>
              )}

              <div className="mt-6 border-t border-slate-100 pt-6">
                <h3 className="text-base font-semibold">Project details</h3>
                <dl className="mt-4 space-y-3 text-sm">
                  {facts.map(({ label, value }) => (
                    <div key={label} className="flex items-start justify-between gap-3">
                      <dt className="text-slate-500">{label}</dt>
                      <dd className="text-right font-medium text-[#172033]">{value}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              <Link href="/portfolio" className="mt-6 inline-flex items-center gap-2 border-t border-slate-100 pt-5 text-sm font-semibold text-blue-700 transition hover:text-blue-800">
                See all projects <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Link>
            </div>
          </aside>
        </div>
      </section>

      {study.images.length > 1 && (
        <section className="border-t border-slate-200 bg-white py-12 sm:py-14">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
            <Reveal>
              <Eyebrow>Gallery</Eyebrow>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">A closer look</h2>
            </Reveal>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {study.images.slice(0, 6).map((source, index) => (
                <Reveal key={`${source}-${index}`} delay={index * 0.05}>
                  <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-100">
                    <img
                      src={source}
                      alt={`${study.title} — view ${index + 1}`}
                      loading="lazy"
                      className="aspect-[4/3] w-full object-cover transition-transform duration-500 hover:scale-105"
                    />
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {related.length > 0 && (
        <section className="border-t border-slate-200 bg-white py-12 sm:py-14">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
            <Reveal>
              <Eyebrow>Keep exploring</Eyebrow>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">More case studies</h2>
            </Reveal>
            <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((item, index) => (
                <Reveal key={item.id} delay={index * 0.06}>
                  <Link
                    href={`/case-studies/${item.slug}/`}
                    className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg"
                  >
                    <div className="relative h-40 overflow-hidden bg-slate-100">
                      {item.image ? (
                        <img
                          src={item.image}
                          alt={item.title}
                          loading="lazy"
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      ) : (
                        <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(ellipse_at_75%_25%,rgba(37,99,235,0.22),transparent_45%),linear-gradient(135deg,#e8eef7,#f8fafc)]" />
                      )}
                    </div>
                    <div className="flex flex-1 flex-col p-5">
                      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-blue-600">
                        {item.categories[0] || "Case study"}
                      </p>
                      <h3 className="mt-2 line-clamp-2 text-lg font-semibold leading-snug tracking-tight transition-colors group-hover:text-blue-700">
                        {item.title}
                      </h3>
                      <span className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-semibold text-blue-700">
                        Read case study <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                      </span>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      <LaunchCTA
        label="Have a project in mind?"
        title="Let’s build your next success story."
        description="Tell us what you’re working on and we’ll help you find the right way forward."
        buttonText="Talk to our team"
        compact
      />
    </main>
  );
}
