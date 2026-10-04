import React, { useEffect, useRef } from "react";
import Hls from "hls.js";
import gsap from "gsap";
import { siteContent } from "../data/content";
import type { SocialLink } from "../data/content";

const HLS_URL = "https://stream.mux.com/Aa02T7oM1wH5Mk5EEVDYhbZ1ChcdhRsS2m1NYyx4Ua1g.m3u8";

export const ContactFooter: React.FC = () => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const marqueeRef = useRef<HTMLDivElement | null>(null);
  const { contact } = siteContent;

  // Initialize HLS video flipped vertically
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

  // GSAP Marquee: xPercent: -50, duration 40, ease "none", repeat -1
  useEffect(() => {
    const marquee = marqueeRef.current;
    if (!marquee) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      return;
    }

    const anim = gsap.to(marquee, {
      xPercent: -50,
      duration: 40,
      ease: "none",
      repeat: -1,
    });

    return () => {
      anim.kill();
    };
  }, []);

  const marqueeText = Array(10).fill(contact.marqueeText).join("");

  return (
    <footer
      id="contact"
      className="relative bg-bg pt-16 md:pt-20 pb-8 md:pb-12 overflow-hidden"
    >
      {/* Background Video: Flipped vertically scale-y-[-1] with heavier overlay bg-black/60 */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none select-none">
        <video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          className="absolute top-1/2 left-1/2 min-w-full min-h-full w-auto h-auto object-cover -translate-x-1/2 -translate-y-1/2 scale-y-[-1] opacity-40"
        />
        <div className="absolute inset-0 bg-black/60" />
        <div className="absolute top-0 inset-x-0 h-32 bg-gradient-to-b from-bg to-transparent" />
      </div>

      <div className="relative z-10 max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16 flex flex-col items-center">
        {/* GSAP Marquee Container */}
        <div className="w-full overflow-hidden mb-16 md:mb-24 py-4 select-none opacity-40 hover:opacity-70 transition-opacity">
          <div
            ref={marqueeRef}
            className="whitespace-nowrap flex font-display italic text-4xl sm:text-5xl md:text-7xl lg:text-8xl tracking-widest text-text-primary/70"
          >
            <span>{marqueeText}</span>
            <span>{marqueeText}</span>
          </div>
        </div>

        {/* Contact CTA Section */}
        <div className="text-center max-w-2xl mx-auto mb-20 md:mb-28">
          <p className="text-xs text-muted uppercase tracking-[0.3em] mb-4 font-medium">
            {contact.eyebrow}
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-6xl font-display italic text-text-primary mb-6">
            {contact.heading}
          </h2>
          <p className="text-sm md:text-base text-muted mb-10 max-w-lg mx-auto leading-relaxed">
            {contact.subtext}
          </p>

          {/* CTA Email button with gradient hover border ring */}
          <div className="inline-block">
            <a
              href={contact.emailUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative inline-flex items-center justify-center rounded-full p-[2px] transition-all duration-300 hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <span className="absolute inset-0 rounded-full accent-gradient opacity-0 group-hover:opacity-100 transition-opacity duration-300 animate-gradient-shift" />
              <span className="relative inline-flex items-center gap-3 rounded-full px-8 py-4 bg-surface border border-stroke text-sm md:text-base font-medium text-text-primary group-hover:border-transparent transition-all">
                <span>{contact.emailCtaLabel}</span>
                <span
                  className="text-sm font-sans transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                >
                  ↗
                </span>
              </span>
            </a>
          </div>
        </div>

        {/* Footer Bar */}
        <div className="w-full pt-8 border-t border-stroke/60 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted text-center sm:text-left">
          {/* Status: Open to internships with green pulsing dot */}
          <div className="flex items-center gap-2.5">
            <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
            </span>
            <span className="text-text-primary/90 font-medium">
              {contact.status}
            </span>
          </div>

          {/* Copyright */}
          <div className="font-mono text-muted/80">
            © {new Date().getFullYear()} {contact.copyright}
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-6">
            {contact.socials.map((social: SocialLink, idx: number) => (
              <React.Fragment key={social.name}>
                {idx > 0 && (
                  <span className="text-stroke" aria-hidden="true">
                    •
                  </span>
                )}
                <a
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-text-primary transition-colors flex items-center gap-1.5 focus:outline-none focus-visible:underline"
                >
                  <span>{social.name}</span>
                  <span className="text-[10px]" aria-hidden="true">
                    ↗
                  </span>
                </a>
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};
