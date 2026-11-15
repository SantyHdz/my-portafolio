"use client";

import { Button } from "@/components/ui/button";
import { Magnetic } from "@/components/effects";
import { profile } from "@/lib/data";

const links = [
  { href: "#projects", label: "Projects" },
  { href: "#services", label: "Services" },
  { href: "#experience", label: "Experience" },
  { href: "#skills", label: "Skills" },
];

export function Nav() {
  return (
    <header className="fixed inset-x-0 top-4 z-50 flex justify-center px-4">
      <nav className="flex items-center gap-1 rounded-full border border-white/10 bg-black/50 px-3 py-2 backdrop-blur-xl">
        <a href="#top" className="px-3 font-bold tracking-tight">
          SH<span className="text-emerald-400">.</span>
        </a>
        <div className="hidden items-center sm:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="px-3 py-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground">
              {l.label}
            </a>
          ))}
        </div>
        <Magnetic>
          <Button asChild size="sm">
            <a href={`mailto:${profile.email}`}>Hire me</a>
          </Button>
        </Magnetic>
      </nav>
    </header>
  );
}
