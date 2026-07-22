"use client";

import Image from "next/image";
import Reveal from "@/components/ui/Reveal";
import RevealText from "@/components/ui/RevealText";
import { personal, stack } from "@/data/content";

export default function About() {
  return (
    <section id="about" className="relative sticky-section section-pad">
      <div className="container-px">
        <div className="mb-10 flex items-end justify-between gap-6">
          <div>
            <p className="mb-3 text-xs uppercase tracking-[0.3em] text-accent">About</p>
            <RevealText
              as="h2"
              text={personal.aboutTitle}
              className="max-w-3xl font-display text-[clamp(2rem,5vw,4.2rem)] font-medium leading-[1.05] text-white"
            />
          </div>
          <span className="hidden text-sm uppercase tracking-[0.24em] text-white/40 md:block">
            01 / About
          </span>
        </div>

        <div className="grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
          <Reveal>
            <div className="relative overflow-hidden rounded-[28px] border border-white/10 bg-white/5 p-3">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[22px]">
                <Image
                  src="/images/profile.jpg"
                  alt={`${personal.fullName} about portrait`}
                  fill
                  sizes="(max-width: 1024px) 90vw, 420px"
                  className="object-cover object-top"
                />
              </div>
            </div>
          </Reveal>

          <div className="space-y-8">
            <Reveal delay={0.05}>
              <p className="max-w-2xl text-lg leading-relaxed text-white/75 md:text-xl">
                {personal.aboutIntro}
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="max-w-2xl text-base leading-relaxed text-white/55 md:text-lg">
                {personal.aboutBody}
              </p>
            </Reveal>

            <div className="grid gap-4 sm:grid-cols-2">
              {stack.map((group, index) => (
                <Reveal key={group.category} delay={0.08 * index}>
                  <div className="glass rounded-2xl p-5">
                    <p className="mb-3 text-xs uppercase tracking-[0.22em] text-accent">
                      {group.category}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {group.items.map((item) => (
                        <span
                          key={item}
                          className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/75"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
