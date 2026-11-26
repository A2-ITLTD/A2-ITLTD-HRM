"use client";

import CountUp from "react-countup";
import { useInView } from "react-intersection-observer";

export default function AnimatedNumber({
  value,
  className = "",
  duration = 2,
}) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.4 });
  const text = String(value ?? "");
  const match = text.match(/^([^\d]*)([\d.,]+)(.*)$/);

  if (!match) {
    return (
      <span ref={ref} className={className}>
        {text}
      </span>
    );
  }

  const prefix = match[1];
  const raw = match[2];
  const suffix = match[3];
  const end = Number(raw.replace(/,/g, ""));
  const decimals = raw.includes(".") ? raw.split(".")[1].length : 0;

  return (
    <span ref={ref} className={className}>
      {inView ? (
        <CountUp
          start={0}
          end={end}
          duration={duration}
          separator=","
          decimals={decimals}
          prefix={prefix}
        />
      ) : (
        `${prefix}0`
      )}
      {suffix}
    </span>
  );
}
