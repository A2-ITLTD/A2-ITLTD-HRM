import Link from "next/link";
import { ArrowRight, Code2, Layers3, Sparkles } from "lucide-react";
import Image from "next/image";
import CareersCurrentOpenings from "@/components/CareersCurrentOpenings";

export const metadata = {
  title: "Careers | A2IT Ltd",
  description:
    "Explore career opportunities at A2IT and connect with our team about the work you want to do.",
};

const areas = [
  {
    icon: Code2,
    title: "Web & Software",
    description:
      "Build websites, applications, and software that solve practical business challenges.",
  },
  {
    icon: Layers3,
    title: "Commerce & Digital Growth",
    description:
      "Help businesses improve their online stores, marketplace presence, and digital reach.",
  },
  {
    icon: Sparkles,
    title: "AI & Business Systems",
    description:
      "Explore AI, automation, and connected systems that make everyday work better.",
  },
];

export default function CareersPage() {
  return (
    <main className="bg-white text-slate-900">
      <section className="relative isolate overflow-hidden bg-[#172033] text-white">
        <div aria-hidden="true" className="absolute inset-y-0 right-0 -z-10 hidden w-[58%] lg:block">
          <Image
            src="/A2IT%20Office%20Celebration%20with%20Confetti.png"
            alt=""
            fill
            priority
            sizes="58vw"
            className="object-cover object-center"
          />
        </div>
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 hidden bg-[linear-gradient(90deg,#172033_0%,rgba(23,32,51,0.99)_36%,rgba(23,32,51,0.92)_48%,rgba(23,32,51,0.72)_62%,rgba(23,32,51,0.34)_80%,rgba(23,32,51,0.18)_100%)] lg:block" />
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 hidden bg-[linear-gradient(0deg,rgba(23,32,51,0.52),transparent_48%,rgba(23,32,51,0.22))] lg:block" />
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 opacity-[0.06] bg-[linear-gradient(rgba(255,255,255,0.65)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.65)_1px,transparent_1px)] bg-[size:72px_72px]" />
        <div aria-hidden="true" className="pointer-events-none absolute -right-28 -top-48 -z-10 h-[34rem] w-[34rem] rounded-full bg-blue-500/20 blur-[110px]" />
        <div aria-hidden="true" className="pointer-events-none absolute -bottom-64 left-[38%] -z-10 h-96 w-96 rounded-full bg-blue-600/10 blur-[100px]" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-[1.08fr_0.92fr] lg:gap-14 lg:px-10 lg:py-24">
          <div className="max-w-4xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-300 sm:text-sm">
              Careers at A2IT
            </p>
            <h1 className="mt-5 max-w-3xl text-balance text-4xl font-semibold leading-[1.08] tracking-[-0.045em] sm:text-5xl lg:text-6xl">
              Bring your skills to work that moves businesses forward.
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-7 text-slate-300 sm:text-lg sm:leading-8">
              We bring technology and business thinking together across software, digital commerce, and connected systems. If you care about solving real challenges, let’s start a conversation.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="#areas-of-work"
                className="group inline-flex min-h-12 items-center gap-3 rounded-full bg-blue-600 px-6 text-sm font-semibold text-white transition hover:bg-blue-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-300"
              >
                Explore areas of work
                <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                href="#current-roles-heading"
                className="inline-flex min-h-12 items-center rounded-full border border-white/20 px-6 text-sm font-semibold text-white transition hover:border-white/50 hover:bg-white/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-300"
              >
                Check open positions
              </Link>
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-[560px] lg:hidden">
            <div aria-hidden="true" className="absolute -bottom-4 -right-4 -z-10 h-2/3 w-2/3 rounded-3xl bg-blue-500/20 blur-2xl sm:-bottom-5 sm:-right-5" />
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-white/15 bg-[#223149] shadow-[0_28px_70px_-34px_rgba(0,0,0,0.65)] sm:rounded-3xl">
              <Image
                src="/A2IT%20Office%20Celebration%20with%20Confetti.png"
                alt="A2IT teammates celebrating together at the office"
                fill
                sizes="(max-width: 1023px) 90vw, 42vw"
                className="object-cover object-center"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20 lg:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 sm:px-8 lg:grid-cols-[1fr_0.9fr] lg:gap-16 lg:px-10">
          <div className="relative isolate mx-auto w-full max-w-2xl">
            <div aria-hidden="true" className="absolute -bottom-4 -right-4 z-0 h-2/3 w-2/3 rounded-3xl bg-blue-50 sm:-bottom-5 sm:-right-5" />
            <div className="relative z-10 aspect-[4/3] overflow-hidden rounded-2xl bg-slate-100 shadow-[0_24px_60px_-32px_rgba(23,32,51,0.4)] sm:rounded-3xl">
              <Image
                src="/for%20career.jpg"
                alt="A2IT team members together at the office"
                fill
                sizes="(max-width: 1024px) 90vw, 48vw"
                className="object-cover object-center"
              />
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-blue-700 sm:text-sm">Life at A2IT</p>
            <h2 className="mt-3 text-balance text-3xl font-semibold leading-tight tracking-[-0.04em] text-slate-950 sm:text-4xl">
              Different skills. Shared progress.
            </h2>
            <p className="mt-5 text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
              Our work brings together software development, digital commerce, and business systems. There’s room for different strengths—and for people who want to make useful things with a collaborative team.
            </p>
            <p className="mt-4 text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
              Whether you’re an engineer, a digital specialist, or someone who helps teams work smarter, we’d like to hear what you could bring.
            </p>
            <Link href="#current-roles-heading" className="group mt-6 inline-flex items-center gap-2 text-sm font-semibold text-blue-700 transition hover:text-blue-800">
              See where you could contribute
              <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-[#f5f7fa] py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <p id="areas-of-work" className="text-xs font-semibold uppercase tracking-[0.18em] text-blue-700">
            Areas of work
          </p>
          <h2 className="mt-3 max-w-2xl text-3xl font-semibold tracking-[-0.035em] text-slate-950 sm:text-4xl">
            Bring your strengths to work that matters.
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600">
            Our projects span different disciplines. Tell us where your experience fits and what you’d like to contribute.
          </p>

          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {areas.map(({ icon: Icon, title, description }) => (
              <article
                key={title}
                className="rounded-2xl border border-slate-200 bg-white p-6 transition hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg hover:shadow-slate-900/5"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                  <Icon aria-hidden="true" className="h-5 w-5" />
                </span>
                <h3 className="mt-5 text-lg font-semibold text-slate-950">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="relative isolate overflow-hidden bg-[#172033] px-5 py-16 text-white sm:px-8 sm:py-20 lg:px-10 lg:py-24" aria-labelledby="current-roles-heading">
        <div aria-hidden="true" className="footer-glow-drift pointer-events-none absolute -left-24 top-1/4 -z-10 h-72 w-72 rounded-full bg-blue-500/20 blur-[100px]" />
        <div aria-hidden="true" className="footer-glow-drift pointer-events-none absolute -right-16 bottom-0 -z-10 h-80 w-80 rounded-full bg-blue-600/15 blur-[110px]" style={{ animationDelay: "-6s" }} />
        <svg aria-hidden="true" className="pointer-events-none absolute -right-24 top-0 -z-10 h-full w-[78%] opacity-[0.14]" viewBox="0 0 900 600" fill="none" preserveAspectRatio="none">
          {[0, 1, 2, 3, 4, 5, 6, 7].map((line) => (
            <path
              key={line}
              d={`M${220 + line * 24} 620 C${330 + line * 16} ${430 - line * 8}, ${440 + line * 12} ${210 - line * 7}, 940 ${80 + line * 28}`}
              stroke="rgba(255,255,255,0.8)"
              strokeWidth="1"
            />
          ))}
          {[0, 1, 2, 3].map((line) => (
            <path
              key={`lower-${line}`}
              d={`M-30 ${520 + line * 16} C${180 + line * 20} ${455 + line * 10}, ${340 + line * 12} ${590 + line * 4}, 610 640`}
              stroke="rgba(255,255,255,0.62)"
              strokeWidth="1"
            />
          ))}
        </svg>
        <div className="relative z-10 mx-auto max-w-7xl">
          <header className="mx-auto max-w-xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-300 sm:text-sm">Open positions</p>
            <h2 id="current-roles-heading" className="mt-3 text-3xl font-semibold tracking-[-0.04em] sm:text-4xl">Current roles</h2>
            <p className="mt-3 text-sm leading-6 text-indigo-200 sm:text-base">
              Explore our current opportunities. Open a role to see how to apply.
            </p>
          </header>

          <CareersCurrentOpenings />
        </div>
      </section>

      <section className="bg-[#f5f7fa] px-5 py-12 sm:px-8 sm:py-16 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <div id="apply" className="flex flex-col gap-4 rounded-2xl bg-white p-6 shadow-sm sm:flex-row sm:items-center sm:justify-between sm:p-8">
            <div>
              <h2 className="text-xl font-semibold text-slate-950">Interested in working with A2IT?</h2>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">
                Complete our application form and attach your CV. Our team will review your application and get in touch about relevant opportunities.
              </p>
            </div>
            <Link
              href="/careers/apply"
              className="group inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-full bg-blue-600 px-6 text-sm font-semibold text-white transition-colors hover:bg-blue-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600"
            >
              Apply here
              <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
