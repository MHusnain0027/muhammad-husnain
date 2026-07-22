"use client";

import { useCallback, useState } from "react";
import SmoothScroll from "@/components/layout/SmoothScroll";
import Preloader from "@/components/layout/Preloader";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import CustomCursor from "@/components/layout/CustomCursor";
import ClickRipple from "@/components/layout/ClickRipple";
import Particles from "@/components/layout/Particles";
import WhatsAppButton from "@/components/layout/WhatsAppButton";
import Hero from "@/components/sections/Hero";
import RoleMarquee from "@/components/sections/RoleMarquee";
import About from "@/components/sections/About";
import Services from "@/components/sections/Services";
import Experience from "@/components/sections/Experience";
import Projects from "@/components/sections/Projects";
import TechStack from "@/components/sections/TechStack";
import Testimonials from "@/components/sections/Testimonials";
import Contact from "@/components/sections/Contact";

export default function HomePage() {
  const [ready, setReady] = useState(false);
  const [showPreloader, setShowPreloader] = useState(true);

  const handlePreloaderComplete = useCallback(() => {
    setShowPreloader(false);
    setReady(true);
  }, []);

  return (
    <SmoothScroll>
      {showPreloader ? <Preloader onComplete={handlePreloaderComplete} /> : null}
      <CustomCursor />
      <ClickRipple />
      <Particles />
      <div className="site-noise" aria-hidden />

      <Header ready={ready} />
      <main className="relative z-[3]">
        <Hero ready={ready} />
        <RoleMarquee />
        <About />
        <Services />
        <Experience />
        <Projects />
        <TechStack />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
    </SmoothScroll>
  );
}
