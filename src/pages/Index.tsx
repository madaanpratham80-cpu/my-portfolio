import React, { useState, useEffect } from "react";
import { LoadingScreen } from "../components/LoadingScreen";
import { Navbar } from "../components/Navbar";
import { Hero } from "../components/Hero";
import { SelectedWorks } from "../components/SelectedWorks";
import { HowIThink } from "../components/Journal";
import { IdeasLab } from "../components/Explorations";
import { Stats } from "../components/Stats";
import { ContactFooter } from "../components/ContactFooter";
import { JugaadCursor } from "../components/JugaadCursor";

export const Index: React.FC = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [activeSection, setActiveSection] = useState("home");

  // Track active section for navbar
  useEffect(() => {
    const handleScroll = () => {
      const sections = ["home", "work", "how-i-think", "ideas-lab", "contact"];
      const scrollPosition = window.scrollY + 250;

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="relative min-h-screen bg-bg text-text-primary selection:bg-accent/20 selection:text-text-primary">
      {/* Jugaad cursor accent glow on desktop */}
      <JugaadCursor />

      {/* Section 1: Loading Screen */}
      {isLoading && <LoadingScreen onComplete={() => setIsLoading(false)} />}

      {/* Navbar */}
      <Navbar activeSection={activeSection} />

      {/* Main Content */}
      <main id="main-content">
        {/* Section 2: Hero */}
        <Hero />

        {/* Section 3: Selected Works */}
        <SelectedWorks />

        {/* Section 4: How I Think */}
        <HowIThink />

        {/* Section 5: Ideas Lab */}
        <IdeasLab />

        {/* Section 6: Stats */}
        <Stats />
      </main>

      {/* Section 7: Contact / Footer */}
      <ContactFooter />
    </div>
  );
};

export default Index;
