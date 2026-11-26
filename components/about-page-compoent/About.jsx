import React from "react";
import MissionAndTeam from "./MissionAndTeam";
import ValuesSection from "./ValuesSection";
import BrandPromiseSection from "./BrandPromiseSection";
import LaunchCTA from "@/components/home-page-components/LaunchCTA";
import LeadershipSection from "./LeadershipSection";
import EngineeringPractices from "./EngineeringPractices";
import CompanyGallery from "@/components/home-page-components/CompanyGallery";
import PageImage from "@/components/shared/PageImage";
import AnimatedNumber from "@/components/shared/AnimatedNumber";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  defaultTrackRecords,
  getDisplayValue,
  getLabel,
  recordsFor,
} from "@/lib/api/trackRecords";
const About = ({ trackRecords }) => {
  const records = recordsFor(
    trackRecords?.length ? trackRecords : defaultTrackRecords(),
    "about",
  );

  return (
    <div className="bg-white text-black">
      {/* Hero Section */}
      <section className="relative isolate flex min-h-[min(700px,calc(100svh-4rem))] items-center overflow-hidden bg-[#07111f] text-white sm:min-h-[min(740px,calc(100svh-5rem))] lg:min-h-[min(780px,calc(100svh-5rem))]">
        <PageImage
          slot="aboutHero"
          alt="A team sharing ideas and collaborating in their workplace"
          className="absolute inset-0 -z-20 h-full w-full object-cover"
          objectPosition="62% center"
        />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,#07111f_0%,rgba(7,17,31,0.98)_29%,rgba(7,17,31,0.88)_48%,rgba(7,17,31,0.5)_72%,rgba(7,17,31,0.22)_100%)]" />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(0deg,rgba(7,17,31,0.55),transparent_45%,rgba(7,17,31,0.12))]" />
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_78%_42%,rgba(37,99,235,0.18),transparent_42%)]" />

        <div className="mx-auto w-full max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10 lg:py-24">
          <div className="max-w-4xl">
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-blue-200 sm:text-sm">
              About A2IT
            </p>
            <h1 className="max-w-4xl text-balance text-5xl font-semibold leading-[1.05] tracking-[-0.045em] sm:text-6xl lg:text-[4rem]">
              Technology that moves business forward.
            </h1>
            <div className="mt-7 max-w-3xl space-y-4 text-base leading-7 text-slate-300 sm:text-lg sm:leading-8">
              <p>
                We bring people, ideas, and technology together to help businesses
                solve real challenges and make meaningful progress.
              </p>
              <p>
                From software and eCommerce to digital growth, our team pairs
                practical expertise with a thoughtful, collaborative approach.
              </p>
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="#our-mission"
                className="group inline-flex min-h-14 items-center gap-3 rounded-full bg-blue-600 px-7 text-base font-semibold text-white shadow-xl shadow-blue-950/40 transition hover:bg-blue-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-300"
              >
                Discover our story
                <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex min-h-14 items-center justify-center gap-2 rounded-full border border-white/20 bg-white/[0.04] px-7 text-base font-semibold text-white transition hover:border-white/40 hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-300"
              >
                Talk to our team
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section aria-label="A2IT at a glance" className="relative z-10 mx-auto -mt-8 w-full max-w-7xl px-5 sm:-mt-10 sm:px-8 lg:px-10">
        <div className="grid overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_24px_60px_-32px_rgba(15,23,42,0.35)] sm:grid-cols-2 lg:grid-cols-4">
          {records.map((record, index) => (
            <div key={record.key} className={`px-5 py-6 text-center sm:px-7 sm:py-7 ${index > 0 ? "border-t border-slate-200 sm:border-t-0 lg:border-l lg:border-t-0" : ""} ${index >= 2 ? "sm:border-t sm:border-slate-200 lg:border-t-0" : ""} ${index % 2 === 1 ? "sm:border-l sm:border-slate-200" : ""}`}>
              <p className="text-3xl font-semibold tracking-[-0.04em] text-[#0b1728] sm:text-4xl">
                <AnimatedNumber value={getDisplayValue(record)} />
              </p>
              <p className="mt-2 text-sm leading-5 text-slate-600 sm:text-base">{getLabel(record, "about")}</p>
            </div>
          ))}
        </div>
      </section>

      <MissionAndTeam />
      <ValuesSection />
      <BrandPromiseSection />
      <LaunchCTA
        label="Software development capabilities"
        title="Unlock your software development capabilities with A2IT."
        description="Bring your next idea, platform, or technical challenge to our team. From software engineering and system integration to QA, maintenance, DevSecOps, and cybersecurity, we’ll help you find the right expertise and move forward with confidence."
        buttonText="Discuss your project"
        centered
      />
      <EngineeringPractices />
      <LeadershipSection />
      <CompanyGallery />
    </div>
  );
};

export default About;
