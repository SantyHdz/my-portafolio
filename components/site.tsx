"use client";

import { Component, useRef, useState, type ReactNode } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";
import Lenis from "lenis";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import { copy, profile, projects, type Lang, type Project } from "@/lib/content";
import { stations, view, type StationName } from "@/lib/view";

gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);

const TerrainScene = dynamic(() => import("./terrain-scene"), { ssr: false });
const spring = { type: "spring", stiffness: 420, damping: 32, mass: 0.8 } as const;
const ease = [0.22, 1, 0.36, 1] as const;

/** Without WebGL the page still works: the scene is simply left out. */
class Quiet extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

function Arrow() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M4.5 11.5L11.5 4.5M5.5 4.5H11.5V10.5" />
    </svg>
  );
}

function Case({ project, lang, side }: { project: Project; lang: Lang; side: "left" | "right" }) {
  const t = copy[lang];
  const { image } = project;
  return (
    <section id={project.id} data-station={project.id} className={`case ${side}`}>
      <div className="case-body">
        <p className="case-name" data-in>
          {project.name}
        </p>
        <h2 data-split>{project.headline[lang]}</h2>
        {image && (
          <Image
            data-in
            className="shot"
            src={image.src}
            width={image.w}
            height={image.h}
            alt={image.alt[lang]}
            sizes="(max-width: 900px) 92vw, 620px"
          />
        )}
        <p className="lede" data-in>
          {project.body[lang]}
        </p>
        <ul data-in>
          {project.points[lang].map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
        <p className="stack" data-in>
          {project.stack.join(", ")}
        </p>
        <div className="links" data-in>
          {project.live && (
            <a className="button" href={project.live} target="_blank" rel="noreferrer">
              {t.live} <Arrow />
            </a>
          )}
          {project.code.map((c) => (
            <a key={c.href} className="text-link" href={c.href} target="_blank" rel="noreferrer">
              {c.label[lang]}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

function WorkIndex({ lang }: { lang: Lang }) {
  const [active, setActive] = useState<string | null>(null);
  return (
    <ul className="index" onPointerLeave={() => setActive(null)}>
      {projects.map((p) => (
        <li key={p.id} data-in>
          <a
            href={`#${p.id}`}
            onPointerEnter={() => setActive(p.id)}
            onFocus={() => setActive(p.id)}
            onBlur={() => setActive(null)}
          >
            {active === p.id && (
              <motion.span layoutId="index-row" className="index-active" transition={spring} />
            )}
            <span className="index-name">{p.name}</span>
            <span className="index-text">{p.headline[lang]}</span>
            <span className="index-tags">{p.tags}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}

function Pulse({ lang }: { lang: Lang }) {
  const t = copy[lang];
  const [open, setOpen] = useState(false);
  const [loud, setLoud] = useState(false);
  return (
    <div className="pulse">
      <AnimatePresence>
        {open && (
          <motion.div
            id="pulse-note"
            className="pulse-note"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.3, ease }}
          >
            <p>{t.pulseText}</p>
            <button
              onClick={() => {
                view.energy = loud ? 0.4 : 2.1;
                setLoud(!loud);
              }}
            >
              {loud ? t.down : t.up}
            </button>
          </motion.div>
        )}
      </AnimatePresence>
      <button
        className="pulse-dot"
        aria-label={t.pulse}
        aria-expanded={open}
        aria-controls="pulse-note"
        onClick={() => setOpen(!open)}
      >
        <i />
      </button>
    </div>
  );
}

function CopyMail({ lang }: { lang: Lang }) {
  const [done, setDone] = useState(false);
  const run = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setDone(true);
      setTimeout(() => setDone(false), 1800);
    } catch {
      /* the address is visible next to the button */
    }
  };
  return (
    <motion.button whileTap={{ scale: 0.98 }} className="text-link" onClick={run} aria-live="polite">
      {done ? copy[lang].copied : copy[lang].copyMail}
    </motion.button>
  );
}

export function Site({ lang }: { lang: Lang }) {
  const t = copy[lang];
  const root = useRef<HTMLDivElement>(null);
  const pins = useRef<HTMLDivElement>(null);
  const coords = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      Object.assign(view, stations.hero);
      const sections = gsap.utils.toArray<HTMLElement>("[data-station]");
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const lenis = new Lenis({ lerp: 0.11, anchors: true });
        const raf = (s: number) => lenis.raf(s * 1000);
        lenis.on("scroll", ScrollTrigger.update);
        gsap.ticker.add(raf);
        gsap.ticker.lagSmoothing(0);

        sections.slice(1).forEach((el, i) => {
          const from = stations[sections[i].dataset.station as StationName];
          const to = stations[el.dataset.station as StationName];
          gsap.fromTo(
            view,
            { ...from },
            {
              ...to,
              ease: "sine.inOut",
              immediateRender: false,
              scrollTrigger: { trigger: el, start: "top bottom", end: "top 15%", scrub: 0.6 },
            },
          );
        });

        gsap.utils.toArray<HTMLElement>("[data-split]").forEach((el) => {
          SplitText.create(el, {
            type: "lines",
            linesClass: "line",
            mask: "lines",
            autoSplit: true,
            onSplit: (s) =>
              gsap.from(s.lines, {
                yPercent: 105,
                duration: 1,
                stagger: 0.09,
                ease: "expo.out",
                scrollTrigger: { trigger: el, start: "top 88%", once: true },
              }),
          });
        });
        ScrollTrigger.batch("[data-in]", {
          start: "top 90%",
          once: true,
          onEnter: (els) =>
            gsap.to(els, {
              autoAlpha: 1,
              y: 0,
              duration: 0.8,
              stagger: 0.06,
              ease: "expo.out",
              overwrite: true,
            }),
        });
        gsap.set("[data-in]", { autoAlpha: 0, y: 18 });

        return () => {
          gsap.ticker.remove(raf);
          lenis.destroy();
        };
      });

      // Reduced motion: no travel, the camera simply cuts to each hill.
      mm.add("(prefers-reduced-motion: reduce)", () => {
        sections.forEach((el) => {
          const cut = () => void Object.assign(view, stations[el.dataset.station as StationName]);
          ScrollTrigger.create({
            trigger: el,
            start: "top 55%",
            end: "bottom 55%",
            onEnter: cut,
            onEnterBack: cut,
          });
        });
      });
    },
    { scope: root },
  );

  return (
    <MotionConfig reducedMotion="user">
      <div ref={root}>
        <a className="skip" href="#work">
          {t.skip}
        </a>
        <div className="scene" aria-hidden>
          <Quiet>
            <TerrainScene pinsRef={pins} coordsRef={coords} />
          </Quiet>
        </div>

        <header>
          <a href="#top" className="home">
            {profile.name}
          </a>
          <nav>
            <a href="#work">{t.nav.work}</a>
            <a href="#path">{t.nav.path}</a>
            <a href="#contact">{t.nav.contact}</a>
            <a href={t.other.href} hrefLang={lang === "en" ? "es" : "en"} className="lang">
              {t.other.label}
            </a>
          </nav>
        </header>

        <main>
          <section id="top" data-station="hero" className="hero">
            <div className="pins" ref={pins}>
              {projects.map((p) => (
                <a key={p.id} href={`#${p.id}`} tabIndex={-1}>
                  <i />
                  <span>{p.name}</span>
                </a>
              ))}
            </div>
            <div className="hero-copy">
              <h1 data-split>{profile.name}</h1>
              <p data-in>{t.intro}</p>
              <div className="links" data-in>
                <a className="button" href="#work">
                  {t.seeWork}
                </a>
                <a className="text-link" href="#contact">
                  {t.write}
                </a>
              </div>
            </div>
          </section>

          <section id="work" data-station="work" className="work">
            <h2 data-split>{t.work}</h2>
            <p className="lede" data-in>
              {t.workNote}
            </p>
            <WorkIndex lang={lang} />
          </section>

          {projects.map((p, i) => (
            <Case key={p.id} project={p} lang={lang} side={i % 2 ? "right" : "left"} />
          ))}

          <section id="path" data-station="path" className="path">
            <h2 data-split>{t.path}</h2>
            {t.jobs.map((j) => (
              <article key={j.title} data-in>
                <p className="date">{j.date}</p>
                <div>
                  <h3>{j.title}</h3>
                  <p className="org">{j.org}</p>
                  {j.text && <p>{j.text}</p>}
                </div>
              </article>
            ))}
            <h2 className="tools-title" data-split>
              {t.toolsTitle}
            </h2>
            <dl>
              {t.tools.map(([k, v]) => (
                <div key={k} data-in>
                  <dt>{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section id="contact" data-station="contact" className="contact">
            <h2 data-split>{t.contact}</h2>
            <p className="lede" data-in>
              {t.contactText}
            </p>
            <a className="mail" data-in href={`mailto:${profile.email}`}>
              {profile.email}
            </a>
            <div className="links" data-in>
              <CopyMail lang={lang} />
              <a className="text-link" href={profile.linkedin} target="_blank" rel="noreferrer">
                LinkedIn
              </a>
              <a className="text-link" href={profile.github} target="_blank" rel="noreferrer">
                GitHub
              </a>
            </div>
            <p className="note">{t.note}</p>
          </section>
        </main>

        <div className="hud">
          <span ref={coords} aria-hidden />
          <Pulse lang={lang} />
        </div>
      </div>
    </MotionConfig>
  );
}
