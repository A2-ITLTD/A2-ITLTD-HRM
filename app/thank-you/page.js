"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import LottieImport from "lottie-react";
import animationData from "@/public/document.json";
import { ArrowRight, Check, Mail, Phone } from "lucide-react";
import { useSiteSettings } from "@/context/SiteSettingsContext";
import {
  THANK_YOU_DELAY_MS,
  getReturnToFromStorage,
} from "@/components/shared/contactSuccessRedirect";

const Lottie = LottieImport?.default || LottieImport;

export default function ThankYouPage() {
  const router = useRouter();
  const site = useSiteSettings();
  const returnToRef = useRef("/");
  const [secondsLeft, setSecondsLeft] = useState(
    Math.ceil(THANK_YOU_DELAY_MS / 1000),
  );

  useEffect(() => {
    const stored = getReturnToFromStorage();
    let resolved = "/";
    if (typeof window !== "undefined") {
      const fallback = document.referrer
        ? new URL(document.referrer).pathname
        : "/";
      resolved = stored && stored.startsWith("/") ? stored : fallback || "/";
      returnToRef.current = resolved;
    }

    const timeoutId = window.setTimeout(() => {
      try {
        sessionStorage.removeItem("thankYouReturnTo");
      } catch {}
      router.replace(resolved);
    }, THANK_YOU_DELAY_MS);

    const intervalId = window.setInterval(() => {
      setSecondsLeft((current) => Math.max(current - 1, 0));
    }, 1000);

    return () => {
      window.clearTimeout(timeoutId);
      window.clearInterval(intervalId);
    };
  }, [router]);

  return (
    <main className="relative isolate flex min-h-screen items-center justify-center overflow-hidden bg-[linear-gradient(135deg,#07111f_0%,#0b1830_55%,#101b38_100%)] px-4 py-12 text-white">
      <div aria-hidden="true" className="pointer-events-none absolute -left-32 -top-32 h-[28rem] w-[28rem] rounded-full bg-blue-600/20 blur-[110px]" />
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-40 -right-24 h-[30rem] w-[30rem] rounded-full bg-sky-500/10 blur-[120px]" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-[0.06] bg-[linear-gradient(rgba(255,255,255,0.65)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.65)_1px,transparent_1px)] bg-[size:72px_72px]" />

      <div className="relative z-10 w-full max-w-2xl rounded-[2rem] border border-white/10 bg-white/[0.04] p-8 text-center shadow-[0_24px_70px_rgba(0,0,0,0.25)] backdrop-blur-xl sm:p-12">
        <div className="mx-auto mb-7 h-52 w-52 rounded-full bg-gradient-to-br from-blue-500/15 to-sky-400/5 p-3 ring-1 ring-white/10 sm:h-60 sm:w-60">
          <Lottie
            animationData={animationData}
            loop
            autoplay
            style={{ width: "100%", height: "100%" }}
          />
        </div>

        <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-300/25 bg-emerald-400/10 px-4 py-2">
          <span className="grid h-5 w-5 place-items-center rounded-full bg-emerald-400 text-[#07111f]">
            <Check aria-hidden="true" className="h-3 w-3" strokeWidth={3} />
          </span>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-emerald-200">
            Message received
          </p>
        </div>

        <h1
          className="text-balance text-4xl font-semibold tracking-[-0.045em] sm:text-5xl"
          style={{ fontFamily: "var(--font-oswald), sans-serif" }}
        >
          Your message is on its way
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-base leading-7 text-slate-300">
          Thanks for reaching out. Our team will get back to you within 1–2
          business days.
        </p>

        {(site?.email || site?.phone) && (
          <div className="mt-9">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
              Need something sooner?
            </p>
            <div className="mt-3 flex flex-wrap items-center justify-center gap-3">
              {site?.email && (
                <a
                  href={`mailto:${site.email}`}
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.05] px-4 py-2 text-sm text-slate-200 transition hover:border-blue-300 hover:text-white"
                >
                  <Mail aria-hidden="true" className="h-4 w-4 text-blue-300" />
                  {site.email}
                </a>
              )}
              {site?.phone && (
                <a
                  href={`tel:${String(site.phone).replace(/[^+\d]/g, "")}`}
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.05] px-4 py-2 text-sm text-slate-200 transition hover:border-blue-300 hover:text-white"
                >
                  <Phone aria-hidden="true" className="h-4 w-4 text-blue-300" />
                  {site.phone}
                </a>
              )}
            </div>
          </div>
        )}

        <div className="mt-9 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-5 py-2.5 text-sm text-slate-300">
          <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
          Returning to the previous page in{" "}
          <span className="font-semibold text-white">{secondsLeft}s</span>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
          <button
            type="button"
            onClick={() => router.replace(returnToRef.current || "/")}
            className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-7 py-3 text-sm font-semibold text-white shadow-[0_12px_26px_-10px_rgba(37,99,235,0.75)] transition hover:bg-blue-700 active:scale-95"
          >
            Go back now
            <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </button>
          <Link
            href="/contact"
            className="text-sm font-medium text-slate-300 underline decoration-white/25 underline-offset-4 transition hover:text-white"
          >
            Send another message
          </Link>
        </div>
      </div>
    </main>
  );
}
