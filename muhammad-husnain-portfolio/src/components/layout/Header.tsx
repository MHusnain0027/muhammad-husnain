"use client";

import React, { useEffect, useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import BurgerMenuBtn from "@/components/ui/BurgerMenuBtn";
import Magnetic from "@/components/ui/Magnetic";
import Link from "@/components/ui/Link";
import Circles from "@/components/design/Circles";
import { Bio, navbarLinks, navLinks, personal } from "@/data/content";
import {
  animateReferenceMenuEnter,
  animateReferenceMenuLeave,
  navbarScale,
} from "@/lib/animations";

export default function Header({ ready = true }: { ready?: boolean }) {
  const [isNavbarOpen, setIsNavbarOpen] = useState(false);
  const container = useRef<HTMLDivElement>(null);
  const navbarRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLElement>(null);

  const { contextSafe } = useGSAP({ scope: container });

  const toggleMenu = contextSafe(() => {
    setIsNavbarOpen((prev) => {
      const nextState = !prev;

      if (nextState) {
        animateReferenceMenuEnter(
          "#navbar",
          ".nav-link-item",
          ".rounded__div__up",
        );
        navbarRef.current?.focus();
        document.documentElement.classList.add("no-scroll");
      } else {
        animateReferenceMenuLeave(
          "#navbar",
          ".nav-link-item",
          ".rounded__div__up",
        );
        navbarRef.current?.blur();
        document.documentElement.classList.remove("no-scroll");
      }

      return nextState;
    });
  });

  useGSAP(
    () => {
      gsap.set("#navbar", { y: "-100%", display: "none" });

      setTimeout(() => {
        if (document.getElementById("hero")) {
          navbarScale("#burger", "#hero");
        }
      }, 100);
    },
    { scope: container },
  );

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isNavbarOpen) {
        toggleMenu();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isNavbarOpen, toggleMenu]);

  useEffect(() => {
    if (!ready || !headerRef.current) return;
    gsap.fromTo(
      headerRef.current,
      { y: -40, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, ease: "power3.out", delay: 0.15 },
    );
  }, [ready]);

  return (
    <div ref={container}>
      <BurgerMenuBtn
        id="burger"
        className="scale-100 drop-shadow-lg !z-[7000]"
        isOpen={isNavbarOpen}
        onClick={toggleMenu}
      />

      <div
        id="navbar"
        ref={navbarRef}
        tabIndex={-1}
        className="fixed left-0 top-0 z-[6000] flex h-full w-full flex-col items-center justify-center outline-none"
        aria-hidden={!isNavbarOpen}
      >
        <nav className="z-10 w-full px-8">
          <ul className="flex flex-col items-center justify-center space-y-4 md:space-y-6">
            {navbarLinks.map((l) => (
              <li key={l.label} className="nav-link-item overflow-hidden">
                <Magnetic
                  divId={`magneto-${l.label}`}
                  textId={`text-${l.label}`}
                  strength={20}
                  textStrength={10}
                >
                  <div
                    id={`magneto-${l.label}`}
                    onClick={toggleMenu}
                    className="group cursor-pointer p-4"
                  >
                    <Link
                      tag="div"
                      label={l.label}
                      url={l.url}
                      className="text-[clamp(1.5rem,6vw,3.5rem)] font-bold uppercase text-white transition-colors hover:text-accent"
                    />
                  </div>
                </Magnetic>
              </li>
            ))}
          </ul>
        </nav>

        <div className="absolute left-0 top-0 -z-10 flex h-full w-full flex-col">
          <div className="h-full w-full grow bg-[#0b0614]" />
          <div className="rounded__div__up !relative z-20">
            <div className="round__bg__up bg-[#0b0614]" />
          </div>
        </div>

        <Circles className="opacity-70" />
      </div>

      <header
        ref={headerRef}
        className="padding-x absolute inset-x-0 top-0 z-20 h-fit pt-6 will-change-transform"
      >
        <nav className="flex items-start justify-between gap-4">
          <Magnetic
            strength={20}
            textStrength={10}
            divId="name-container"
            textId="name"
          >
            <a
              href="#hero"
              id="name-container"
              className="group relative z-30 -m-6 h-fit cursor-pointer p-6 md:-m-10 md:p-10"
              data-cursor="hover"
            >
              <h2
                id="name"
                data-magnetic-text
                className="font-fancy flex items-start text-xl font-extrabold uppercase text-white md:text-3xl"
              >
                {Bio.name}
              </h2>
            </a>
          </Magnetic>

          <div className="hidden justify-start md:flex">
            <p className="heading-6 font-fancy select-none text-xs font-bold uppercase leading-relaxed tracking-[0.18em] text-white/80 lg:text-sm">
              Available for <br />
              Work & Freelance
            </p>
          </div>

          <div className="relative z-30 hidden pr-20 md:flex md:pr-24 lg:pr-32">
            <ul className="flex w-full flex-1 gap-1 overflow-y-hidden text-lg font-medium text-white md:gap-2 md:text-xl lg:gap-4 lg:text-2xl xl:text-3xl">
              {navLinks.map((l, index) => (
                <Link
                  key={l.label}
                  tag="li"
                  label={l.label + (index !== navLinks.length - 1 ? "," : "")}
                  url={l.url}
                  className="text-white/90"
                />
              ))}
            </ul>
          </div>

          <p className="sr-only">{personal.availableText}</p>
        </nav>
      </header>
    </div>
  );
}
