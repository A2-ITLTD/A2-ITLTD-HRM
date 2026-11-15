"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";

const leaders = [
  {
    name: "Avijit Lasker",
    title: "Founder",
    image: "/avijit.png",
    objectPosition: "center 40%",
  },
  {
    name: "Tanni Rani Saha",
    title: "CEO",
    image: "/tanni.png",
    objectPosition: "center 40%",
  },
];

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
        <h3 className="text-base font-semibold tracking-tight text-[#172033] sm:text-lg">{name}</h3>
        <p className="mt-1 text-xs font-medium text-[#2563eb] sm:text-sm">{title}</p>
      </div>
    </motion.article>
  );
}

export default function LeadershipSection() {
  const reduceMotion = useReducedMotion();
  const [teamMembers, setTeamMembers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;

    const loadTeam = async () => {
      try {
        const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/employees`);
        const json = await response.json();
        const members = json.success && Array.isArray(json.data) ? json.data : [];
        const leadershipNames = new Set(leaders.map(({ name }) => name.toLowerCase()));
        const additionalMembers = members
          .filter((member) => member.name && !leadershipNames.has(member.name.toLowerCase()))
          .slice(0, 3)
          .map((member) => ({
            id: member._id || member.name,
            name: member.name,
            title: member.position || member.designation || member.title || (member.role === "developer" ? "Developer" : member.role === "marketing" ? "Marketing" : "Team member"),
            image: getTeamPhoto(member),
          }));

        if (isMounted) setTeamMembers(additionalMembers);
      } catch (error) {
        console.error("Failed to load leadership team profiles", error);
        if (isMounted) setTeamMembers([]);
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    loadTeam();
    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <section className="bg-white px-5 py-16 sm:px-8 sm:py-20 lg:px-10 lg:py-24" aria-labelledby="leadership-heading">
      <div className="mx-auto max-w-7xl">
        <motion.header
          initial={{ opacity: 0, y: reduceMotion ? 0 : 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: reduceMotion ? 0 : 0.55 }}
          className="mb-10 text-center sm:mb-14"
        >
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#2563eb] sm:text-sm">
            A2IT leadership
          </p>
          <h2 id="leadership-heading" className="text-balance text-3xl font-semibold tracking-[-0.04em] text-slate-950 sm:text-4xl lg:text-5xl">
            Our leadership team
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-6 text-slate-600 sm:text-base sm:leading-7">
            Meet the people guiding our work and bringing great ideas to life.
          </p>
        </motion.header>

        <div className="mx-auto max-w-6xl">
          <div className="mx-auto grid max-w-2xl grid-cols-1 gap-x-6 gap-y-9 sm:grid-cols-2 sm:gap-x-8 sm:gap-y-12">
            {leaders.map((leader, index) => (
              <ProfileCard key={leader.name} {...leader} index={index} reduceMotion={reduceMotion} priority={index === 0} />
            ))}
          </div>

          <div className="mx-auto mt-9 grid max-w-4xl grid-cols-1 gap-x-6 gap-y-9 sm:grid-cols-2 sm:gap-x-8 sm:gap-y-12 md:mt-12 md:grid-cols-3">
            {loading
              ? [0, 1, 2].map((item) => (
                  <div key={item} className="animate-pulse" aria-hidden="true">
                    <div className="aspect-square bg-slate-100" />
                    <div className="mt-4 h-5 w-2/3 bg-slate-100" />
                    <div className="mt-2 h-3 w-1/3 bg-slate-100" />
                  </div>
                ))
              : teamMembers.map((member, index) => (
                  <ProfileCard key={member.id} {...member} index={index + 2} reduceMotion={reduceMotion} />
                ))}
          </div>
        </div>
      </div>
    </section>
  );
}
