"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import { Briefcase, GraduationCap } from "lucide-react";
import { Reveal, SectionTitle } from "@/components/effects";
import { timeline } from "@/lib/data";

export function Experience() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 60%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });

  return (
    <section id="experience" className="mx-auto max-w-4xl px-6 py-28">
      <SectionTitle kicker="Path" title="Experience & education" />
      <div ref={ref} className="relative pl-10 md:pl-14">
        <div aria-hidden className="absolute top-2 bottom-2 left-3 w-px bg-white/10 md:left-5" />
        <motion.div
          aria-hidden
          style={{ scaleY }}
          className="absolute top-2 bottom-2 left-3 w-px origin-top bg-gradient-to-b from-emerald-400 to-sky-400 md:left-5"
        />
        <div className="space-y-12">
          {timeline.map((item, i) => {
            const Icon = item.kind === "work" ? Briefcase : GraduationCap;
            return (
              <Reveal key={item.title} delay={i * 0.05}>
                <div className="relative">
                  <span className="absolute top-1 -left-[2.9rem] flex size-8 items-center justify-center rounded-full border border-emerald-400/50 bg-background text-emerald-400 md:-left-[3.6rem]">
                    <Icon className="size-4" />
                  </span>
                  <p className="font-mono text-sm text-emerald-400">{item.date}</p>
                  <h3 className="mt-1 text-xl font-bold">{item.title}</h3>
                  <p className="text-muted-foreground">{item.org}</p>
                  {item.bullets.length > 0 && (
                    <ul className="mt-3 list-disc space-y-1.5 pl-5 text-slate-300">
                      {item.bullets.map((b) => (
                        <li key={b}>{b}</li>
                      ))}
                    </ul>
                  )}
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
