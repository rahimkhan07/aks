"use client";

import { useInView } from "react-intersection-observer";
import CountUp from "react-countup";

interface AnimatedCounterProps {
  end: number;
  suffix?: string;
  prefix?: string;
  label: string;
  duration?: number;
}

export default function AnimatedCounter({
  end,
  suffix = "",
  prefix = "",
  label,
  duration = 2.5,
}: AnimatedCounterProps) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.3 });

  return (
    <div ref={ref} className="text-center">
      <div className="counter-number gradient-text-gold">
        {prefix}
        {inView ? (
          <CountUp end={end} duration={duration} separator="," />
        ) : (
          "0"
        )}
        {suffix}
      </div>
      <div className="text-white/50 text-sm mt-2 font-medium">{label}</div>
    </div>
  );
}
