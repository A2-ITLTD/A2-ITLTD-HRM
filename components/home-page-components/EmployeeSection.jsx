"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";

const localTeamPhotos = [
  { match: "ashik", src: "/ashik.png" },
  { match: "minhajur", src: "/Minhajur.png" },
  { match: "indra", src: "/indra.png" },
  { match: "farha", src: "/farha%20rashid.png" },
];

function getTeamPhoto(member) {
  const name = String(member.name || "").toLowerCase();
  return localTeamPhotos.find(({ match }) => name.includes(match))?.src || member.image;
}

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

export default function EmployeeSection() {
  const [teamMembers, setTeamMembers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchEmployees = async () => {
      try {
        const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/employees`);
        const json = await response.json();
        setTeamMembers(
          json.success && Array.isArray(json.data)
            ? json.data.map((member) => ({ id: member._id, ...member, image: getTeamPhoto(member) }))
            : [],
        );
      } catch (error) {
        console.error("Failed to fetch employees", error);
        setTeamMembers([]);
      } finally {
        setLoading(false);
      }
    };

    fetchEmployees();
  }, []);

  return (
    <section className="relative isolate overflow-hidden bg-[#0b1728] py-14 text-white sm:py-20 lg:py-24">
      <svg aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 h-full w-full opacity-25" viewBox="0 0 1200 800" fill="none" preserveAspectRatio="none">
        {[0, 1, 2, 3, 4, 5, 6, 7].map((line) => (
          <path key={line} d={`M${650 + line * 34} 850 C${760 + line * 24} 600, ${840 + line * 20} 270, 1240 ${-80 + line * 52}`} stroke="white" strokeWidth="1" />
        ))}
        {[0, 1, 2, 3].map((line) => (
          <path key={`lower-${line}`} d={`M-50 ${660 + line * 34} C${210 + line * 26} ${580 + line * 20}, ${410 + line * 20} ${760 + line * 8}, 680 850`} stroke="white" strokeWidth="1" />
        ))}
      </svg>
      <svg aria-hidden="true" className="pointer-events-none absolute inset-0 z-[1] h-full w-full overflow-hidden opacity-90" viewBox="0 0 1200 800" fill="none" preserveAspectRatio="none">
        <defs>
          <radialGradient id="team-wave-glow">
            <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#2563eb" stopOpacity="0" />
          </radialGradient>
        </defs>
        <g className="team-wave-glow">
          <circle cx="390" cy="370" r="125" fill="url(#team-wave-glow)" />
          <circle cx="850" cy="415" r="145" fill="url(#team-wave-glow)" />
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

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-8 lg:px-10">
        <div className="relative isolate overflow-hidden rounded-[2rem] border border-white/10 bg-[#0b1728]/25 p-5 shadow-[0_24px_70px_rgba(0,0,0,0.2)] sm:p-8 lg:p-12">
          <header className="relative z-10 mb-9 grid gap-5 sm:mb-12 md:grid-cols-[1.2fr_0.8fr] md:items-end md:gap-10">
            <div>
              <p className="inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.16em] text-blue-300 sm:text-sm">
                <span aria-hidden="true" className="h-px w-8 bg-blue-500" />
                The people behind the work
                <span aria-hidden="true" className="h-px w-8 bg-blue-500" />
              </p>
              <h2 className="mt-4 max-w-2xl text-balance text-4xl font-medium leading-[1.02] tracking-[-0.045em] text-white sm:text-5xl lg:text-6xl">
                A team that makes things happen.
              </h2>
            </div>
            <div className="max-w-md md:justify-self-end">
              <p className="text-base leading-7 text-slate-300 lg:text-lg lg:leading-8">
                A multidisciplinary team of designers, engineers, and digital specialists, working together to bring your next idea to life.
              </p>
              <Link href="/about" className="group mt-4 inline-flex items-center gap-2 text-sm font-semibold text-blue-300 transition hover:text-white">
                Meet the full team
                <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </header>

          {loading ? (
            <div className="relative z-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4" aria-label="Loading team members">
              {[0, 1, 2, 3].map((item) => (
                <div key={item} className="h-[360px] animate-pulse rounded-2xl border border-white/10 bg-white/[0.04]" />
              ))}
            </div>
          ) : teamMembers.length > 0 ? (
            <div className="relative z-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {teamMembers.map((member) => (
                <article
                  key={member.id}
                  tabIndex={0}
                  className="group relative isolate h-[260px] overflow-hidden rounded-2xl border border-white/10 bg-[#10243d] outline-none transition duration-300 hover:-translate-y-1 hover:border-blue-400/60 hover:shadow-[0_18px_45px_rgba(37,99,235,0.28)] focus-visible:ring-2 focus-visible:ring-blue-400 sm:h-[300px] lg:h-[320px]"
                >
                  {member.image ? (
                    <img
                      src={member.image}
                      alt={member.name}
                      loading="lazy"
                      className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105 group-focus:scale-105"
                    />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-b from-[#10243d] via-[#123c70] to-blue-700 text-white/40">
                      <Sparkles aria-hidden="true" className="h-10 w-10 text-blue-300" />
                    </div>
                  )}
                  <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/95 via-slate-950/35 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus:opacity-100" />
                  <div className="absolute inset-x-0 bottom-0 translate-y-3 p-4 text-left opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus:translate-y-0 group-focus:opacity-100 sm:p-5">
                    <p className="text-xs font-medium text-blue-200">
                      {member.position || (member.role === "developer" ? "Developer" : "Marketing")}
                    </p>
                    <h3 className="mt-1 text-lg font-semibold tracking-tight text-white sm:text-xl">
                      {member.name}
                    </h3>
                    {member.description && (
                      <p className="mt-2 line-clamp-2 text-sm leading-5 text-white/80">
                        {member.description}
                      </p>
                    )}
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <p className="relative z-10 rounded-2xl border border-white/10 bg-white/[0.04] px-5 py-8 text-center text-sm text-slate-300">
              Our team profiles will be here soon.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
