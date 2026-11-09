"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";
import { FaFacebookF, FaInstagram, FaLinkedinIn } from "react-icons/fa";
import { useSiteSettings } from "@/context/SiteSettingsContext";

const strengths = [
  "A senior, collaborative team",
  "Solutions designed around your business",
  "Support from first idea to launch and beyond",
];

export default function WhoRWe() {
  const site = useSiteSettings();
  const shouldReduceMotion = useReducedMotion();
  const socials = [
    { url: site.social?.linkedin, icon: <FaLinkedinIn />, label: "LinkedIn" },
    { url: site.social?.facebook, icon: <FaFacebookF />, label: "Facebook" },
    { url: site.social?.instagram, icon: <FaInstagram />, label: "Instagram" },
  ].filter((social) => social.url);

  return (
    <section className="bg-white py-20 sm:py-24 lg:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[0.95fr_1.05fr] lg:gap-20 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.55 }}
          className="relative"
        >
          <div className="relative aspect-[5/4] overflow-hidden rounded-[2rem] bg-slate-100">
            <Image
              src="/assets/backgroundImg/office-background.jpg"
              alt="A2IT team collaborating on digital solutions"
              fill
              sizes="(max-width: 1024px) 90vw, 44vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/45 via-transparent to-transparent" />
            <div className="absolute bottom-5 left-5 right-5 rounded-2xl border border-white/20 bg-white/95 p-5 shadow-xl backdrop-blur sm:bottom-7 sm:left-7 sm:right-7 sm:p-6">
              <p className="text-sm font-semibold uppercase tracking-[0.15em] text-blue-600">
                A2IT Ltd
              </p>
              <p className="mt-2 text-lg font-semibold leading-snug text-slate-900 sm:text-xl">
                Practical technology. Thoughtful people. Progress that lasts.
              </p>
            </div>
          </div>
          <div className="absolute -left-3 -top-4 -z-0 h-24 w-24 rounded-3xl border border-blue-100 sm:-left-5 sm:-top-5 sm:h-32 sm:w-32" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.55, delay: 0.08 }}
        >
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-blue-600">
            Who we are
          </p>
          <h2 className="mt-4 max-w-xl text-balance text-3xl font-semibold tracking-[-0.035em] text-slate-950 sm:text-4xl lg:text-[2.8rem] lg:leading-[1.12]">
            A technology partner invested in your success.
          </h2>
          <p className="mt-6 text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
            A2IT helps organizations turn complex ideas into useful digital
            experiences. Our team brings design, engineering, commerce, and
            digital growth together to build solutions that work in the real
            world.
          </p>
          <ul className="mt-7 space-y-3">
            {strengths.map((strength) => (
              <li key={strength} className="flex items-start gap-3 text-slate-700">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blue-50 text-blue-600">
                  <Check aria-hidden="true" className="h-3.5 w-3.5" />
                </span>
                <span className="leading-6">{strength}</span>
              </li>
            ))}
          </ul>
          <div className="mt-9 flex flex-wrap items-center gap-5">
            <Link
              href="/about"
              className="group inline-flex items-center gap-2 rounded-full bg-slate-950 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-blue-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600"
            >
              More about A2IT
              <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            {socials.length > 0 && (
              <div className="flex items-center gap-2" aria-label="Social media">
                {socials.map((social) => (
                  <a
                    key={social.label}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`A2IT on ${social.label}`}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 text-slate-600 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
