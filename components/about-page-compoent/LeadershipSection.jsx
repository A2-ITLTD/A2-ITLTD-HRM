"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { fetchLeaders } from "@/lib/api/leaders";
import Loading from "@/components/shared/Loading";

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

export default function LeadershipSection() {
  const reduceMotion = useReducedMotion();
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [index, setIndex] = useState(0);
  const [step, setStep] = useState(0);
  const [perView, setPerView] = useState(1);
  const trackRef = useRef(null);
  const touchStartX = useRef(0);
  const featured = members.slice(0, 2);
  const rest = members.slice(2);
  const maxIndex = Math.max(0, rest.length - perView);
  const safeIndex = Math.min(index, maxIndex);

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

  useEffect(() => {
    const update = () => {
      const track = trackRef.current;
      const card = track?.querySelector("[data-carousel-card]");
      const gap = track ? parseFloat(window.getComputedStyle(track).columnGap) || 24 : 24;
      setStep(card ? card.getBoundingClientRect().width + gap : 0);
      setPerView(window.innerWidth >= 1024 ? 3 : window.innerWidth >= 640 ? 2 : 1);
    };

    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [loading, rest.length]);

  const moveCarousel = (direction) => {
    if (maxIndex === 0) return;
    setIndex((current) => {
      const base = Math.min(current, maxIndex);
      return (base + direction + maxIndex + 1) % (maxIndex + 1);
    });
  };

  const handleTouchStart = (event) => {
    touchStartX.current = event.touches[0].clientX;
  };

  const handleTouchEnd = (event) => {
    const delta = event.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(delta) > 40) moveCarousel(delta < 0 ? 1 : -1);
  };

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
              ? <div className="col-span-full"><Loading label="Loading team…" compact /></div>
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

          {rest.length > 0 ? (
            <div className="relative mx-auto mt-9 max-w-4xl md:mt-12">
              {rest.length > 3 ? (
                <>
                  <button
                    type="button"
                    onClick={() => moveCarousel(-1)}
                    aria-label="Previous team members"
                    className="absolute -left-3 top-1/2 z-10 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-white/20 bg-[#0b1728]/90 text-white shadow-lg transition hover:border-blue-300 hover:bg-[#12233e] sm:-left-5"
                  >
                    <ChevronLeft aria-hidden="true" className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => moveCarousel(1)}
                    aria-label="Next team members"
                    className="absolute -right-3 top-1/2 z-10 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-white/20 bg-[#0b1728]/90 text-white shadow-lg transition hover:border-blue-300 hover:bg-[#12233e] sm:-right-5"
                  >
                    <ChevronRight aria-hidden="true" className="h-5 w-5" />
                  </button>
                </>
              ) : null}
              <div
                className="overflow-hidden"
                onTouchStart={handleTouchStart}
                onTouchEnd={handleTouchEnd}
              >
                <div
                  ref={trackRef}
                  className="flex gap-x-6 transition-transform duration-500 ease-out sm:gap-x-8 motion-reduce:transition-none"
                  style={{ transform: `translateX(-${safeIndex * step}px)` }}
                >
                  {rest.map((member, index) => (
                    <div
                      key={member._id || member.name}
                      data-carousel-card
                      className="w-full shrink-0 sm:w-[calc(50%-1rem)] lg:w-[calc(33.333%-1.333rem)]"
                    >
                      <ProfileCard
                        id={member._id || member.name}
                        name={member.name}
                        title={member.title}
                        image={member.image}
                        objectPosition={member.objectPosition || "center 40%"}
                        index={index + 2}
                        reduceMotion={reduceMotion}
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ) : null}
         </div>
         </div>
      </div>
    </section>
  );
}
