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
    <section className="bg-white py-14 sm:py-20">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[0.95fr_1.05fr] lg:gap-20 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 64 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.75, ease: "easeOut" }}
          className="relative"
        >
          <div className="relative mx-auto aspect-[5/4] w-full max-w-[580px]">
            <div className="absolute left-0 top-0 h-[72%] w-[77%] overflow-hidden rounded-2xl border-4 border-white bg-slate-100 shadow-xl sm:rounded-3xl">
              <Image
                src="/images/project (6).jpeg"
                alt="Online retail website design and product experience"
                fill
                sizes="(max-width: 1024px) 70vw, 34vw"
                className="object-cover object-top"
              />
            </div>
            <div className="absolute right-0 top-[14%] h-[43%] w-[48%] overflow-hidden rounded-2xl border-4 border-white bg-slate-100 shadow-xl sm:rounded-3xl">
              <Image
                src="/images/project (4).jpeg"
                alt="Electric bike online store project preview"
                fill
                sizes="(max-width: 1024px) 45vw, 22vw"
                className="object-cover object-top"
              />
            </div>
            <div className="absolute bottom-0 left-[13%] h-[39%] w-[55%] overflow-hidden rounded-2xl border-4 border-white bg-slate-100 shadow-xl sm:rounded-3xl">
              <Image
                src="/images/project (9).jpeg"
                alt="Fashion eCommerce storefront project preview"
                fill
                sizes="(max-width: 1024px) 50vw, 26vw"
                className="object-cover object-top"
              />
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 72 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.75, delay: shouldReduceMotion ? 0 : 0.14, ease: "easeOut" }}
        >
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-blue-600 sm:text-sm">
            Who we are
          </p>
          <h2 className="mt-4 max-w-xl text-balance text-3xl font-semibold leading-tight tracking-[-0.035em] text-slate-950 sm:text-4xl lg:text-5xl">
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
              className="group inline-flex items-center gap-2 rounded-full bg-blue-600 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-blue-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600"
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
