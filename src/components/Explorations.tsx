import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { siteContent } from "../data/content";
import type { ConceptItem } from "../data/content";

gsap.registerPlugin(ScrollTrigger);

export const IdeasLab: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);
  const col1Ref = useRef<HTMLDivElement | null>(null);
  const col2Ref = useRef<HTMLDivElement | null>(null);

  const [activeItem, setActiveItem] = useState<ConceptItem | null>(null);
  const shouldReduceMotion = useReducedMotion();
  const { ideasLab } = siteContent;

  useEffect(() => {
    const section = sectionRef.current;
    const content = contentRef.current;
    if (!section || !content) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    // Only run parallax & pin on larger screens
    const isMobile = window.matchMedia("(max-width: 767px)").matches;

    const ctx = gsap.context(() => {
      if (prefersReducedMotion || isMobile) {
        return;
      }

      // Pin center content with ScrollTrigger
      ScrollTrigger.create({
        trigger: section,
        start: "top top",
        end: "bottom bottom",
        pin: content,
        pinSpacing: false,
      });

      // Parallax scroll for columns
      if (col1Ref.current) {
        gsap.to(col1Ref.current, {
          y: -140,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top bottom",
            end: "bottom top",
            scrub: 1.2,
          },
        });
      }

      if (col2Ref.current) {
        gsap.to(col2Ref.current, {
          y: -280,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.8,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const col1Items = [ideasLab.concepts[0], ideasLab.concepts[2]];
  const col2Items = [ideasLab.concepts[1], ideasLab.concepts[3]];

  return (
    <section
      id="ideas-lab"
      ref={sectionRef}
      className="relative bg-bg overflow-hidden"
    >
      {/* Background Ambient Glows */}
      <div
        className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-[#4E85BF]/5 blur-[160px] pointer-events-none"
        aria-hidden="true"
      />

      {/* ─── Mobile Layout (< md): simple stacked section ─── */}
      <div className="md:hidden py-20 px-5">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-4">
            <span className="w-8 h-px bg-stroke" aria-hidden="true" />
            <span className="text-xs text-muted uppercase tracking-[0.3em] font-medium">
              {ideasLab.eyebrow}
            </span>
            <span className="w-8 h-px bg-stroke" aria-hidden="true" />
          </div>
          <h2 className="text-4xl font-display italic text-text-primary tracking-tight mb-4">
            {ideasLab.headingPrefix}{" "}
            <span className="font-light">{ideasLab.headingItalic}</span>
          </h2>
          <p className="text-sm text-muted max-w-sm mx-auto leading-relaxed mb-6">
            {ideasLab.subtext}
          </p>
          <a
            href={ideasLab.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative inline-flex rounded-full p-[1.5px] transition-all duration-300 hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <span className="absolute inset-0 rounded-full accent-gradient opacity-0 group-hover:opacity-100 transition-opacity duration-300 animate-gradient-shift" />
            <span className="relative inline-flex items-center gap-2 rounded-full px-6 py-3 bg-surface border border-stroke text-sm font-medium text-text-primary group-hover:border-transparent transition-all">
              <span>{ideasLab.githubButtonLabel}</span>
              <span className="text-xs font-mono transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true">→</span>
            </span>
          </a>
        </div>
        {/* Cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {ideasLab.concepts.map((item) => (
            <ConceptCard
              key={item.id}
              item={item}
              onClick={() => setActiveItem(item)}
              shouldReduceMotion={shouldReduceMotion ?? false}
            />
          ))}
        </div>
      </div>

      {/* ─── Desktop Layout (≥ md): parallax pinned ─── */}
      <div className="hidden md:block min-h-[260vh] py-20">
        {/* Layer 1: Pinned Center (z-10) */}
        <div
          ref={contentRef}
          className="w-full h-screen flex items-center justify-center pointer-events-none z-10 sticky top-0"
        >
          <div className="max-w-xl mx-auto px-6 text-center flex flex-col items-center pointer-events-auto backdrop-blur-[2px] py-12 rounded-3xl">
            <div className="flex items-center gap-3 mb-4">
              <span className="w-8 h-px bg-stroke" aria-hidden="true" />
              <span className="text-xs text-muted uppercase tracking-[0.3em] font-medium">
                {ideasLab.eyebrow}
              </span>
              <span className="w-8 h-px bg-stroke" aria-hidden="true" />
            </div>

            <h2 className="text-4xl md:text-6xl lg:text-7xl text-text-primary tracking-tight font-normal mb-6">
              {ideasLab.headingPrefix}{" "}
              <span className="font-display italic font-light">
                {ideasLab.headingItalic}
              </span>
            </h2>

            <p className="text-sm md:text-base text-muted max-w-md mb-8 leading-relaxed">
              {ideasLab.subtext}
            </p>

            {/* GitHub button */}
            <a
              href={ideasLab.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative rounded-full p-[1.5px] transition-all duration-300 hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <span className="absolute inset-0 rounded-full accent-gradient opacity-0 group-hover:opacity-100 transition-opacity duration-300 animate-gradient-shift" />
              <span className="relative inline-flex items-center gap-2 rounded-full px-6 py-3 bg-surface border border-stroke text-sm font-medium text-text-primary group-hover:border-transparent transition-all">
                <span>{ideasLab.githubButtonLabel}</span>
                <span
                  className="text-xs font-mono transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden="true"
                >
                  →
                </span>
              </span>
            </a>
          </div>
        </div>

        {/* Layer 2: Parallax Columns (z-20) */}
        <div className="relative z-20 max-w-[1400px] mx-auto px-12 pt-12 pb-32">
          <div className="grid grid-cols-2 gap-40 items-start">
            {/* Column 1 */}
            <div
              ref={col1Ref}
              className="flex flex-col gap-36 items-start"
            >
              {col1Items.map((item) => (
                <ConceptCard
                  key={item.id}
                  item={item}
                  onClick={() => setActiveItem(item)}
                  shouldReduceMotion={shouldReduceMotion ?? false}
                />
              ))}
            </div>

            {/* Column 2 */}
            <div
              ref={col2Ref}
              className="flex flex-col gap-36 items-end pt-48"
            >
              {col2Items.map((item) => (
                <ConceptCard
                  key={item.id}
                  item={item}
                  onClick={() => setActiveItem(item)}
                  shouldReduceMotion={shouldReduceMotion ?? false}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Concept Lightbox Modal */}
      <AnimatePresence>
        {activeItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveItem(null)}
            className="fixed inset-0 z-[999] bg-bg/85 backdrop-blur-xl flex items-center justify-center p-6 cursor-pointer"
          >
            <motion.div
              initial={
                shouldReduceMotion
                  ? { opacity: 1, scale: 1 }
                  : { scale: 0.9, opacity: 0, y: 20 }
              }
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={
                shouldReduceMotion
                  ? { opacity: 0 }
                  : { scale: 0.9, opacity: 0, y: 20 }
              }
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-lg w-full bg-surface border border-stroke rounded-3xl p-8 shadow-2xl overflow-hidden cursor-default"
            >
              {/* Accent top gradient bar */}
              <div
                className="absolute top-0 inset-x-0 h-1 accent-gradient"
                aria-hidden="true"
              />

              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-2">
                  <span className="text-[11px] uppercase tracking-wider px-2.5 py-1 rounded-full bg-stroke/60 border border-stroke text-accent font-semibold">
                    {activeItem.badge}
                  </span>
                  <span className="text-xs uppercase tracking-widest text-muted">
                    {activeItem.category}
                  </span>
                </div>
                <button
                  onClick={() => setActiveItem(null)}
                  className="w-8 h-8 rounded-full bg-stroke/40 hover:bg-stroke text-muted hover:text-text-primary flex items-center justify-center transition-colors text-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-accent cursor-pointer"
                  aria-label="Close dialog"
                >
                  ✕
                </button>
              </div>

              <h3 className="text-3xl font-display italic text-text-primary mb-3">
                {activeItem.title}
              </h3>

              <p className="text-sm font-medium text-text-primary/90 mb-4">
                {activeItem.caption}
              </p>

              <p className="text-sm text-muted leading-relaxed mb-6">
                {activeItem.details}
              </p>

              <div className="flex justify-end pt-4 border-t border-stroke/50">
                <button
                  onClick={() => setActiveItem(null)}
                  className="text-xs uppercase tracking-wider text-text-primary bg-stroke/50 hover:bg-stroke px-5 py-2.5 rounded-full transition-colors font-medium cursor-pointer"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

interface ConceptCardProps {
  item: ConceptItem;
  onClick: () => void;
  shouldReduceMotion: boolean;
}

const ConceptCard: React.FC<ConceptCardProps> = ({
  item,
  onClick,
  shouldReduceMotion,
}) => {
  return (
    <div
      role="button"
      tabIndex={0}
      onClick={onClick}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onClick();
        }
      }}
      className={`group relative aspect-square w-full md:max-w-[320px] rounded-3xl border border-stroke bg-surface overflow-hidden p-6 flex flex-col justify-between cursor-pointer transition-all duration-500 hover:scale-105 hover:rotate-0 hover:border-white/30 shadow-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
        shouldReduceMotion ? "rotate-0" : item.rotation
      }`}
      style={{ background: item.gradient }}
    >
      {/* Halftone Texture Overlay */}
      <div
        className="absolute inset-0 opacity-25 mix-blend-multiply pointer-events-none"
        style={{
          backgroundImage: "radial-gradient(circle, #000 1px, transparent 1px)",
          backgroundSize: "4px 4px",
        }}
      />

      {/* Ambient Badges: Concept & Status */}
      <div className="relative z-10 flex items-center justify-between">
        <div className="flex items-center gap-2">
          {/* Small Concept Badge */}
          <span className="text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full bg-white/10 border border-white/20 text-white font-medium backdrop-blur-sm">
            {item.badge}
          </span>
          <span className="text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full bg-stroke/40 border border-stroke text-muted font-medium backdrop-blur-sm">
            {item.statusTag}
          </span>
        </div>
        <span className="text-[11px] uppercase tracking-widest text-muted/80 font-mono">
          0{item.id}
        </span>
      </div>

      {/* Title & Caption */}
      <div className="relative z-10">
        <h4 className="font-display italic text-2xl md:text-3xl text-text-primary mb-2 group-hover:text-accent transition-colors">
          {item.title}
        </h4>
        <p className="text-xs text-muted line-clamp-3 leading-relaxed">
          {item.caption}
        </p>
      </div>

      {/* Hover Glow Edge */}
      <div className="absolute inset-0 border border-transparent group-hover:border-white/20 rounded-3xl pointer-events-none transition-colors" />
    </div>
  );
};

// Also export as Explorations for backwards compatibility
export const Explorations = IdeasLab;
