"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { fetchLeaders } from "@/lib/api/leaders";

const waveDots = [];
for (let row = 0; row < 25; row += 1) {
  for (let column = 0; column <= 60; column += 1) {
    const x = column * 20;
    const y = 205 + row * 17 + Math.sin(column * 0.13 + row * 0.09) * 58;
    const waveCenter = 385 + Math.sin(column * 0.115) * 92;
    const distance = Math.abs(y - waveCenter);
    waveDots.push({ x, y, bright: distance < 38, glow: distance < 13 });
  }
}

function ProfileCard({ name, title, image, objectPosition = "center top", index, reduceMotion, priority = false }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: reduceMotion ? 0 : 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: reduceMotion ? 0 : 0.5, delay: reduceMotion ? 0 : index * 0.08 }}
      className="group min-w-0"
    >
      <div className="relative aspect-square overflow-hidden bg-[#f5f7fa] shadow-[0_14px_28px_-20px_rgba(23,32,51,0.45)]">
        {image ? (
          image.startsWith("/") ? (
            <Image
              src={image}
              alt={name}
              fill
              priority={priority}
              sizes="(max-width: 767px) 90vw, (max-width: 1023px) 45vw, 33vw"
              style={{ objectPosition }}
              className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03] motion-reduce:transition-none"
            />
          ) : (
            <img
              src={image}
              alt={name}
              loading="lazy"
              style={{ objectPosition }}
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03] motion-reduce:transition-none"
            />
          )
        ) : (
          <div className="absolute inset-0 bg-gradient-to-br from-blue-100 via-slate-100 to-blue-200" aria-hidden="true" />
        )}
      </div>
      <div className="pt-4 text-center sm:pt-5">
        <h3 className="text-base font-semibold tracking-tight text-white sm:text-lg">{name}</h3>
        <p className="mt-1 text-xs font-medium text-blue-300 sm:text-sm">{title}</p>
      </div>
    </motion.article>
  );
}

function MemberSkeleton() {
  return (
    <div className="animate-pulse" aria-hidden="true">
      <div className="aspect-square bg-white/10" />
      <div className="mt-4 h-5 w-2/3 rounded bg-white/10" />
      <div className="mt-2 h-3 w-1/3 rounded bg-white/10" />
    </div>
  );
}

export default function LeadershipSection() {
  const reduceMotion = useReducedMotion();
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAll, setShowAll] = useState(false);
  const visible = showAll ? members : members.slice(0, 5);
  const featured = visible.slice(0, 2);
  const rest = visible.slice(2);

  useEffect(() => {
    let isMounted = true;

    fetchLeaders()
      .then((data) => {
        if (isMounted) setMembers(data);
      })
      .finally(() => {
        if (isMounted) setLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <section className="relative isolate overflow-hidden bg-[#0b1728] py-16 text-white sm:py-20 lg:py-24" aria-labelledby="leadership-heading">
      <svg aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 h-full w-full opacity-25" viewBox="0 0 1200 800" fill="none" preserveAspectRatio="none">
        {[0, 1, 2, 3, 4, 5, 6, 7].map((line) => (
          <path key={line} d={`M${650 + line * 34} 850 C${760 + line * 24} ${600 - line * 18}, ${840 + line * 20} ${270 - line * 10}, 1240 ${-80 + line * 52}`} stroke="white" strokeWidth="1" />
        ))}
        {[0, 1, 2, 3].map((line) => (
          <path key={`lower-${line}`} d={`M-50 ${660 + line * 34} C${210 + line * 26} ${580 + line * 20}, ${410 + line * 20} ${760 + line * 8}, 680 850`} stroke="white" strokeWidth="1" />
        ))}
      </svg>
      <svg aria-hidden="true" className="pointer-events-none absolute inset-0 z-[1] h-full w-full overflow-hidden opacity-90" viewBox="0 0 1200 800" fill="none" preserveAspectRatio="none">
        <defs>
          <radialGradient id="leadership-wave-glow">
            <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#2563eb" stopOpacity="0" />
          </radialGradient>
        </defs>
        <g className="team-wave-glow">
          <circle cx="390" cy="370" r="125" fill="url(#leadership-wave-glow)" />
          <circle cx="850" cy="415" r="145" fill="url(#leadership-wave-glow)" />
        </g>
        <g className="team-wave-motion">
          {waveDots.map(({ x, y, bright, glow }, index) => (
            <circle
              key={index}
              cx={x}
              cy={y}
              r={glow ? 2.2 : bright ? 1.8 : 1.35}
              fill={glow ? "#67e8f9" : bright ? "#38bdf8" : "#2563eb"}
              opacity={glow ? 0.92 : bright ? 0.64 : 0.24}
            />
          ))}
        </g>
      </svg>

      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="relative isolate overflow-hidden rounded-[2rem] border border-white/10 bg-[#0b1728]/25 p-5 shadow-[0_24px_70px_rgba(0,0,0,0.2)] sm:p-8 lg:p-12">
        <motion.header
          initial={{ opacity: 0, y: reduceMotion ? 0 : 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: reduceMotion ? 0 : 0.55 }}
          className="mb-10 text-center sm:mb-14"
        >
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-blue-300 sm:text-sm">
            A2IT leadership
          </p>
          <h2 id="leadership-heading" className="text-balance text-3xl font-semibold tracking-[-0.04em] text-white sm:text-4xl lg:text-5xl">
            Our leadership team
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-6 text-slate-300 sm:text-base sm:leading-7">
            Meet the people guiding our work and bringing great ideas to life.
          </p>
        </motion.header>

        <div className="mx-auto max-w-6xl">
          <div className="mx-auto grid max-w-2xl grid-cols-1 gap-x-6 gap-y-9 sm:grid-cols-2 sm:gap-x-8 sm:gap-y-12">
            {loading
              ? [0, 1].map((item) => <MemberSkeleton key={item} />)
              : featured.map((member, index) => (
                  <ProfileCard
                    key={member._id || member.name}
                    id={member._id || member.name}
                    name={member.name}
                    title={member.title}
                    image={member.image}
                    objectPosition={member.objectPosition || "center 40%"}
                    index={index}
                    reduceMotion={reduceMotion}
                    priority={index === 0}
                  />
                ))}
          </div>

          <div className="mx-auto mt-9 grid max-w-4xl grid-cols-1 gap-x-6 gap-y-9 sm:grid-cols-2 sm:gap-x-8 sm:gap-y-12 md:mt-12 md:grid-cols-3">
            {loading
              ? [0, 1, 2].map((item) => <MemberSkeleton key={item} />)
              : rest.map((member, index) => (
                  <ProfileCard
                    key={member._id || member.name}
                    id={member._id || member.name}
                    name={member.name}
                    title={member.title}
                    image={member.image}
                    objectPosition={member.objectPosition || "center 40%"}
                    index={index + 2}
                    reduceMotion={reduceMotion}
                  />
                 ))}
           </div>

           {!loading && members.length > 5 ? (
             <div className="mt-10 flex justify-center">
               <button
                 type="button"
                 onClick={() => setShowAll((current) => !current)}
                 aria-expanded={showAll}
                 className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3 text-sm font-semibold text-white transition hover:border-blue-300 hover:bg-white/10"
               >
                 {showAll ? "Show less" : "View more members"}
                 <ChevronDown
                   aria-hidden="true"
                   className={`h-4 w-4 transition-transform ${showAll ? "rotate-180" : ""}`}
                 />
               </button>
             </div>
           ) : null}
         </div>
         </div>
      </div>
    </section>
  );
}
