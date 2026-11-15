"use client";

import { useRef } from "react";
import { motion, useMotionTemplate, useMotionValue, useSpring } from "motion/react";
import { ArrowUpRight, Code2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Reveal, SectionTitle } from "@/components/effects";
import { projects, type Project } from "@/lib/data";

function ProjectCard({ project }: { project: Project }) {
  const ref = useRef<HTMLDivElement>(null);
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const srx = useSpring(rx, { stiffness: 150, damping: 16 });
  const sry = useSpring(ry, { stiffness: 150, damping: 16 });
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const spot = useMotionTemplate`radial-gradient(420px circle at ${mx}px ${my}px, rgba(52,211,153,0.16), transparent 60%)`;

  return (
    <motion.div
      ref={ref}
      style={{ rotateX: srx, rotateY: sry, transformPerspective: 900 }}
      onMouseMove={(e) => {
        const r = ref.current?.getBoundingClientRect();
        if (!r) return;
        const x = e.clientX - r.left;
        const y = e.clientY - r.top;
        mx.set(x);
        my.set(y);
        ry.set((x / r.width - 0.5) * 10);
        rx.set(-(y / r.height - 0.5) * 10);
      }}
      onMouseLeave={() => {
        rx.set(0);
        ry.set(0);
      }}
      className="group relative h-full overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] transition-colors hover:border-emerald-400/50"
    >
      <motion.div aria-hidden className="pointer-events-none absolute inset-0" style={{ background: spot }} />

      {/* browser frame */}
      <div className="relative border-b border-white/10 bg-black/30 p-4">
        <div className="mb-3 flex items-center gap-2">
          <span className="size-2.5 rounded-full bg-red-400/70" />
          <span className="size-2.5 rounded-full bg-yellow-400/70" />
          <span className="size-2.5 rounded-full bg-green-400/70" />
          <span className="ml-3 truncate rounded-md bg-white/5 px-3 py-1 font-mono text-xs text-slate-400">
            {project.live.replace("https://", "")}
          </span>
        </div>
        {project.image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={project.image} alt={`${project.name} screenshot`} className="aspect-video w-full rounded-lg object-cover object-top" />
        ) : (
          <div className="relative flex aspect-video items-center justify-center overflow-hidden rounded-lg bg-gradient-to-br from-emerald-500/20 via-slate-900 to-sky-500/20">
            <span className="text-gradient text-6xl font-bold tracking-tight md:text-7xl">{project.name}</span>
          </div>
        )}
      </div>

      <div className="relative p-7">
        <h3 className="text-2xl font-bold">{project.name}</h3>
        <p className="mt-3 text-muted-foreground">{project.description}</p>
        <div className="mt-5 flex flex-wrap gap-2">
          {project.stack.map((s) => (
            <Badge key={s}>{s}</Badge>
          ))}
        </div>
        <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm font-semibold">
          <a
            href={project.live}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-emerald-400 hover:text-emerald-300"
          >
            Live demo <ArrowUpRight className="size-4" />
          </a>
          {project.links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-slate-300 hover:text-white"
            >
              <Code2 className="size-4" /> {l.label}
            </a>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export function Projects() {
  return (
    <section id="projects" className="mx-auto max-w-6xl px-6 py-28">
      <SectionTitle kicker="Selected work" title="Projects I built end to end" />
      <div className="grid gap-8 lg:grid-cols-2">
        {projects.map((p, i) => (
          <Reveal key={p.name} delay={i * 0.12}>
            <ProjectCard project={p} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
