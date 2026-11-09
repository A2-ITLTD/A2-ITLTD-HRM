import Link from "next/link";
import { ArrowRight, Code2, Layers3, Sparkles } from "lucide-react";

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
      <section className="relative overflow-hidden bg-[#172033] text-white">
        <div className="pointer-events-none absolute -right-32 -top-40 h-96 w-96 rounded-full bg-blue-600/20 blur-[100px]" />
        <div className="relative mx-auto max-w-7xl px-6 py-20 sm:py-24 lg:py-28">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-blue-300">
            Careers at A2IT
          </p>
          <h1 className="mt-5 max-w-3xl text-balance text-4xl font-semibold leading-tight tracking-[-0.04em] sm:text-5xl lg:text-6xl">
            Do meaningful work with people who build for what’s next.
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-7 text-slate-300 sm:text-lg sm:leading-8">
            A2IT brings technology and business thinking together to create useful digital experiences. If that sounds like work you care about, we’d like to hear from you.
          </p>
          <Link
            href="/contact"
            className="group mt-8 inline-flex items-center gap-3 rounded-lg bg-blue-600 px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-blue-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-300"
          >
            Start a conversation
            <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </section>

      <section className="py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-blue-700">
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

          <div className="mt-12 flex flex-col gap-4 rounded-2xl bg-slate-50 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
            <div>
              <h2 className="text-xl font-semibold text-slate-950">Interested in working with A2IT?</h2>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">
                Send us a note about your experience and the kind of role you’re looking for. Our team can let you know about relevant opportunities.
              </p>
            </div>
            <Link
              href="/contact"
              className="group inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-slate-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
            >
              Contact our team
              <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
