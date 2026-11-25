"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Mail, MapPin, Navigation, Phone, Send } from "lucide-react";
import { useSiteSettings } from "@/context/SiteSettingsContext";
import { redirectToThankYou } from "../shared/contactSuccessRedirect";

export default function ContactUs() {
  const router = useRouter();
  const site = useSiteSettings();
  const [form, setForm] = useState({ name: "", email: "", phone: "", company: "", message: "" });
  const [sending, setSending] = useState(false);
  const [feedback, setFeedback] = useState("");
  const phoneHref = String(site.phone || "").replace(/[^+\d]/g, "");
  const mapQuery = site.latitude != null && site.longitude != null
    ? `${site.latitude},${site.longitude}`
    : site.address || "Dhaka, Bangladesh";

  const handleChange = (event) => {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSending(true);
    setFeedback("");

    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/send-email`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(form),
        },
      );
      const result = await response.json();
      if (!response.ok || !result.success) {
        throw new Error(result.message || "We couldn’t send your message. Please try again.");
      }
      redirectToThankYou(router);
    } catch (error) {
      setFeedback(error.message || "Something went wrong. Please try again.");
    } finally {
      setSending(false);
    }
  };

  return (
    <main className="bg-[#f5f7fa]">
      <section className="relative isolate overflow-hidden bg-[#172033] text-white">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 opacity-[0.07] bg-[linear-gradient(rgba(255,255,255,0.6)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.6)_1px,transparent_1px)] bg-[size:72px_72px]" />
        <div aria-hidden="true" className="pointer-events-none absolute -right-20 -top-28 -z-10 h-[34rem] w-[34rem] rounded-full bg-blue-500/20 blur-[100px]" />

        <svg aria-hidden="true" className="pointer-events-none absolute -right-8 top-4 -z-10 h-[440px] w-[56%] min-w-[440px] opacity-40 sm:top-0 sm:h-[540px]" viewBox="0 0 720 560" fill="none">
          {[0, 1, 2, 3].map((ring) => (
            <circle key={ring} cx="430" cy="275" r={80 + ring * 64} stroke="#60a5fa" strokeOpacity={ring % 2 ? "0.35" : "0.65"} strokeWidth="1.2" strokeDasharray={ring % 2 ? "5 11" : undefined} />
          ))}
          <path d="M210 420C290 405 280 335 335 316C378 301 379 257 407 234" stroke="#60a5fa" strokeWidth="2" strokeDasharray="7 10" />
          <circle cx="430" cy="275" r="10" fill="#60a5fa" />
          <circle cx="430" cy="275" r="24" fill="#60a5fa" fillOpacity="0.2" />
        </svg>
        <Mail aria-hidden="true" className="pointer-events-none absolute right-[7%] top-28 h-7 w-7 text-blue-300/70" strokeWidth={1.3} />
        <Send aria-hidden="true" className="pointer-events-none absolute right-[20%] top-56 h-14 w-14 rotate-[-25deg] text-white/80" strokeWidth={1.2} />

        <div className="mx-auto max-w-7xl px-5 pb-40 pt-20 sm:px-8 sm:pb-48 sm:pt-24 lg:px-10 lg:pb-52 lg:pt-28">
          <div className="relative z-10 max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-300 sm:text-sm">Contact A2IT</p>
            <h1 className="mt-4 text-balance text-4xl font-semibold leading-[1.08] tracking-[-0.045em] text-white sm:text-5xl lg:text-6xl">
              Let’s talk about your project.
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-slate-300 sm:text-lg sm:leading-8">
              Tell us what you’re building. We’ll connect you with the right team and help you find a clear next step.
            </p>
            <a href="#contact-form" className="group mt-7 inline-flex items-center gap-2 text-sm font-semibold text-blue-300 transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-300">
              Send us your enquiry
              <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
          </div>
        </div>
      </section>

      <section className="relative z-10 mx-auto -mt-28 max-w-7xl px-5 pb-16 sm:-mt-32 sm:px-8 sm:pb-20 lg:-mt-36 lg:px-10 lg:pb-24">
        <div className="grid items-start gap-5 lg:grid-cols-[1.12fr_0.88fr] lg:gap-7">
          <form id="contact-form" onSubmit={handleSubmit} className="rounded-3xl border border-slate-200 bg-white p-5 shadow-[0_24px_70px_-38px_rgba(23,32,51,0.38)] sm:p-8 lg:p-10">
            <h2 className="text-2xl font-semibold tracking-tight text-[#172033] sm:text-3xl">Send us a message</h2>
            <p className="mt-2 text-sm text-slate-500">Fields marked * are required.</p>

            <div className="mt-7 grid gap-x-5 gap-y-5 sm:grid-cols-2">
              <label className="block text-sm font-medium text-[#172033]">
                Full name <span className="text-blue-600">*</span>
                <input required name="name" value={form.name} onChange={handleChange} autoComplete="name" placeholder="Your name" className="mt-2 min-h-12 w-full rounded-xl border border-slate-200 bg-white px-4 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10" />
              </label>
              <label className="block text-sm font-medium text-[#172033]">
                Work email <span className="text-blue-600">*</span>
                <input required type="email" name="email" value={form.email} onChange={handleChange} autoComplete="email" placeholder="you@company.com" className="mt-2 min-h-12 w-full rounded-xl border border-slate-200 bg-white px-4 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10" />
              </label>
              <label className="block text-sm font-medium text-[#172033]">
                Phone <span className="font-normal text-slate-400">(optional)</span>
                <input type="tel" name="phone" value={form.phone} onChange={handleChange} autoComplete="tel" placeholder="Your phone number" className="mt-2 min-h-12 w-full rounded-xl border border-slate-200 bg-white px-4 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10" />
              </label>
              <label className="block text-sm font-medium text-[#172033]">
                Company <span className="font-normal text-slate-400">(optional)</span>
                <input name="company" value={form.company} onChange={handleChange} autoComplete="organization" placeholder="Your company" className="mt-2 min-h-12 w-full rounded-xl border border-slate-200 bg-white px-4 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10" />
              </label>
              <label className="block text-sm font-medium text-[#172033] sm:col-span-2">
                What can we help with? <span className="text-blue-600">*</span>
                <textarea required name="message" value={form.message} onChange={handleChange} rows={5} placeholder="Tell us about your project or enquiry..." className="mt-2 w-full resize-y rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10" />
              </label>
            </div>

            <label className="mt-5 flex cursor-pointer items-start gap-3 text-sm leading-6 text-slate-600">
              <input required type="checkbox" className="mt-1 h-4 w-4 shrink-0 accent-[#2563eb]" />
              <span>I agree that A2IT may contact me about this enquiry.</span>
            </label>

            {feedback && <p role="alert" className="mt-4 text-sm text-red-600">{feedback}</p>}
            <button type="submit" disabled={sending} className="group mt-6 inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-blue-600 px-7 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-blue-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600 disabled:cursor-wait disabled:opacity-60">
              {sending ? "Sending..." : "Send message"}
              {!sending && <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-1" />}
            </button>
          </form>

          <aside className="overflow-hidden rounded-3xl bg-[#1c1b52] text-white shadow-[0_24px_70px_-38px_rgba(23,32,51,0.5)]">
            <div className="p-6 sm:p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-blue-300">Reach us directly</p>
              <div className="mt-6 space-y-5">
                {site.email && (
                  <a href={`mailto:${site.email}`} className="group flex items-center gap-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-blue-300 transition group-hover:bg-blue-500/20"><Mail aria-hidden="true" className="h-5 w-5" /></span>
                    <span className="min-w-0"><span className="block text-xs text-indigo-200">General enquiries</span><span className="mt-1 block break-all text-sm font-semibold sm:text-base">{site.email}</span></span>
                  </a>
                )}
                {site.phone && (
                  <a href={`tel:${phoneHref}`} className="group flex items-center gap-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-blue-300 transition group-hover:bg-blue-500/20"><Phone aria-hidden="true" className="h-5 w-5" /></span>
                    <span className="min-w-0"><span className="block text-xs text-indigo-200">Call us</span><span className="mt-1 block text-sm font-semibold sm:text-base">{site.phone}</span></span>
                  </a>
                )}
                {site.address && (
                  <div className="flex items-start gap-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-blue-300"><MapPin aria-hidden="true" className="h-5 w-5" /></span>
                    <span className="min-w-0"><span className="block text-xs text-indigo-200">Visit us</span><span className="mt-1 block whitespace-pre-line text-sm font-semibold leading-6">{site.address}</span></span>
                  </div>
                )}
              </div>
            </div>

            <div className="relative mx-5 mb-5 mt-2 h-64 overflow-hidden rounded-2xl bg-slate-200 shadow-lg sm:mx-6 sm:mb-6 sm:h-72">
              <iframe
                title="A2IT office location on Google Maps"
                src={`https://maps.google.com/maps?q=${encodeURIComponent(mapQuery)}&z=14&output=embed`}
                className="absolute inset-0 h-full w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <a href={`https://maps.google.com/?q=${encodeURIComponent(mapQuery)}`} target="_blank" rel="noreferrer" className="absolute bottom-3 left-3 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-semibold text-[#172033] shadow-lg transition hover:bg-blue-50">
                Open in Google Maps
                <Navigation aria-hidden="true" className="h-3.5 w-3.5 text-blue-600" />
              </a>
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
}
