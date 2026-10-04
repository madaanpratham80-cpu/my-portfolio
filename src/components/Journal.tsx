import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { siteContent } from "../data/content";
import type { ThoughtEntry } from "../data/content";

export const HowIThink: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();
  const { howIThink } = siteContent;

  return (
    <section id="how-i-think" className="bg-bg py-16 md:py-24 relative overflow-hidden">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16">
        {/* Header */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, ease: [0.25, 0.1, 0.25, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-12 md:mb-16 gap-6"
        >
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="w-8 h-px bg-stroke" aria-hidden="true" />
              <span className="text-xs text-muted uppercase tracking-[0.3em] font-medium">
                {howIThink.eyebrow}
              </span>
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl text-text-primary tracking-tight font-normal">
              {howIThink.headingPrefix}{" "}
              <span className="font-display italic font-light">
                {howIThink.headingItalic}
              </span>
            </h2>
            <p className="mt-4 text-sm md:text-base text-muted max-w-lg leading-relaxed">
              {howIThink.subtext}
            </p>
          </div>

          <div className="hidden md:inline-flex">
            <a
              href={howIThink.viewAllUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative rounded-full p-[1.5px] transition-all duration-300 hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <span className="absolute inset-0 rounded-full accent-gradient opacity-0 group-hover:opacity-100 transition-opacity duration-300 animate-gradient-shift" />
              <span className="relative inline-flex items-center gap-2 rounded-full px-5 py-2.5 bg-surface border border-stroke text-sm text-text-primary group-hover:border-transparent transition-all">
                <span>{howIThink.viewAllLabel}</span>
                <span
                  className="text-xs font-mono transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden="true"
                >
                  →
                </span>
              </span>
            </a>
          </div>
        </motion.div>

        {/* 4 horizontal pills */}
        <div className="flex flex-col gap-4">
          {howIThink.entries.map((entry: ThoughtEntry, index: number) => (
            <motion.article
              key={entry.id}
              initial={
                shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }
              }
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{
                duration: 0.7,
                delay: shouldReduceMotion ? 0 : index * 0.1,
                ease: [0.25, 0.1, 0.25, 1],
              }}
              className="group relative flex flex-col sm:flex-row sm:items-center justify-between gap-4 sm:gap-6 p-4 md:p-5 bg-surface/30 hover:bg-surface border border-stroke rounded-[40px] sm:rounded-full transition-all duration-300 hover:border-white/20"
            >
              <div className="flex items-center gap-4 sm:gap-5 min-w-0">
                {/* Gradient Thumbnail Placeholder */}
                <div
                  className="w-12 h-12 md:w-14 md:h-14 rounded-full flex-shrink-0 flex items-center justify-center border border-white/10 group-hover:scale-105 transition-transform duration-300 overflow-hidden"
                  style={{ background: entry.gradient }}
                >
                  <span className="font-display italic text-lg text-white/80">
                    0{entry.id}
                  </span>
                </div>

                {/* Entry Title & Category */}
                <div className="min-w-0">
                  <span className="text-[10px] md:text-xs text-muted uppercase tracking-wider block mb-1">
                    {entry.category}
                  </span>
                  <h3 className="text-sm md:text-base lg:text-lg font-medium text-text-primary group-hover:text-accent transition-colors">
                    {entry.title}
                  </h3>
                  <p className="text-xs text-muted mt-0.5 line-clamp-2 leading-relaxed">
                    {entry.summary}
                  </p>
                </div>
              </div>

              {/* Accent Arrow Indicator */}
              <div className="flex items-center gap-4 self-end sm:self-auto pl-16 sm:pl-0 flex-shrink-0 text-xs text-muted">
                <span className="w-8 h-8 rounded-full bg-surface border border-stroke flex items-center justify-center group-hover:border-white/30 group-hover:text-text-primary transition-all">
                  <span
                    className="text-xs transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 font-sans"
                    aria-hidden="true"
                  >
                    ↗
                  </span>
                </span>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Mobile View all */}
        <div className="mt-8 text-center md:hidden">
          <a
            href={howIThink.viewAllUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm text-muted hover:text-text-primary focus:outline-none focus-visible:underline"
          >
            <span>{howIThink.viewAllLabel}</span>
            <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </section>
  );
};

// Also export as Journal for backwards compatibility
export const Journal = HowIThink;
