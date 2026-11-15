"use client";

import { motion } from "motion/react";
import { Globe, Server, Workflow, Wrench } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Reveal, SectionTitle } from "@/components/effects";
import { services, skills } from "@/lib/data";

const icons = { globe: Globe, workflow: Workflow, server: Server, wrench: Wrench };

export function Services() {
  return (
    <section id="services" className="mx-auto max-w-6xl px-6 py-28">
      <SectionTitle kicker="Services" title="What I can do for you" />
      <div className="grid gap-5 sm:grid-cols-2">
        {services.map((s, i) => {
          const Icon = icons[s.icon];
          return (
            <Reveal key={s.title} delay={i * 0.08}>
              <motion.div whileHover={{ y: -6 }} transition={{ type: "spring", stiffness: 300, damping: 20 }}>
                <Card className="h-full transition-colors hover:border-emerald-400/50">
                  <CardContent className="p-8">
                    <span className="mb-5 flex size-12 items-center justify-center rounded-xl bg-emerald-400/10 text-emerald-400">
                      <Icon className="size-6" />
                    </span>
                    <h3 className="text-xl font-bold">{s.title}</h3>
                    <p className="mt-2 text-muted-foreground">{s.text}</p>
                  </CardContent>
                </Card>
              </motion.div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}

export function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-6xl px-6 py-28">
      <SectionTitle kicker="Toolbox" title="Skills & tools" />
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {skills.map((group, i) => (
          <Reveal key={group.title} delay={i * 0.07}>
            <Card className="h-full">
              <CardContent>
                <h3 className="mb-4 font-mono text-sm tracking-widest text-emerald-400 uppercase">{group.title}</h3>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((item, j) => (
                    <motion.span
                      key={item}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.15 + j * 0.04, type: "spring", stiffness: 260, damping: 18 }}
                    >
                      <Badge>{item}</Badge>
                    </motion.span>
                  ))}
                </div>
              </CardContent>
            </Card>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
