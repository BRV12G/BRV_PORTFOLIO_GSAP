"use client";

import { useEffect, useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { portfolio } from "../data/portfolio";
import { GitHubIcon, WebsiteClickIcon } from "./project-action-icons";
import { RaisedIconButton } from "./raised-icon-button";

gsap.registerPlugin(useGSAP);

type Project = (typeof portfolio.projects)[number];

export function ProjectDetailsModal({ project, onClose }: { project: Project; onClose: () => void }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose]);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add({ reduceMotion: "(prefers-reduced-motion: reduce)" }, ({ conditions }) => {
        const duration = conditions?.reduceMotion ? 0 : 0.35;
        gsap.fromTo("[data-modal-backdrop]", { autoAlpha: 0 }, { autoAlpha: 1, duration, ease: "power2.out" });
        gsap.fromTo("[data-modal-panel]", { autoAlpha: 0, y: 22, scale: 0.98 }, { autoAlpha: 1, y: 0, scale: 1, duration, ease: "power3.out" });
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <div ref={root} className="fixed inset-0 z-[200] flex items-end justify-center p-3 sm:items-center sm:p-6" role="dialog" aria-modal="true" aria-labelledby="project-modal-title">
      <button type="button" data-modal-backdrop aria-label="Close project details" onClick={onClose} className="absolute inset-0 cursor-default bg-navy/55 backdrop-blur-sm" />
      <div data-modal-panel className="relative z-10 max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-[1.5rem] border border-slate/20 bg-background p-5 shadow-2xl shadow-navy/30 sm:p-7" onClick={(event) => event.stopPropagation()}>
        <button type="button" onClick={onClose} aria-label="Close project details" className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full border border-slate/25 text-2xl leading-none text-slate transition-colors hover:border-rose hover:bg-rose-soft/45">×</button>

        <div className="mb-5 h-32 overflow-hidden rounded-[1.5rem] bg-transparent bg-contain bg-center bg-no-repeat sm:h-40" style={{ backgroundImage: `url(${project.preview})` }} aria-label={`${project.name} screenshot`} role="img" />

        <div className="flex items-start justify-between gap-4 pr-12">
          <div className="min-w-0">
            <h2 id="project-modal-title" className="font-heading text-[clamp(1.65rem,4vw,2.8rem)] font-semibold leading-tight tracking-[-0.045em]">{project.name}</h2>
            <p className="mt-1 text-sm font-bold text-slate/65">{project.period}</p>
          </div>
          <div className="flex shrink-0 gap-2 pt-1">
            {"live" in project && <RaisedIconButton label={`Open live website for ${project.name}`} href={project.live} icon={<WebsiteClickIcon className="size-5" />} tone="blue" contrast="theme" className="!w-14" />}
            <RaisedIconButton label={`Open GitHub repository for ${project.name}`} href={project.source} icon={<GitHubIcon className="size-5" />} tone="rose-soft" contrast="theme" className="!w-14" />
          </div>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {project.stack.map((item) => <span key={item} className="rounded-full bg-rose-soft/55 px-3 py-1.5 text-xs font-bold text-slate">{item}</span>)}
        </div>

        <ul className="mt-5 space-y-3 text-sm leading-6 text-slate/90 sm:text-base">
          {project.details.map((detail) => <li key={detail} className="flex gap-3"><span className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-rose" />{detail}</li>)}
        </ul>

      </div>
    </div>
  );
}
