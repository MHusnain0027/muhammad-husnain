"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { ArrowDown, Download, Sparkles } from "lucide-react";
import { getGsap } from "@/lib/gsap";
import { personal, socialLinks, whatsappUrl } from "@/data/content";
import Button from "@/components/ui/Button";
import Magnetic from "@/components/ui/Magnetic";

export default function Hero({ ready }: { ready: boolean }) {
  const sectionRef = useRef<HTMLElement>(null);
  const videoWrapRef = useRef<HTMLDivElement>(null);
  const glassRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const subRef = useRef<HTMLDivElement>(null);
  const badgeRef = useRef<HTMLDivElement>(null);
  const socialsRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const portraitRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ready) return;
    const { gsap } = getGsap();
    const section = sectionRef.current;
    if (!section) return;

    const words = headingRef.current?.querySelectorAll("[data-word]");
    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

    tl.fromTo(
      videoWrapRef.current,
      { opacity: 0, scale: 1.08 },
      { opacity: 1, scale: 1, duration: 1.8, ease: "power2.out" },
      0,
    )
      .fromTo(
        glassRef.current,
        { opacity: 0, y: 48 },
        { opacity: 1, y: 0, duration: 1.15 },
        0.25,
      )
      .fromTo(
        socialsRef.current?.children || [],
        { opacity: 0, y: 18 },
        { opacity: 1, y: 0, duration: 0.7, stagger: 0.08 },
        0.45,
      )
      .fromTo(
        badgeRef.current,
        { opacity: 0, rotate: -80, scale: 0.7 },
        { opacity: 1, rotate: 0, scale: 1, duration: 1.1, ease: "power4.out" },
        0.55,
      )
      .fromTo(
        words || [],
        { yPercent: 120, opacity: 0, filter: "blur(14px)" },
        {
          yPercent: 0,
          opacity: 1,
          filter: "blur(0px)",
          duration: 1.15,
          stagger: 0.09,
          ease: "power4.out",
        },
        0.5,
      )
      .fromTo(
        subRef.current?.children || [],
        { opacity: 0, y: 28 },
        { opacity: 1, y: 0, duration: 0.85, stagger: 0.1 },
        0.95,
      )
      .fromTo(
        portraitRef.current,
        { opacity: 0, y: 40, scale: 1.04 },
        { opacity: 1, y: 0, scale: 1, duration: 1.2 },
        0.7,
      )
      .fromTo(
        scrollRef.current,
        { opacity: 0, y: -10 },
        { opacity: 1, y: 0, duration: 0.7 },
        1.25,
      );

    if (badgeRef.current) {
      gsap.to(badgeRef.current.querySelector("[data-spin]"), {
        rotate: 360,
        duration: 18,
        ease: "none",
        repeat: -1,
      });
    }

    if (window.matchMedia("(hover: none)").matches) return;

    const moveX = gsap.quickTo(portraitRef.current, "x", {
      duration: 1,
      ease: "power3.out",
    });
    const moveY = gsap.quickTo(portraitRef.current, "y", {
      duration: 1,
      ease: "power3.out",
    });
    const glassX = gsap.quickTo(glassRef.current, "x", {
      duration: 1.2,
      ease: "power3.out",
    });
    const glassY = gsap.quickTo(glassRef.current, "y", {
      duration: 1.2,
      ease: "power3.out",
    });

    const onMove = (e: MouseEvent) => {
      const rect = section.getBoundingClientRect();
      const x = (e.clientX - rect.left - rect.width / 2) / rect.width;
      const y = (e.clientY - rect.top - rect.height / 2) / rect.height;
      moveX(x * 18);
      moveY(y * 14);
      glassX(x * 8);
      glassY(y * 6);
    };

    section.addEventListener("mousemove", onMove);
    return () => section.removeEventListener("mousemove", onMove);
  }, [ready]);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative flex min-h-[100svh] items-stretch overflow-hidden pt-24 md:pt-28"
    >
      <div ref={videoWrapRef} className="absolute inset-0 opacity-0">
        <video
          className="h-full w-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster="/images/profile.jpg"
        >
          <source src="/video/hero-bg.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,4,16,0.55)_0%,rgba(8,4,16,0.72)_45%,rgba(8,4,16,0.92)_100%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(168,85,247,0.28),transparent_42%)]" />
      </div>

      <div className="container-px relative z-10 flex w-full flex-col justify-center pb-16">
        <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
          <div ref={glassRef} className="glass-hero relative rounded-[28px] p-6 sm:p-8 md:p-10">
            <div ref={socialsRef} className="mb-8 flex flex-wrap items-center gap-3">
              {socialLinks.map((item) => (
                <Magnetic key={item.label} strength={20}>
                  <a
                    href={item.url}
                    target={item.url.startsWith("http") ? "_blank" : undefined}
                    rel={item.url.startsWith("http") ? "noopener noreferrer" : undefined}
                    data-cursor="hover"
                    className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-[11px] uppercase tracking-[0.18em] text-white/80 transition-colors hover:border-accent/50 hover:text-white"
                  >
                    {item.label}
                  </a>
                </Magnetic>
              ))}
            </div>

            <div className="mb-5 flex items-center gap-3 text-xs uppercase tracking-[0.28em] text-white/60">
              <Sparkles className="h-4 w-4 text-accent" />
              {personal.role} · {personal.location}
            </div>

            <h1
              ref={headingRef}
              className="font-display text-[clamp(2.6rem,8vw,6.4rem)] font-medium leading-[0.92] tracking-tight text-white"
            >
              <span className="inline-block overflow-hidden pr-3 align-bottom">
                <span data-word className="inline-block">
                  {personal.firstName}
                </span>
              </span>
              <span className="inline-block overflow-hidden align-bottom">
                <span data-word className="inline-block text-gradient-accent">
                  {personal.lastName}
                </span>
              </span>
            </h1>

            <div ref={subRef} className="mt-7 space-y-7">
              <p className="max-w-xl text-base leading-relaxed text-white/70 md:text-lg">
                {personal.heroSubtext}
              </p>

              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <Button href="#projects" variant="primary">
                  View Projects
                </Button>
                <Button
                  href={personal.cvUrl}
                  variant="outline"
                  download
                  ariaLabel="Download CV"
                >
                  <Download className="h-4 w-4" />
                  Download CV
                </Button>
                <Button href={whatsappUrl} variant="ghost" target="_blank" rel="noopener noreferrer">
                  WhatsApp
                </Button>
              </div>
            </div>

            <div
              ref={badgeRef}
              className="absolute -right-3 -top-3 hidden h-28 w-28 items-center justify-center md:flex lg:-right-6 lg:-top-6"
            >
              <div
                data-spin
                className="absolute inset-0 rounded-full border border-accent/40"
                style={{
                  background:
                    "conic-gradient(from 0deg, transparent, rgba(168,85,247,0.55), transparent 40%)",
                }}
              />
              <div className="relative flex h-20 w-20 flex-col items-center justify-center rounded-full border border-white/10 bg-[#12081f]/90 text-center backdrop-blur-xl">
                <span className="font-display text-2xl font-semibold text-white">
                  {personal.yearsExperience}+
                </span>
                <span className="mt-0.5 text-[9px] uppercase tracking-[0.18em] text-white/60">
                  Years Exp
                </span>
              </div>
            </div>
          </div>

          <div ref={portraitRef} className="relative mx-auto w-full max-w-[460px]">
            <div className="absolute -inset-4 rounded-[36px] bg-accent/20 blur-3xl" />
            <div className="relative overflow-hidden rounded-[32px] border border-white/15 bg-white/5 p-3 shadow-[0_30px_80px_rgba(0,0,0,0.45)] backdrop-blur-sm">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[24px]">
                <Image
                  src="/images/profile.jpg"
                  alt={`${personal.fullName} portrait`}
                  fill
                  priority
                  sizes="(max-width: 768px) 90vw, 460px"
                  className="object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0b0614]/70 via-transparent to-transparent" />
              </div>
              <div className="mt-3 flex items-center justify-between px-2 pb-1 text-xs uppercase tracking-[0.18em] text-white/65">
                <span>Web Developer</span>
                <span>2026</span>
              </div>
            </div>
          </div>
        </div>

        <div
          ref={scrollRef}
          className="mt-12 flex items-center justify-between text-xs uppercase tracking-[0.25em] text-white/55"
        >
          <span>{personal.locationLine}</span>
          <a href="#about" className="flex items-center gap-2 text-white/70" data-cursor="hover">
            Scroll
            <ArrowDown className="h-4 w-4 animate-bounce text-accent" />
          </a>
        </div>
      </div>
    </section>
  );
}
