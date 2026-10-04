import React, { useState, useEffect } from "react";
import { siteContent } from "../data/content";
import type { NavLink } from "../data/content";

interface NavbarProps {
  activeSection?: string;
}

export const Navbar: React.FC<NavbarProps> = ({ activeSection = "home" }) => {
  const [scrolled, setScrolled] = useState(false);
  const [logoHovered, setLogoHovered] = useState(false);
  const { navigation } = siteContent;

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 100);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    if (id === "home") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex justify-center pt-4 md:pt-6 px-4 pointer-events-none">
      <nav
        aria-label="Main Navigation"
        className={`pointer-events-auto inline-flex items-center rounded-full backdrop-blur-md border border-white/10 bg-surface/90 px-2 py-1.5 sm:py-2 transition-all duration-300 ${
          scrolled ? "shadow-md shadow-black/20 bg-surface/95 border-white/15" : ""
        }`}
      >
        {/* 1. Logo */}
        <button
          onClick={() => scrollToSection("home")}
          onMouseEnter={() => setLogoHovered(true)}
          onMouseLeave={() => setLogoHovered(false)}
          className="relative w-9 h-9 rounded-full p-[2px] flex items-center justify-center transition-transform duration-300 hover:scale-110 group cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          title={navigation.logoAlt}
          aria-label={navigation.logoAlt}
        >
          {/* Gradient ring that reverses direction on hover */}
          <div
            className={`absolute inset-0 rounded-full transition-all duration-500 ${
              logoHovered ? "accent-gradient-reverse" : "accent-gradient"
            }`}
          />
          <div className="relative w-full h-full rounded-full bg-bg flex items-center justify-center">
            <span className="font-display italic text-[13px] text-text-primary font-medium tracking-tight">
              {navigation.logoInitials}
            </span>
          </div>
        </button>

        {/* 2. Divider */}
        <div className="w-px h-5 bg-stroke mx-1 hidden sm:block" aria-hidden="true" />

        {/* 3. Nav Links */}
        <div className="flex items-center gap-1 sm:gap-1.5">
          {navigation.links.map((link: NavLink) => {
            if (link.external) {
              return (
                <a
                  key={link.label}
                  href={link.targetId}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs sm:text-sm rounded-full px-3 sm:px-4 py-1.5 sm:py-2 font-medium text-muted hover:text-text-primary hover:bg-stroke/50 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  {link.label}
                </a>
              );
            }

            const isActive = activeSection === link.targetId;
            return (
              <button
                key={link.label}
                onClick={() => scrollToSection(link.targetId)}
                className={`text-xs sm:text-sm rounded-full px-3 sm:px-4 py-1.5 sm:py-2 font-medium transition-all duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                  isActive
                    ? "text-text-primary bg-stroke/50"
                    : "text-muted hover:text-text-primary hover:bg-stroke/50"
                }`}
              >
                {link.label}
              </button>
            );
          })}
        </div>

        {/* 4. Divider */}
        <div className="w-px h-5 bg-stroke mx-1 hidden sm:block" aria-hidden="true" />

        {/* 5. "Say hi" button — scrolls to contact section */}
        <button
          onClick={() => scrollToSection(navigation.sayHiTarget)}
          className="group relative inline-flex items-center justify-center rounded-full text-xs sm:text-sm font-medium transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent cursor-pointer"
        >
          {/* Animated gradient border behind on hover */}
          <span className="absolute -inset-[2px] rounded-full accent-gradient opacity-0 group-hover:opacity-100 transition-opacity duration-300 animate-gradient-shift -z-10" />
          <span className="inline-flex items-center gap-1.5 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-surface backdrop-blur-md text-text-primary hover:text-text-primary transition-colors">
            <span>{navigation.sayHiLabel}</span>
            <span
              className="text-xs transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 font-sans"
              aria-hidden="true"
            >
              ↗
            </span>
          </span>
        </button>
      </nav>
    </header>
  );
};
