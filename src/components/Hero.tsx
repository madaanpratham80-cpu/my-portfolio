import React, { useEffect, useRef, useState, useCallback } from "react";
import Hls from "hls.js";
import gsap from "gsap";
import { siteContent } from "../data/content";

const HLS_URL = "https://stream.mux.com/Aa02T7oM1wH5Mk5EEVDYhbZ1ChcdhRsS2m1NYyx4Ua1g.m3u8";
const REMIX_CHARS = "!<>-_\\/[]{}—=+*^?#________";

export const Hero: React.FC = () => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const heroRef = useRef<HTMLDivElement | null>(null);
  const nameRef = useRef<HTMLHeadingElement | null>(null);

  const [roleIndex, setRoleIndex] = useState(0);
  const [displayName, setDisplayName] = useState(siteContent.hero.name);
  const isRemixingRef = useRef(false);

  // Cycle role every 2s
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) return;

    const roleInterval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % siteContent.hero.roles.length);
    }, 2000);

    return () => clearInterval(roleInterval);
  }, []);

  // Initialize HLS video
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    let hls: Hls | null = null;

    if (Hls.isSupported()) {
      hls = new Hls({
        enableWorker: true,
        lowLatencyMode: true,
      });
      hls.loadSource(HLS_URL);
      hls.attachMedia(video);
      hls.on(Hls.Events.MANIFEST_PARSED, () => {
        video.play().catch(() => {});
      });
    } else if (video.canPlayType("application/vnd.apple.mpegurl")) {
      video.src = HLS_URL;
      video.addEventListener("loadedmetadata", () => {
        video.play().catch(() => {});
      });
    }

    return () => {
      if (hls) {
        hls.destroy();
      }
    };
  }, []);

  // GSAP Entrance
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const ctx = gsap.context(() => {
      if (prefersReducedMotion) {
        gsap.set([".name-reveal", ".blur-in"], { opacity: 1, y: 0, filter: "none" });
        return;
      }

      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.fromTo(
        ".name-reveal",
        { opacity: 0, y: 50 },
        { opacity: 1, y: 0, duration: 1.2, delay: 0.1 }
      );

      tl.fromTo(
        ".blur-in",
        { opacity: 0, y: 20, filter: "blur(10px)" },
        { opacity: 1, y: 0, filter: "blur(0px)", duration: 1, stagger: 0.1 },
        0.3
      );
    }, heroRef);

    return () => ctx.revert();
  }, []);

  // Remix hover on the hero name: 400ms glitch-shift then settle
  const handleRemixHover = useCallback(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (isRemixingRef.current || prefersReducedMotion) return;
    isRemixingRef.current = true;

    const original = siteContent.hero.name;
    const duration = 400;
    const startTime = performance.now();

    if (nameRef.current) {
      gsap.fromTo(
        nameRef.current,
        { skewX: -6, x: -3 },
        { skewX: 0, x: 0, duration: 0.4, ease: "elastic.out(1, 0.4)" }
      );
    }

    const interval = setInterval(() => {
      const elapsed = performance.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);

      if (progress >= 1) {
        clearInterval(interval);
        setDisplayName(original);
        isRemixingRef.current = false;
        return;
      }

      const scrambled = original
        .split("")
        .map((char, index) => {
          if (char === " ") return " ";
          // Progressively resolve characters from left to right
          if (index / original.length < progress) {
            return original[index];
          }
          return REMIX_CHARS[Math.floor(Math.random() * REMIX_CHARS.length)];
        })
        .join("");

      setDisplayName(scrambled);
    }, 40);
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative w-full min-h-screen flex items-center justify-center overflow-hidden bg-bg"
    >
      {/* Background Video */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none select-none">
        <video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          className="absolute top-1/2 left-1/2 min-w-full min-h-full w-auto h-auto object-cover -translate-x-1/2 -translate-y-1/2 opacity-70"
        />
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black/20" />
        {/* Bottom fade */}
        <div className="absolute bottom-0 inset-x-0 h-48 bg-gradient-to-t from-bg via-bg/80 to-transparent" />
      </div>

      {/* Hero Content (centered, z-10) */}
      <div className="relative z-10 max-w-4xl mx-auto px-5 sm:px-6 text-center flex flex-col items-center pt-28 sm:pt-32 md:pt-28 pb-24">
        {/* Eyebrow */}
        {siteContent.hero.eyebrow && (
          <p className="blur-in text-xs text-muted uppercase tracking-[0.3em] mb-8 font-medium">
            {siteContent.hero.eyebrow}
          </p>
        )}

        {/* Name with Remix Hover */}
        <h1
          ref={nameRef}
          onMouseEnter={handleRemixHover}
          className="name-reveal text-5xl sm:text-6xl md:text-8xl lg:text-9xl font-display italic leading-[0.9] tracking-tight text-text-primary mb-6 cursor-default select-none transition-colors"
          title="Hover to remix"
        >
          {displayName}
        </h1>

        {/* Role line */}
        <div className="blur-in text-base sm:text-lg md:text-2xl text-text-primary/90 mb-6 font-normal tracking-wide">
          {siteContent.hero.rolePrefix}{" "}
          <span
            key={roleIndex}
            className="font-display italic text-text-primary text-lg sm:text-xl md:text-3xl animate-role-fade-in inline-block font-medium px-1"
          >
            {siteContent.hero.roles[roleIndex]}
          </span>{" "}
          {siteContent.hero.roleSuffix}
        </div>

        {/* Description */}
        <p className="blur-in text-sm md:text-base text-muted max-w-xl mb-12 leading-relaxed">
          {siteContent.hero.description}
        </p>

        {/* CTA Buttons */}
        <div className="blur-in inline-flex flex-col xs:flex-row flex-wrap items-center justify-center gap-3 sm:gap-4 w-full sm:w-auto">
          {/* Primary CTA */}
          <button
            onClick={() => scrollTo(siteContent.hero.ctaPrimary.targetId)}
            className="group relative rounded-full p-[2px] transition-all duration-300 hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent cursor-pointer"
          >
            <span className="absolute inset-0 rounded-full accent-gradient opacity-0 group-hover:opacity-100 transition-opacity duration-300 animate-gradient-shift" />
            <span className="relative block rounded-full text-sm font-medium px-7 py-3.5 bg-text-primary text-bg group-hover:bg-bg group-hover:text-text-primary transition-colors duration-300">
              {siteContent.hero.ctaPrimary.label}
            </span>
          </button>

          {/* Secondary CTA */}
          <button
            onClick={() => scrollTo(siteContent.hero.ctaSecondary.targetId)}
            className="group relative rounded-full p-[2px] transition-all duration-300 hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent cursor-pointer"
          >
            <span className="absolute inset-0 rounded-full accent-gradient opacity-0 group-hover:opacity-100 transition-opacity duration-300 animate-gradient-shift" />
            <span className="relative block rounded-full text-sm font-medium px-7 py-3.5 border-2 border-stroke bg-bg text-text-primary group-hover:border-transparent transition-all duration-300">
              {siteContent.hero.ctaSecondary.label}
            </span>
          </button>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 pointer-events-none z-10">
        <span className="text-xs text-muted uppercase tracking-[0.2em] font-medium">
          {siteContent.hero.scrollLabel}
        </span>
        <div className="relative w-px h-10 bg-stroke overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1/2 accent-gradient animate-scroll-down" />
        </div>
      </div>
    </section>
  );
};
