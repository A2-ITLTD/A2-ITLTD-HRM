"use client";
import React from "react";
import Image from "next/image";
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaTwitter, FaYoutube } from "react-icons/fa";
import { useSiteSettings } from "@/context/SiteSettingsContext";

const MissionAndTeam = () => {
  const site = useSiteSettings();
  const socialLinks = [
    { label: "Facebook", url: site.social?.facebook, Icon: FaFacebookF },
    { label: "Instagram", url: site.social?.instagram, Icon: FaInstagram },
    { label: "LinkedIn", url: site.social?.linkedin, Icon: FaLinkedinIn },
    { label: "X", url: site.social?.twitter, Icon: FaTwitter },
    { label: "YouTube", url: site.social?.youtube, Icon: FaYoutube },
  ].filter(({ url }) => url);

  return (
    <div className="bg-white text-black font-sans">
      {/* Mission and vision */}
      <section id="our-mission" className="scroll-mt-24 px-5 pb-10 pt-16 sm:px-8 sm:pb-14 sm:pt-20 lg:px-10 lg:pt-28">
        <div className="relative mx-auto grid max-w-7xl overflow-hidden rounded-[1.75rem] border border-slate-200 bg-white shadow-[0_28px_80px_-42px_rgba(15,23,42,0.38)] md:grid-cols-2">
          <article className="flex flex-col justify-center px-7 py-9 sm:px-10 sm:py-12 lg:px-16 lg:py-16">
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-blue-600 sm:text-sm">Our mission</p>
            <h2 className="text-2xl font-semibold leading-snug tracking-[-0.025em] text-[#0b1728] sm:text-3xl lg:text-4xl">
              Help businesses make meaningful progress with technology.
            </h2>
            <p className="mt-5 text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
              We build thoughtful, practical solutions around real business needs—bringing the right expertise and a collaborative team to every challenge.
            </p>
          </article>

          <article className="relative isolate flex flex-col justify-center overflow-hidden bg-[#07111f] px-7 py-9 text-white sm:px-10 sm:py-12 lg:px-16 lg:py-16">
            <svg aria-hidden="true" className="pointer-events-none absolute -right-24 bottom-0 z-0 h-full w-[90%] opacity-20" viewBox="0 0 900 500" fill="none" preserveAspectRatio="none">
              {[0, 1, 2, 3, 4, 5, 6, 7].map((line) => (
                <path key={line} d={`M${220 + line * 24} 520 C${330 + line * 16} ${340 - line * 8}, ${440 + line * 12} ${180 - line * 7}, 920 ${70 + line * 28}`} stroke="white" strokeWidth="1" />
              ))}
            </svg>
            <div className="relative z-10">
              <p className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-blue-200 sm:text-sm">Our vision</p>
              <h2 className="text-2xl font-semibold leading-snug tracking-[-0.025em] sm:text-3xl lg:text-4xl">
                A future where technology creates opportunity for everyone.
              </h2>
              <p className="mt-5 text-base leading-7 text-slate-300 sm:text-lg sm:leading-8">
                We aim to be a trusted partner for organizations ready to grow, adapt, and create lasting value through digital innovation.
              </p>
            </div>
          </article>

          <div aria-hidden="true" className="absolute left-1/2 top-1/2 z-10 hidden h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-[5px] border-white bg-white shadow-lg md:flex">
            <Image
              src="/logo/a2it_round_favicon.png"
              alt=""
              width={64}
              height={64}
              className="h-full w-full rounded-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Who We Are */}
      <section className="bg-slate-50 px-5 py-16 sm:px-8 sm:py-20 lg:px-10 lg:py-24">
        <div className="mx-auto grid max-w-7xl items-start gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <div className="relative lg:sticky lg:top-24 lg:self-start">
            <div aria-hidden="true" className="absolute -inset-3 -z-10 rounded-[2rem] bg-gradient-to-br from-blue-200/70 via-cyan-100/50 to-transparent blur-xl" />
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-blue-600 sm:text-sm">
              Our team in the Dhaka office
            </p>
            <div className="relative aspect-[1.3] overflow-hidden rounded-[1.5rem] border border-white shadow-[0_24px_70px_-34px_rgba(15,23,42,0.35)] sm:aspect-[1.25] sm:rounded-[2rem]">
              <Image
                src="/Modern A2IT Team Lounge Portrait.png"
                alt="The A2IT team at the company's Dhaka office"
                fill
                sizes="(max-width: 1024px) 100vw, 52vw"
                className="object-cover object-center"
              />
            </div>
            {socialLinks.length > 0 && (
              <div className="mt-5 flex items-center gap-3" role="group" aria-label="Follow A2IT">
                <span className="mr-1 text-sm font-medium text-slate-600">Follow us</span>
                {socialLinks.map(({ label, url, Icon }) => (
                  <a
                    key={label}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    title={label}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 transition hover:border-blue-600 hover:bg-blue-600 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                  >
                    <Icon aria-hidden="true" className="h-4 w-4" />
                  </a>
                ))}
              </div>
            )}
          </div>

          <div className="space-y-16 pt-3 lg:pt-0">
            <article>
              <p className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-blue-600 sm:text-sm">
                Who we are
              </p>
              <h2 className="max-w-xl text-balance text-3xl font-semibold leading-tight tracking-[-0.035em] text-slate-950 sm:text-4xl lg:text-5xl">
                A team that makes technology work for people.
              </h2>
              <p className="mt-5 max-w-xl text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
                A2IT brings together expertise across software, eCommerce, and digital services to help businesses find clear, practical ways forward.
              </p>
              <p className="mt-4 max-w-xl text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
                We listen first, work closely with our clients, and shape solutions around the goals and challenges that matter to them.
              </p>
              <p className="mt-4 max-w-xl text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
                Our work spans web and software development, mobile applications, eCommerce, and digital growth—bringing different skills together as each project calls for them.
              </p>
            </article>

            <article className="border-t border-slate-200 pt-10">
              <p className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-blue-600 sm:text-sm">
                Our story
              </p>
              <h2 className="max-w-xl text-balance text-3xl font-semibold leading-tight tracking-[-0.035em] text-slate-950 sm:text-4xl">
                From solving today’s needs to building what comes next.
              </h2>
              <div className="mt-5 max-w-xl space-y-4 text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
                <p>
                  A2IT began with a simple belief: the right technology can make work clearer, businesses stronger, and new ideas possible.
                </p>
                <p>
                  As our work grew, so did our capabilities—from software and web development to eCommerce, mobile apps, and digital growth. Each area brings a different opportunity to make everyday work more effective.
                </p>
                <p>
                  We have learned that good outcomes start with understanding the people, processes, and goals behind every brief. That perspective helps us focus on useful solutions rather than technology for its own sake.
                </p>
                <p>
                  Today, we work alongside organizations to understand their goals, untangle complex challenges, and create practical digital solutions built around real needs. We keep the conversation open from the first idea through delivery, so the work stays connected to what matters.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>
    </div>
  );
};

export default MissionAndTeam;
