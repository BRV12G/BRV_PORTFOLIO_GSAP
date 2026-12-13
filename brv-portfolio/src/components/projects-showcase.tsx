"use client";

import { useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { portfolio } from "../data/portfolio";
import { ProjectDetailsModal } from "./project-details-modal";
import { GitHubIcon, WebsiteClickIcon } from "./project-action-icons";
import { RaisedIconButton } from "./raised-icon-button";
import { useTheme } from "./theme-provider";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const projects = portfolio.projects;

const visualStyles = [
  { surface: "#d8c7e3", panel: "#fcf7f3", accent: "#c38eb4", label: "VOICE / AI" },
  { surface: "#c5d9ed", panel: "#f8fbff", accent: "#86a8cf", label: "TRAVEL / MAPS" },
  { surface: "#e8d3c6", panel: "#fffaf3", accent: "#c38eb4", label: "FOOD / ORDER" },
  { surface: "#c9dcd6", panel: "#f5fbf8", accent: "#86a8cf", label: "HEALTH / MOBILE" },
  { surface: "#d8d3c3", panel: "#fbfaf2", accent: "#c38eb4", label: "SYSTEM / WEB" },
  { surface: "#c8d7df", panel: "#f5fbff", accent: "#86a8cf", label: "GAME / LOGIC" },
  { surface: "#e0cbd8", panel: "#fff9fc", accent: "#c38eb4", label: "HEALTH / DATA" },
  { surface: "#c9d8e6", panel: "#f7fbff", accent: "#86a8cf", label: "EVENT / PORTAL" },
];

type TiltControls = {
  x: (value: number) => void;
  y: (value: number) => void;
  scale: (value: number) => void;
};

export function ProjectsShowcase() {
  const root = useRef<HTMLElement>(null);
  const tiltTo = useRef(new Map<HTMLElement, TiltControls>());
  const [selectedProject, setSelectedProject] = useState<(typeof projects)[number] | null>(null);
  const { theme } = useTheme();

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        { reduceMotion: "(prefers-reduced-motion: reduce)", desktop: "(min-width: 768px)" },
        ({ conditions }) => {
          const reduceMotion = conditions?.reduceMotion ?? false;
          const desktop = conditions?.desktop ?? false;

          if (reduceMotion) {
            gsap.set("[data-project-intro], [data-project-card]", { autoAlpha: 1, y: 0 });
          } else {
            gsap.from("[data-project-intro]", { autoAlpha: 0, y: 26, duration: 0.7, ease: "power3.out" });

            gsap.utils.toArray<HTMLElement>("[data-project-card]").forEach((card, index) => {
              gsap.from(card, {
                autoAlpha: 0,
                y: 34,
                duration: 1.1,
                delay: index < 3 ? index * 0.08 : 0,
                ease: "power3.out",
                scrollTrigger: {
                  trigger: card,
                  start: "top 88%",
                  toggleActions: "play none none reverse",
                },
              });
            });
          }

          if (desktop && !reduceMotion) {
            gsap.utils.toArray<HTMLElement>("[data-project-card]").forEach((card) => {
              tiltTo.current.set(card, {
                x: gsap.quickTo(card, "rotationY", { duration: 0.35, ease: "power3.out" }),
                y: gsap.quickTo(card, "rotationX", { duration: 0.35, ease: "power3.out" }),
                scale: gsap.quickTo(card, "scale", { duration: 0.35, ease: "power3.out" }),
              });
            });
          }

          ScrollTrigger.refresh();

          return () => {
            tiltTo.current.clear();
          };
        },
      );

      return () => mm.revert();
    },
    { scope: root },
  );

  const handleCardMove = (event: React.PointerEvent<HTMLElement>) => {
    const card = event.currentTarget;
    const controls = tiltTo.current.get(card);
    if (!controls) return;

    const bounds = card.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    controls.x(x * 5);
    controls.y(y * -5);
    controls.scale(1.018);
  };

  const handleCardLeave = (event: React.PointerEvent<HTMLElement>) => {
    const controls = tiltTo.current.get(event.currentTarget);
    controls?.x(0);
    controls?.y(0);
    controls?.scale(1);
  };

  return (
    <div className={`min-h-screen ${theme === "dark" ? "bg-navy text-blush-ivory" : "bg-background text-navy"}`}>
      <main ref={root} className="mx-auto min-h-screen w-[min(100%-1.5rem,1240px)] px-0 pb-2 pt-16 sm:w-[min(100%-2.5rem,1240px)] sm:pt-28">
      <div data-project-intro className="mb-10 sm:mb-12">
        <h1 className="font-heading text-[clamp(2.5rem,6vw,4.8rem)] font-semibold leading-none tracking-[-0.055em]">Projects</h1>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
        {projects.map((project, index) => {
          const visual = visualStyles[index % visualStyles.length];

          return (
            <article
              key={project.name}
              ref={(element) => {
                if (element && !tiltTo.current.has(element)) {
                  tiltTo.current.set(element, { x: () => undefined, y: () => undefined, scale: () => undefined });
                }
              }}
              data-project-card
              role="button"
              tabIndex={0}
              aria-label={`View details for ${project.name}`}
              onClick={(event) => {
                if (!(event.target as HTMLElement).closest("a")) setSelectedProject(project);
              }}
              onKeyDown={(event) => {
                if ((event.key === "Enter" || event.key === " ") && !(event.target as HTMLElement).closest("a")) {
                  event.preventDefault();
                  setSelectedProject(project);
                }
              }}
              onPointerMove={handleCardMove}
              onPointerLeave={handleCardLeave}
              className="group cursor-pointer rounded-[1.35rem] border border-slate/15 bg-background/60 p-3 shadow-[0_1rem_3rem_color-mix(in_srgb,var(--navy)_8%,transparent)] transition-colors duration-300 hover:border-rose/60 hover:bg-rose-soft/20 [transform-style:preserve-3d]"
            >
              <div className="relative aspect-[1.5] overflow-hidden rounded-[1rem] p-3" style={{ backgroundColor: visual.surface }}>
                <div className="relative h-full overflow-hidden rounded-[0.7rem] border border-navy/10 bg-contain bg-center bg-no-repeat shadow-lg shadow-navy/10 transition-transform duration-500 group-hover:scale-[1.035]" style={{ backgroundColor: visual.panel, backgroundImage: `url(${project.preview})` }}>
                  <span className="absolute bottom-3 right-3 z-10 rounded-full bg-navy/80 px-2.5 py-1 font-mono text-[0.6rem] font-bold tracking-[0.16em] text-blush-ivory backdrop-blur-sm">{String(index + 1).padStart(2, "0")}</span>
                </div>
              </div>

              <div className="px-2 pb-3 pt-5 sm:px-3">
                <div className="mb-4 flex flex-wrap gap-2">
                  {project.stack.slice(0, 5).map((item) => <span key={item} className="rounded-full bg-slate/8 px-3 py-1.5 text-xs font-bold text-slate">{item}</span>)}
                </div>
                <div className="flex items-start justify-between gap-4">
                  <div className="min-w-0">
                    <h2 className="font-heading text-[clamp(1.45rem,2.5vw,2rem)] font-semibold leading-tight tracking-[-0.03em]">{project.name}</h2>
                    <span className="mt-1 block text-sm text-slate/65">{project.period}</span>
                  </div>
                  <div className="flex shrink-0 gap-2 pt-1 text-xs font-bold">
                    {"live" in project && <RaisedIconButton label={`Open live website for ${project.name}`} href={project.live} icon={<WebsiteClickIcon className="size-5" />} tone="blue" contrast="theme" className="!w-14" onClick={(event) => event.stopPropagation()} />}
                    <RaisedIconButton label={`Open GitHub repository for ${project.name}`} href={project.source} icon={<GitHubIcon className="size-5" />} tone="rose-soft" contrast="theme" className="!w-14" onClick={(event) => event.stopPropagation()} />
                  </div>
                </div>
                <p className="mt-3 line-clamp-3 text-sm leading-6 text-slate/80">{project.summary}</p>
              </div>
            </article>
          );
        })}
      </div>

      {selectedProject && <ProjectDetailsModal project={selectedProject} onClose={() => setSelectedProject(null)} />}
      </main>
    </div>
  );
}
