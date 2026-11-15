"use client";

import { ArrowUpRight, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Magnetic, Reveal, SplitText } from "@/components/effects";
import { profile } from "@/lib/data";

export function Contact() {
  return (
    <section id="contact" className="relative overflow-hidden border-t border-white/10">
      <div aria-hidden className="absolute inset-x-0 bottom-0 h-72 bg-gradient-to-t from-emerald-500/15 to-transparent" />
      <div className="relative mx-auto max-w-4xl px-6 py-32 text-center">
        <h2 className="text-5xl font-bold tracking-tight md:text-7xl">
          <SplitText text="Let's build something." />
        </h2>
        <Reveal delay={0.3}>
          <p className="mx-auto mt-6 max-w-xl text-lg text-muted-foreground">
            Have a project, a task to automate or a role in mind? Send me a message and I'll reply with a plan.
          </p>
        </Reveal>
        <Reveal delay={0.45}>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Magnetic>
              <Button asChild size="lg">
                <a href={`mailto:${profile.email}`}>
                  <Mail className="size-5" /> {profile.email}
                </a>
              </Button>
            </Magnetic>
            <Magnetic>
              <Button asChild size="lg" variant="outline">
                <a href={profile.github} target="_blank" rel="noreferrer">
                  GitHub <ArrowUpRight className="size-5" />
                </a>
              </Button>
            </Magnetic>
          </div>
        </Reveal>
        <p className="mt-20 text-sm text-muted-foreground">© 2026 Santiago Hernandez · Colombia</p>
      </div>
    </section>
  );
}
