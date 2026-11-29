"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUp, ArrowUpRight, Mail, Minus, Plus, MapPin, Phone } from "lucide-react";
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaTwitter, FaYoutube } from "react-icons/fa";
import Logo from "./Logo";
import { useSiteSettings } from "@/context/SiteSettingsContext";

const Footer = () => {
  const pathname = usePathname();
  const site = useSiteSettings();
  const networkCanvasRef = useRef(null);
  const [showMore, setShowMore] = useState(false);
  const telHref = `tel:${(site.phone || "").replace(/[^+\d]/g, "")}`;

  useEffect(() => {
    const canvas = networkCanvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = 0;
    let height = 0;
    let frame = 0;
    let nodes = [];

    const resize = () => {
      const bounds = canvas.getBoundingClientRect();
      const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
      width = bounds.width;
      height = bounds.height;
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      const count = Math.max(24, Math.min(100, Math.round(width / 15)));
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.28,
        vy: (Math.random() - 0.5) * 0.22,
        radius: Math.random() > 0.88 ? 2 : 1.2,
      }));
    };

    const draw = () => {
      context.clearRect(0, 0, width, height);
      for (let i = 0; i < nodes.length; i += 1) {
        const node = nodes[i];
        for (let j = i + 1; j < nodes.length; j += 1) {
          const other = nodes[j];
          const dx = node.x - other.x;
          const dy = node.y - other.y;
          const distance = Math.hypot(dx, dy);
          if (distance < 145) {
            context.beginPath();
            context.moveTo(node.x, node.y);
            context.lineTo(other.x, other.y);
            context.strokeStyle = `rgba(56, 189, 248, ${(1 - distance / 145) * 0.24})`;
            context.lineWidth = 0.7;
            context.stroke();
          }
        }
        context.beginPath();
        context.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
        context.fillStyle = "rgba(125, 211, 252, 0.72)";
        context.shadowColor = "rgba(34, 211, 238, 0.7)";
        context.shadowBlur = node.radius > 1.5 ? 10 : 4;
        context.fill();
        context.shadowBlur = 0;
        if (!reducedMotion) {
          node.x += node.vx;
          node.y += node.vy;
          if (node.x < 0 || node.x > width) node.vx *= -1;
          if (node.y < 0 || node.y > height) node.vy *= -1;
        }
      }
      if (!reducedMotion) frame = window.requestAnimationFrame(draw);
    };

    resize();
    draw();
    if (!reducedMotion) window.addEventListener("resize", resize);

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
    };
  }, []);

  if (pathname === "/promotions/website/") return null;

  const columns = [
    {
      title: "Services",
      links: [
        ["Web & App Development", "/contact?service=custom-web-development"],
        ["eCommerce", "/services/e-commerce"],
        ["Mobile Apps", "/services/mobile-app"],
        ["AI & Automation", "/contact?service=ai-automation"],
        ["SEO & Digital Growth", "/services/seo", true],
        ["ERP & Business Systems", "/services/erp", true],
      ],
    },
    {
      title: "Solutions",
      extra: true,
      links: [
        ["Web Platforms", "/contact?service=custom-web-development"],
        ["Commerce & Marketplaces", "/services/e-commerce"],
        ["Business Systems", "/services/erp"],
        ["Cloud & Hosting", "/services/server-hosting"],
        ["Digital Growth", "/services/seo"],
      ],
    },
    {
      title: "Company",
      links: [
        ["About A2IT", "/about"],
        ["Careers", "/careers"],
        ["Contact", "/contact"],
      ],
    },
    {
      title: "Resources",
      links: [
        ["Insights & Blog", "/blog"],
        ["Case Studies", "/portfolio"],
        ["Privacy Policy", "/privacy-policy"],
        ["Terms of Service", "/terms-of-service"],
      ],
    },
  ];

  const socialLinks = [
    { label: "Facebook", url: site.social?.facebook, Icon: FaFacebookF },
    { label: "Instagram", url: site.social?.instagram, Icon: FaInstagram },
    { label: "LinkedIn", url: site.social?.linkedin, Icon: FaLinkedinIn },
    { label: "X", url: site.social?.twitter, Icon: FaTwitter },
    { label: "YouTube", url: site.social?.youtube, Icon: FaYoutube },
  ].filter(({ url }) => url);

  return (
    <footer className="relative isolate overflow-hidden border-t border-white/10 bg-[#07111f] text-slate-200">
      <div aria-hidden="true" className="footer-glow-drift pointer-events-none absolute -right-24 top-0 z-0 h-96 w-96 rounded-full bg-blue-500/15 blur-[100px]" />
      <svg aria-hidden="true" className="pointer-events-none absolute -right-24 top-0 z-0 h-full w-[65%] opacity-20" viewBox="0 0 900 600" fill="none" preserveAspectRatio="none">
        {[0, 1, 2, 3, 4, 5, 6, 7].map((line) => (
          <path key={line} d={`M${280 + line * 32} 640 C${380 + line * 24} 430, ${460 + line * 18} 160, 940 ${-80 + line * 48}`} stroke="white" strokeWidth="1" />
        ))}
      </svg>
      <canvas ref={networkCanvasRef} aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 h-full w-full opacity-65" />
      <div className="relative z-10 mx-auto max-w-7xl px-4 py-10 sm:px-8 sm:py-12 lg:px-10 lg:py-14">
        <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.02] px-5 py-9 shadow-[0_20px_60px_rgba(0,0,0,0.16)] sm:px-8 sm:py-10 lg:px-10 lg:py-12">
        <div aria-hidden="true" className="absolute left-0 top-0 h-1 w-full bg-gradient-to-r from-blue-600 via-sky-400 to-transparent" />
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-7">
          <div className="lg:col-span-4">
            <Link href="/" className="inline-flex items-center gap-3" aria-label={`${site.siteName} home`}>
              <span className="flex h-12 items-center brightness-0 invert">
                <Logo />
              </span>
              <span className="text-2xl font-bold tracking-tight text-white">{site.siteName}</span>
            </Link>
            <p className="mt-4 max-w-sm text-base leading-7 text-slate-300">{site.description}</p>
            <div className="mt-6 space-y-3 text-base">
              {site.phone && (
                <a href={telHref} className="group flex items-center gap-3 text-slate-300 transition-colors hover:text-white">
                  <Phone aria-hidden="true" className="h-4 w-4 shrink-0 text-blue-300" />
                  <span>{site.phone}</span>
                </a>
              )}
              {site.email && (
                <a href={`mailto:${site.email}`} className="group flex items-center gap-3 text-slate-300 transition-colors hover:text-white">
                  <Mail aria-hidden="true" className="h-4 w-4 shrink-0 text-blue-300" />
                  <span className="break-all">{site.email}</span>
                </a>
              )}
              {site.address && (
                <div className="flex items-start gap-3 text-slate-300">
                  <MapPin aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-blue-300" />
                  <span className="whitespace-pre-line leading-5">{site.address}</span>
                </div>
              )}
            </div>
          </div>

          {columns
            .filter(({ extra }) => showMore || !extra)
            .map(({ title, links }) => (
              <nav key={title} aria-label={title} className="border-t border-white/15 pt-6 sm:border-t-0 sm:pt-0 lg:col-span-2 lg:border-l lg:border-white/15 lg:pl-6">
                <h2 className="text-sm font-bold uppercase tracking-[0.16em] text-white/75">{title}</h2>
                <ul className="mt-4 space-y-3">
                  {links
                    .filter(([, , extra]) => showMore || !extra)
                    .map(([label, href]) => (
                      <li key={label}>
                        <Link href={href} className="group inline-flex items-center gap-1.5 text-base text-slate-300 transition-colors hover:text-white">
                          {label}
                          <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5 shrink-0 -translate-y-0.5 opacity-0 transition-[opacity,transform] duration-200 group-hover:translate-x-0.5 group-hover:opacity-100" strokeWidth={2} />
                        </Link>
                      </li>
                    ))}
                </ul>
              </nav>
            ))}
        </div>

        <div className="mt-8 flex justify-end">
          <button
            type="button"
            onClick={() => setShowMore((value) => !value)}
            aria-expanded={showMore}
            aria-label={showMore ? "Show fewer footer links" : "Show more footer links"}
            className="inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-2 text-sm font-medium text-slate-200 transition hover:border-cyan-300 hover:bg-white/10 hover:text-white"
          >
            {showMore ? <Minus aria-hidden="true" className="h-4 w-4" /> : <Plus aria-hidden="true" className="h-4 w-4" />}
            {showMore ? "Show less" : "Show more"}
          </button>
        </div>

        <div className="mt-10 flex flex-col gap-5 border-t border-white/15 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-slate-400">© {new Date().getFullYear()} {site.siteName}. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-2">
            {socialLinks.map(({ label, url, Icon }) => (
              <a key={label} href={url} target="_blank" rel="noopener noreferrer" aria-label={label} title={label} className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-slate-300 transition hover:border-white hover:bg-white/20 hover:text-white">
                <Icon aria-hidden="true" className="h-4 w-4" />
              </a>
            ))}
            <a href="#top" className="ml-2 inline-flex items-center gap-2 text-sm font-medium text-slate-300 transition hover:text-white">
              Back to top <ArrowUp aria-hidden="true" className="h-4 w-4 shrink-0" strokeWidth={2} />
            </a>
          </div>
        </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
