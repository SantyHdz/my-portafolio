"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "motion/react";
import { ArrowDown, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Magnetic, Reveal, SplitText } from "@/components/effects";
import { profile } from "@/lib/data";

const words = ["web apps", "automations", "APIs", "AI workflows"];

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 180]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const [i, setI] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % words.length), 2400);
    return () => clearInterval(t);
  }, []);

  return (
    <section id="top" ref={ref} className="relative flex min-h-screen items-center overflow-hidden">
      <div aria-hidden className="bg-grid absolute inset-0" />
      <motion.div
        aria-hidden
        className="absolute -left-32 top-10 h-[480px] w-[480px] rounded-full bg-emerald-500/25 blur-[120px]"
        animate={{ x: [0, 80, 0], y: [0, 50, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        aria-hidden
        className="absolute -right-24 bottom-10 h-[420px] w-[420px] rounded-full bg-sky-500/20 blur-[120px]"
        animate={{ x: [0, -70, 0], y: [0, -40, 0] }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
      />

      <motion.div style={{ y, opacity }} className="relative mx-auto w-full max-w-6xl px-6 pt-24">
        <Reveal>
          <span className="mb-8 inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-4 py-1.5 font-mono text-sm text-emerald-300">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            Available for remote work · UTC-5
          </span>
        </Reveal>

        <h1 className="text-5xl leading-[1.05] font-bold tracking-tight sm:text-6xl md:text-8xl">
          <SplitText text="Hi, I'm Santiago." delay={0.1} />
          <br />
          <SplitText text="I build" delay={0.4} />
          <span className="relative inline-flex h-[1.2em] overflow-hidden align-bottom text-gradient">
            <AnimatePresence mode="wait">
              <motion.span
                key={words[i]}
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                exit={{ y: "-100%" }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="inline-block"
              >
                {words[i]}
              </motion.span>
            </AnimatePresence>
          </span>
        </h1>

        <Reveal delay={0.7}>
          <p className="mt-8 max-w-2xl text-lg text-muted-foreground md:text-xl">
            Full-stack developer working with React, Next.js, TypeScript and Python. I also automate repetitive work
            with n8n and AI models. Clear communication, async-friendly, on-time delivery.
          </p>
        </Reveal>

        <Reveal delay={0.9}>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Magnetic>
              <Button asChild size="lg">
                <a href={`mailto:${profile.email}`}>
                  <Mail className="size-5" /> Work with me
                </a>
              </Button>
            </Magnetic>
            <Magnetic>
              <Button asChild size="lg" variant="outline">
                <a href="#projects">
                  See projects <ArrowDown className="size-5" />
                </a>
              </Button>
            </Magnetic>
          </div>
        </Reveal>
      </motion.div>

      <motion.div
        aria-hidden
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-muted-foreground"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 1.8, repeat: Infinity }}
      >
        <ArrowDown className="size-5" />
      </motion.div>
    </section>
  );
}
