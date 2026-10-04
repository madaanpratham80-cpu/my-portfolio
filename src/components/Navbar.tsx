import React, { useState, useEffect } from "react";
import { siteContent } from "../data/content";
import type { NavLink } from "../data/content";

interface NavbarProps {
  activeSection?: string;
}

export const Navbar: React.FC<NavbarProps> = ({ activeSection = "home" }) => {
  const [scrolled, setScrolled] = useState(false);
  const [logoHovered, setLogoHovered] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { navigation } = siteContent;

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 100);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  const scrollToSection = (id: string) => {
    setMobileOpen(false);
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
    <>
      {/* ─── Desktop / Tablet pill navbar ─── */}
      <header className="fixed top-0 left-0 right-0 z-50 hidden md:flex justify-center pt-6 px-4 pointer-events-none">
        <nav
          aria-label="Main Navigation"
          className={`pointer-events-auto inline-flex items-center rounded-full backdrop-blur-md border border-white/10 bg-surface/90 px-2 py-2 transition-all duration-300 ${
            scrolled ? "shadow-md shadow-black/20 bg-surface/95 border-white/15" : ""
          }`}
        >
          {/* Logo */}
          <button
            onClick={() => scrollToSection("home")}
            onMouseEnter={() => setLogoHovered(true)}
            onMouseLeave={() => setLogoHovered(false)}
            className="relative w-9 h-9 rounded-full p-[2px] flex items-center justify-center transition-transform duration-300 hover:scale-110 group cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            title={navigation.logoAlt}
            aria-label={navigation.logoAlt}
          >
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

          <div className="w-px h-5 bg-stroke mx-2" aria-hidden="true" />

          {/* Nav Links */}
          <div className="flex items-center gap-1">
            {navigation.links.map((link: NavLink) => {
              if (link.external) {
                return (
                  <a
                    key={link.label}
                    href={link.targetId}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm rounded-full px-4 py-2 font-medium text-muted hover:text-text-primary hover:bg-stroke/50 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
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
                  className={`text-sm rounded-full px-4 py-2 font-medium transition-all duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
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

          <div className="w-px h-5 bg-stroke mx-2" aria-hidden="true" />

          {/* Say hi button */}
          <button
            onClick={() => scrollToSection(navigation.sayHiTarget)}
            className="group relative inline-flex items-center justify-center rounded-full text-sm font-medium transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent cursor-pointer"
          >
            <span className="absolute -inset-[2px] rounded-full accent-gradient opacity-0 group-hover:opacity-100 transition-opacity duration-300 animate-gradient-shift -z-10" />
            <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-surface backdrop-blur-md text-text-primary transition-colors">
              <span>{navigation.sayHiLabel}</span>
              <span className="text-xs transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 font-sans" aria-hidden="true">↗</span>
            </span>
          </button>
        </nav>
      </header>

      {/* ─── Mobile top bar ─── */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 flex md:hidden items-center justify-between px-4 py-3 transition-all duration-300 ${
          scrolled || mobileOpen
            ? "bg-surface/95 backdrop-blur-md border-b border-white/10"
            : "bg-transparent"
        }`}
      >
        {/* Logo */}
        <button
          onClick={() => scrollToSection("home")}
          className="relative w-9 h-9 rounded-full p-[2px] flex items-center justify-center cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          aria-label={navigation.logoAlt}
        >
          <div className="absolute inset-0 rounded-full accent-gradient" />
          <div className="relative w-full h-full rounded-full bg-bg flex items-center justify-center">
            <span className="font-display italic text-[13px] text-text-primary font-medium tracking-tight">
              {navigation.logoInitials}
            </span>
          </div>
        </button>

        {/* Hamburger button */}
        <button
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          className="w-9 h-9 flex flex-col items-center justify-center gap-1.5 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-full"
        >
          <span
            className={`block w-5 h-0.5 bg-text-primary transition-all duration-300 origin-center ${
              mobileOpen ? "rotate-45 translate-y-2" : ""
            }`}
          />
          <span
            className={`block w-5 h-0.5 bg-text-primary transition-all duration-300 ${
              mobileOpen ? "opacity-0 scale-x-0" : ""
            }`}
          />
          <span
            className={`block w-5 h-0.5 bg-text-primary transition-all duration-300 origin-center ${
              mobileOpen ? "-rotate-45 -translate-y-2" : ""
            }`}
          />
        </button>
      </header>

      {/* ─── Mobile drawer overlay ─── */}
      <div
        aria-hidden={!mobileOpen}
        className={`fixed inset-0 z-40 md:hidden flex flex-col justify-between bg-bg/98 backdrop-blur-xl transition-all duration-400 ${
          mobileOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        {/* Drawer nav links */}
        <nav
          aria-label="Mobile Navigation"
          className="flex flex-col items-start justify-center flex-1 px-8 pt-24 pb-8 gap-2"
        >
          {navigation.links.map((link: NavLink, idx: number) => {
            const isActive = activeSection === link.targetId;
            return (
              <button
                key={link.label}
                onClick={() => scrollToSection(link.targetId)}
                style={{ transitionDelay: mobileOpen ? `${idx * 60}ms` : "0ms" }}
                className={`w-full text-left text-4xl font-display italic py-3 border-b border-stroke/40 transition-all duration-500 cursor-pointer ${
                  mobileOpen ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                } ${
                  isActive ? "text-text-primary" : "text-muted hover:text-text-primary"
                }`}
              >
                {link.label}
              </button>
            );
          })}

          {/* Say hi in drawer */}
          <button
            onClick={() => scrollToSection(navigation.sayHiTarget)}
            style={{ transitionDelay: mobileOpen ? `${navigation.links.length * 60}ms` : "0ms" }}
            className={`mt-6 inline-flex items-center gap-2 text-sm font-medium px-6 py-3 rounded-full bg-text-primary text-bg transition-all duration-500 cursor-pointer ${
              mobileOpen ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
          >
            <span>{navigation.sayHiLabel}</span>
            <span className="font-sans text-xs" aria-hidden="true">↗</span>
          </button>
        </nav>

        {/* Drawer footer */}
        <div className="px-8 pb-10 text-xs text-muted uppercase tracking-widest">
          Portfolio — Pratham Madaan
        </div>
      </div>
    </>
  );
};
