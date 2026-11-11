"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Facebook, Instagram, Linkedin, Mail, MapPin, Phone, Youtube } from "lucide-react";

const socialLabels = {
  facebook: "Facebook",
  instagram: "Instagram",
  linkedin: "LinkedIn",
  twitter: "X",
  youtube: "YouTube",
};

const socialIcons = {
  facebook: Facebook,
  instagram: Instagram,
  linkedin: Linkedin,
  youtube: Youtube,
};

export default function ContactInvitation({ email, phone, address, social = {}, latitude, longitude }) {
  const router = useRouter();
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });
  const [sending, setSending] = useState(false);
  const [feedback, setFeedback] = useState("");
  const phoneHref = String(phone || "").replace(/[^+\d]/g, "");
  const mapQuery = `${latitude ?? 23.836236},${longitude ?? 90.358672}`;
  const socialLinks = Object.entries(social).filter(([, url]) => url);

  const handleChange = (event) => {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSending(true);
    setFeedback("");
    try {
      const response = await fetch("https://a2it-dashboard-backend.vercel.app/api/send-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const result = await response.json();
      if (!response.ok || !result.success) throw new Error(result.message || "Could not send your message. Please try again.");
      router.push("/thank-you");
    } catch (error) {
      setFeedback(error.message || "Something went wrong. Please try again.");
    } finally {
      setSending(false);
    }
  };

  return (
    <section className="bg-slate-50 py-14 sm:py-20 lg:py-24" aria-labelledby="contact-invitation-title">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <header className="mb-8 max-w-3xl sm:mb-10">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-600 sm:text-sm">Start a conversation</p>
          <h2 id="contact-invitation-title" className="mt-3 text-balance text-3xl font-semibold tracking-[-0.035em] text-slate-950 sm:text-4xl lg:text-5xl">
            Tell us what you’re looking to build.
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
            Whether you have a clear plan or are still exploring ideas, our team can help you figure out the right next step.
          </p>
        </header>

        <div className="grid items-start gap-5 lg:grid-cols-[1.1fr_0.9fr] lg:gap-6">
          <form onSubmit={handleSubmit} className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7 lg:p-8">
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block text-sm font-medium text-slate-700">
                Name
                <input required name="name" value={form.name} onChange={handleChange} autoComplete="name" className="mt-2 min-h-12 w-full rounded-xl border border-slate-200 bg-white px-4 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10" placeholder="Your name" />
              </label>
              <label className="block text-sm font-medium text-slate-700">
                Email
                <input required type="email" name="email" value={form.email} onChange={handleChange} autoComplete="email" className="mt-2 min-h-12 w-full rounded-xl border border-slate-200 bg-white px-4 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10" placeholder="you@company.com" />
              </label>
              <label className="block text-sm font-medium text-slate-700 sm:col-span-2">
                Phone <span className="font-normal text-slate-400">(optional)</span>
                <input type="tel" name="phone" value={form.phone} onChange={handleChange} autoComplete="tel" className="mt-2 min-h-12 w-full rounded-xl border border-slate-200 bg-white px-4 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10" placeholder="Your phone number" />
              </label>
              <label className="block text-sm font-medium text-slate-700 sm:col-span-2">
                How can we help?
                <textarea required name="message" value={form.message} onChange={handleChange} rows={5} className="mt-2 w-full resize-y rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10" placeholder="Tell us a little about your project..." />
              </label>
            </div>
            {feedback && <p role="alert" className="mt-4 text-sm text-red-600">{feedback}</p>}
            <button type="submit" disabled={sending} className="group mt-5 inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-blue-600 px-6 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-wait disabled:opacity-60">
              {sending ? "Sending..." : "Send your message"}
              {!sending && <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-1" />}
            </button>
          </form>

          <div className="relative isolate overflow-hidden rounded-3xl bg-[#0b1728] p-4 shadow-lg sm:p-5">
            <svg aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 h-full w-full opacity-25" viewBox="0 0 600 700" fill="none" preserveAspectRatio="none">
              {[0, 1, 2, 3, 4, 5, 6].map((line) => (
                <path key={line} d={`M${350 + line * 28} 730 C${420 + line * 20} 520, ${480 + line * 16} 220, 640 ${-50 + line * 48}`} stroke="white" strokeWidth="1" />
              ))}
            </svg>
            <div aria-hidden="true" className="pointer-events-none absolute -left-16 -top-16 z-0 h-48 w-48 rounded-full bg-blue-600/20 blur-[70px]" />
            <div className="relative z-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
            {email && (
              <a href={`mailto:${email}`} className="group flex min-w-0 items-center gap-4 rounded-2xl border border-white/15 bg-white/[0.04] p-4 transition duration-200 hover:-translate-y-0.5 hover:border-blue-300/60 hover:bg-white/[0.08] hover:shadow-lg hover:shadow-blue-950/20 sm:p-5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-500/15 text-blue-300"><Mail aria-hidden="true" className="h-5 w-5" /></span>
                <span className="min-w-0"><span className="block text-xs font-medium text-slate-400 transition-colors group-hover:text-blue-300">Email us</span><span className="mt-1 block break-all text-sm font-semibold text-white transition-colors group-hover:text-blue-200">{email}</span></span>
              </a>
            )}
            {phone && (
              <a href={`tel:${phoneHref}`} className="group flex min-w-0 items-center gap-4 rounded-2xl border border-white/15 bg-white/[0.04] p-4 transition duration-200 hover:-translate-y-0.5 hover:border-blue-300/60 hover:bg-white/[0.08] hover:shadow-lg hover:shadow-blue-950/20 sm:p-5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-500/15 text-blue-300"><Phone aria-hidden="true" className="h-5 w-5" /></span>
                <span className="min-w-0"><span className="block text-xs font-medium text-slate-400 transition-colors group-hover:text-blue-300">Call us</span><span className="mt-1 block text-sm font-semibold text-white transition-colors group-hover:text-blue-200">{phone}</span></span>
              </a>
            )}
            {address && (
              <div className="group flex min-w-0 items-start gap-4 rounded-2xl border border-white/15 bg-white/[0.04] p-4 transition duration-200 hover:-translate-y-0.5 hover:border-blue-300/60 hover:bg-white/[0.08] hover:shadow-lg hover:shadow-blue-950/20 sm:p-5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-500/15 text-blue-300"><MapPin aria-hidden="true" className="h-5 w-5" /></span>
                <span className="min-w-0"><span className="block text-xs font-medium text-slate-400 transition-colors group-hover:text-blue-300">Visit us</span><span className="mt-1 block whitespace-pre-line text-sm font-semibold leading-5 text-white transition-colors group-hover:text-blue-200">{address}</span></span>
              </div>
            )}
            {socialLinks.length > 0 && (
              <div className="group rounded-2xl border border-white/15 bg-white/[0.04] p-4 transition duration-200 hover:-translate-y-0.5 hover:border-blue-300/60 hover:bg-white/[0.08] hover:shadow-lg hover:shadow-blue-950/20 sm:p-5">
                <p className="mb-3 text-xs font-medium text-slate-400 transition-colors group-hover:text-blue-300">Follow us</p>
                <div className="flex flex-wrap gap-2">
                  {socialLinks.map(([network, url]) => {
                    const Icon = socialIcons[network];
                    return (
                      <a key={network} href={url} target="_blank" rel="noreferrer" aria-label={socialLabels[network] || network} title={socialLabels[network] || network} className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 text-slate-300 transition hover:border-blue-300/60 hover:bg-blue-500/15 hover:text-blue-200">
                        {Icon ? <Icon aria-hidden="true" className="h-4 w-4" /> : <span className="text-xs font-bold">X</span>}
                      </a>
                    );
                  })}
                </div>
              </div>
            )}
            </div>
          </div>
        </div>

        <div className="mt-5 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
          <iframe
            title="A2IT office location"
            src={`https://maps.google.com/maps?q=${encodeURIComponent(mapQuery)}&z=14&output=embed`}
            className="h-64 w-full border-0 sm:h-80"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  );
}
