import { useRef, useState, useEffect } from "react";
import { motion } from "framer-motion";
import { stats } from "@/data/portfolio";

function AnimatedCounter({
  target,
  prefix = "",
  suffix = "",
  inView,
}: {
  target: number;
  prefix?: string;
  suffix?: string;
  inView: boolean;
}) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 2000;
    const increment = target / (duration / 16);
    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [inView, target]);

  const formatNumber = (n: number) => {
    if (n >= 100000) return (n / 1000).toFixed(0) + "K";
    return n.toLocaleString();
  };

  return (
    <span className="font-mono text-[36px] font-bold tracking-[-0.02em] text-white">
      {prefix}
      {formatNumber(count)}
      {suffix}
    </span>
  );
}

export default function StatsBar() {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setInView(true);
      },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className="w-full border-t border-b border-[#262626]"
      style={{ background: "#141414" }}
    >
      <div className="max-w-[1200px] mx-auto px-6 py-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="text-center"
            >
              <AnimatedCounter
                target={stat.number}
                prefix={stat.prefix || ""}
                suffix={stat.suffix || ""}
                inView={inView}
              />
              <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.05em] text-[#737373]">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
