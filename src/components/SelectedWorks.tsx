import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { siteContent } from "../data/content";
import type { ProjectItem } from "../data/content";

export const SelectedWorks: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();
  const { selectedWorks } = siteContent;

  return (
    <section id="work" className="bg-bg py-16 md:py-24 relative overflow-hidden">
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
                {selectedWorks.eyebrow}
              </span>
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl text-text-primary tracking-tight font-normal">
              {selectedWorks.headingPrefix}{" "}
              <span className="font-display italic font-light">
                {selectedWorks.headingItalic}
              </span>
            </h2>
            <p className="mt-4 text-sm md:text-base text-muted max-w-lg leading-relaxed">
              {selectedWorks.subtext}
            </p>
          </div>

          {/* Desktop "View all work" button */}
          <div className="hidden md:inline-flex">
            <a
              href={selectedWorks.viewAllUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative rounded-full p-[1.5px] transition-all duration-300 hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <span className="absolute inset-0 rounded-full accent-gradient opacity-0 group-hover:opacity-100 transition-opacity duration-300 animate-gradient-shift" />
              <span className="relative inline-flex items-center gap-2 rounded-full px-5 py-2.5 bg-surface border border-stroke text-sm text-text-primary group-hover:border-transparent transition-all">
                <span>{selectedWorks.viewAllLabel}</span>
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

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-6">
          {selectedWorks.projects.map((project: ProjectItem, idx: number) => (
            <motion.a
              key={project.id}
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              initial={
                shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }
              }
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{
                duration: 0.8,
                delay: shouldReduceMotion ? 0 : idx * 0.1,
                ease: [0.25, 0.1, 0.25, 1],
              }}
              className={`group relative bg-surface border border-stroke rounded-3xl overflow-hidden min-h-[260px] sm:min-h-[360px] md:min-h-[420px] flex flex-col justify-end p-6 md:p-8 ${project.cols} cursor-pointer hover:border-white/20 transition-all duration-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent`}
            >
              {/* Background Abstract Gradient & Noise Pattern */}
              <div
                className="absolute inset-0 w-full h-full group-hover:scale-105 transition-transform duration-700 ease-out"
                style={{
                  background: project.gradientStyle,
                  backgroundColor: "#0d0d0d",
                }}
              >
                {/* Visual Graphic Representation */}
                <div className="absolute inset-0 flex flex-col items-center justify-center p-8 select-none pointer-events-none opacity-40 group-hover:opacity-60 transition-opacity duration-500">
                  <div className="w-24 h-24 rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-sm flex items-center justify-center mb-4 transform -rotate-6 group-hover:rotate-0 transition-transform duration-500">
                    <span className="font-display italic text-4xl text-text-primary/70">
                      {project.title.charAt(0)}
                    </span>
                  </div>
                  <div className="font-display italic text-2xl md:text-3xl text-text-primary/40 text-center tracking-wide">
                    {project.title}
                  </div>
                </div>

                {/* Ambient Grid Lines */}
                <div
                  className="absolute inset-0 opacity-10 pointer-events-none"
                  style={{
                    backgroundImage: `linear-gradient(to right, rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.1) 1px, transparent 1px)`,
                    backgroundSize: "40px 40px",
                  }}
                />
              </div>

              {/* Halftone Overlay */}
              <div
                className="absolute inset-0 opacity-20 mix-blend-multiply pointer-events-none"
                style={{
                  backgroundImage: "radial-gradient(circle, #000 1px, transparent 1px)",
                  backgroundSize: "4px 4px",
                }}
              />

              {/* Vignette Shadow for text legibility */}
              <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/60 to-transparent pointer-events-none" />

              {/* Card Content (Visible by default) */}
              <div className="relative z-10">
                {/* "Idea → Built" Tag + Tech Badges */}
                <div className="flex flex-wrap items-center gap-2 mb-3">
                  {/* Idea → Shipped Badge */}
                  <span className="text-[11px] uppercase tracking-wider px-2.5 py-1 rounded-full bg-stroke/60 border border-stroke text-accent font-semibold backdrop-blur-sm flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#89AACC] animate-pulse" />
                    {project.tag}
                  </span>

                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="text-[11px] uppercase tracking-wider px-2.5 py-1 rounded-full bg-surface/80 border border-stroke text-muted font-medium backdrop-blur-sm"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <h3 className="text-2xl md:text-3xl font-normal text-text-primary mb-2 flex items-center gap-2">
                  <span>{project.title}</span>
                  <span
                    className="text-sm font-mono text-muted group-hover:text-text-primary transition-colors"
                    aria-hidden="true"
                  >
                    ↗
                  </span>
                </h3>

                <p className="text-xs md:text-sm text-muted line-clamp-2 max-w-xl leading-relaxed">
                  {project.description}
                </p>
              </div>

              {/* Hover Overlay */}
              <div className="absolute inset-0 bg-bg/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300 backdrop-blur-lg flex items-center justify-center p-6 z-20 pointer-events-none">
                <div className="relative p-[1.5px] rounded-full overflow-hidden shadow-2xl animate-gradient-shift">
                  <span className="absolute inset-0 accent-gradient" />
                  <div className="relative px-6 py-3 rounded-full bg-white text-black flex items-center gap-2 font-medium text-sm md:text-base">
                    <span>{selectedWorks.hoverLabelPrefix}</span>
                    <span className="font-display italic text-lg">{project.title}</span>
                    <span className="font-sans text-xs" aria-hidden="true">
                      ↗
                    </span>
                  </div>
                </div>
              </div>
            </motion.a>
          ))}
        </div>

        {/* Mobile View all work link */}
        <div className="mt-8 text-center md:hidden">
          <a
            href={selectedWorks.viewAllUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm text-muted hover:text-text-primary focus:outline-none focus-visible:underline"
          >
            <span>{selectedWorks.viewAllLabel}</span>
            <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </section>
  );
};
