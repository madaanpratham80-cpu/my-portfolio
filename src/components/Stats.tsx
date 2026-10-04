import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { siteContent } from "../data/content";
import type { StatItem } from "../data/content";

export const Stats: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();
  const { stats } = siteContent;

  return (
    <section className="bg-bg py-16 md:py-24 border-y border-stroke relative overflow-hidden">
      {/* Subtle ambient light */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 h-24 bg-[#89AACC]/5 blur-[120px] pointer-events-none"
        aria-hidden="true"
      />

      <div className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          {stats.items.map((stat: StatItem, idx: number) => (
            <motion.div
              key={stat.label}
              initial={
                shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }
              }
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{
                duration: 0.8,
                delay: shouldReduceMotion ? 0 : idx * 0.15,
                ease: [0.25, 0.1, 0.25, 1],
              }}
              className="relative p-8 rounded-3xl bg-surface/40 border border-stroke flex flex-col justify-between group hover:border-white/20 transition-all duration-300"
            >
              <div className="text-6xl md:text-7xl lg:text-8xl font-display italic text-text-primary mb-6 tracking-tight">
                {stat.value}
              </div>

              <div>
                <h3 className="text-lg font-medium text-text-primary mb-2 group-hover:text-accent transition-colors">
                  {stat.label}
                </h3>
                <p className="text-xs md:text-sm text-muted leading-relaxed">
                  {stat.subtext}
                </p>
              </div>

              {/* Accent corner indicator */}
              <div
                className="absolute top-6 right-6 w-2 h-2 rounded-full bg-stroke group-hover:bg-[#89AACC] transition-colors"
                aria-hidden="true"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
