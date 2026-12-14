"use client";

import { useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { portfolio } from "../data/portfolio";
import { RaisedIconButton } from "./raised-icon-button";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const experienceGroups = [
  {
    category: "full-time",
    company: "FLR Spectron Ltd",
    childCompany: undefined,
    period: "Jul 2025 – Present",
    location: "Porvorim · On-site",
    label: undefined,
    accent: "rose",
    relationship: undefined,
    promotion: undefined,
    roles: [portfolio.experience[0], portfolio.experience[1]],
  },
  {
    category: "internship",
    company: "Remote Software Solutions Pvt. Ltd.",
    childCompany: "Child company of FLR Spectron Ltd",
    period: "Sep 2024 – Jul 2025",
    location: "Porvorim · Hybrid / Remote",
    label: undefined,
    accent: "blue",
    relationship: undefined,
    promotion: undefined,
    roles: [portfolio.experience[2]],
  },
  {
    category: "internship",
    company: "NEXOCIDE PRIVATE LIMITED",
    childCompany: undefined,
    period: "Jul 2024 – Aug 2024",
    location: "Goa, India · Remote",
    label: undefined,
    accent: "slate",
    relationship: undefined,
    promotion: undefined,
    roles: [portfolio.experience[4]],
  },
  {
    category: "internship",
    company: "Creative Capsule Infotech (I) Pvt Ltd.",
    childCompany: undefined,
    period: "Jul 2024 – Aug 2024",
    location: "Verna, Goa, India · Hybrid",
    label: undefined,
    accent: "blue",
    relationship: undefined,
    promotion: undefined,
    roles: [portfolio.experience[3]],
  },
] as const;

type ExperienceTab = (typeof experienceGroups)[number]["category"];

function LetterIcon({ className = "size-5" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      <path d="M6 3.5h8l4 4V20.5H6z" />
      <path d="M14 3.5v4h4M9 12h6M9 15.5h4" />
      <path d="m15.5 17.5 1.2 1.2 2.3-2.5" />
    </svg>
  );
}

export function ExperienceShowcase() {
  const page = useRef<HTMLElement>(null);
  const [activeTab, setActiveTab] = useState<ExperienceTab>("full-time");
  const visibleExperienceGroups = experienceGroups.filter(
    (group) => group.category === activeTab,
  );

  useGSAP(
    () => {
      const media = gsap.matchMedia();

      media.add(
        {
          desktop: "(min-width: 761px)",
          reduceMotion: "(prefers-reduced-motion: reduce)",
        },
        ({ conditions }) => {
          const { desktop, reduceMotion } = conditions as {
            desktop: boolean;
            reduceMotion: boolean;
          };
          const groups = gsap.utils.toArray<HTMLElement>(".experience-group");
          const cards = gsap.utils.toArray<HTMLElement>(".experience-role-card");

          if (reduceMotion) {
            gsap.set([...groups, ...cards], { clearProps: "all" });
            return;
          }

          gsap.fromTo(
            ".experience-page__title",
            { y: 18, autoAlpha: 0 },
            { y: 0, autoAlpha: 1, duration: 0.7, ease: "power3.out" },
          );

          gsap.fromTo(
            ".experience-timeline__line",
            { scaleY: 0, transformOrigin: "top center" },
            {
              scaleY: 1,
              duration: desktop ? 1.8 : 1.2,
              ease: "power2.out",
              scrollTrigger: {
                trigger: ".experience-timeline",
                start: "top 72%",
                end: "bottom 78%",
                scrub: 1,
              },
            },
          );

          groups.forEach((group, index) => {
            gsap.fromTo(
              group,
              { y: 42 },
              {
                y: 0,
                duration: 0.75,
                ease: "power3.out",
                scrollTrigger: {
                  trigger: group,
                  start: "top 82%",
                  toggleActions: "play none none reverse",
                  refreshPriority: index,
                },
              },
            );
          });

          gsap.fromTo(
            cards,
            { y: 20 },
            {
              y: 0,
              duration: 0.6,
              stagger: 0.1,
              ease: "power2.out",
              scrollTrigger: {
                trigger: ".experience-timeline",
                start: "top 78%",
                toggleActions: "play none none reverse",
              },
            },
          );
        },
        page,
      );

      return () => media.revert();
    },
    { scope: page, dependencies: [activeTab], revertOnUpdate: true },
  );

  return (
    <main className="experience-page mx-auto w-[min(100%-2.5rem,1120px)] pb-12 pt-16 sm:pt-28" ref={page}>
      <div className="experience-page__title mb-5">
        <h1 className="font-heading text-[clamp(2.5rem,6vw,4.8rem)] font-semibold leading-none tracking-[-0.055em]">Experience</h1>
      </div>

      <div className="experience-tabs mb-6 inline-flex gap-1 rounded-full border border-slate/20 bg-rose-soft/50 p-1.5 sm:mb-8" role="tablist" aria-label="Experience categories">
        <button
          className={`experience-tab inline-flex min-w-0 cursor-pointer items-center justify-center gap-2 rounded-full border-0 px-4 py-3 text-sm font-bold transition duration-200 hover:-translate-y-px sm:min-w-44 ${activeTab === "full-time" ? "bg-navy text-blush-ivory" : "bg-transparent text-slate hover:text-navy"}`}
          id="full-time-tab"
          type="button"
          role="tab"
          aria-selected={activeTab === "full-time"}
          aria-controls="full-time-panel"
          onClick={() => setActiveTab("full-time")}
        >
          Full-time positions
          <span className="text-[0.7rem] font-normal opacity-65">02 roles</span>
        </button>
        <button
          className={`experience-tab inline-flex min-w-0 cursor-pointer items-center justify-center gap-2 rounded-full border-0 px-4 py-3 text-sm font-bold transition duration-200 hover:-translate-y-px sm:min-w-44 ${activeTab === "internship" ? "bg-navy text-blush-ivory" : "bg-transparent text-slate hover:text-navy"}`}
          id="internships-tab"
          type="button"
          role="tab"
          aria-selected={activeTab === "internship"}
          aria-controls="internships-panel"
          onClick={() => setActiveTab("internship")}
        >
          Internships
          <span className="text-[0.7rem] font-normal opacity-65">03 roles</span>
        </button>
      </div>

      <section
        className="experience-timeline relative grid gap-12 sm:gap-20"
        id={`${activeTab}-panel`}
        role="tabpanel"
        aria-labelledby={activeTab === "full-time" ? "full-time-tab" : "internships-tab"}
        aria-label="Career timeline"
      >
        <div className="experience-timeline__line absolute inset-y-4 left-5 w-px origin-top bg-slate/30 sm:left-[1.35rem]" aria-hidden="true" />
        {visibleExperienceGroups.map((group, groupIndex) => (
          <article className="experience-group relative grid grid-cols-[2.35rem_minmax(0,1fr)] gap-4 sm:grid-cols-[2.7rem_minmax(0,1fr)] sm:gap-14" key={group.company}>
            <div className={`relative z-10 grid size-[2.35rem] place-items-center rounded-full border border-navy/20 text-xs font-bold tracking-[0.08em] sm:mt-4 sm:size-[2.7rem] ${group.accent === "rose" ? "bg-rose text-navy" : group.accent === "blue" ? "bg-blue text-navy" : "bg-slate text-blush-ivory"}`} aria-hidden="true">
              <span>{String(groupIndex + 1).padStart(2, "0")}</span>
            </div>
            <div className="min-w-0">
              <div className="flex flex-col gap-4 pt-0.5 sm:flex-row sm:items-start sm:justify-between sm:gap-8">
                <div>
                  {group.label && (
                    <p className="m-0 text-xs font-bold uppercase tracking-[0.12em] text-slate">{group.label}</p>
                  )}
                  <h2 className="mt-1.5 font-heading text-[clamp(2rem,4vw,3.7rem)] font-semibold leading-none tracking-[-0.045em] max-[640px]:text-[clamp(1.6rem,8vw,2.2rem)]">{group.company}</h2>
                  {group.childCompany && (
                    <p className="mt-1.5 text-sm font-bold text-navy">↳ {group.childCompany}</p>
                  )}
                </div>
              </div>

              {group.relationship && (
                <p className="mt-4 max-w-xl text-xs italic leading-relaxed text-slate">{group.relationship}</p>
              )}

              {group.promotion && (
                <div className="my-5 inline-flex max-w-xl items-center gap-3 rounded-[0.85rem] border border-rose/50 bg-rose-soft/55 px-3.5 py-2.5 text-sm font-bold text-navy" aria-label="Promotion">
                  <span className="grid size-6 place-items-center rounded-full bg-rose" aria-hidden="true">↑</span>
                  <span>{group.promotion}</span>
                </div>
              )}

              <div className="mt-6 grid gap-4">
                {group.roles.map((role, roleIndex) => (
                  <div className="grid grid-cols-1 gap-1.5 sm:gap-4" key={`${role.role}-${role.period}`}>
                    <div className={`experience-role-card relative rounded-[0.85rem] border border-slate/20 p-4 shadow-[0_1rem_2rem_rgb(14_31_47_/_6%)] after:absolute after:right-0 after:top-0 after:size-5 after:bg-background after:[clip-path:polygon(0_0,100%_100%,0_100%)] sm:p-6 ${group.accent === "blue" ? "bg-blue/25" : group.accent === "slate" ? "bg-slate/20" : "bg-rose-soft/45"}`}>
                      <div className="flex items-start justify-between gap-4">
                        <p className="m-0 text-xs font-bold uppercase tracking-[0.12em] text-slate">{role.period}</p>
                        {activeTab === "full-time" && roleIndex === 0 && groupIndex === 0 && (
                          <span className="rounded-full bg-navy px-2.5 py-1 text-[0.68rem] font-bold uppercase tracking-[0.07em] text-blush-ivory">Current role</span>
                        )}
                      </div>
                      <div className="mt-2 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
                        <h3 className="m-0 font-heading text-[clamp(1.6rem,3vw,2.35rem)] font-semibold leading-tight tracking-[-0.035em] max-[640px]:text-[clamp(1.35rem,6vw,1.75rem)]">{role.role}</h3>
                        {"letter" in role && "letterLabel" in role && role.letter && role.letterLabel && !(activeTab === "full-time" && roleIndex === 0 && groupIndex === 0) && (
                          <RaisedIconButton
                            className="!w-14"
                            icon={<LetterIcon />}
                            label={role.letterLabel}
                            href={role.letter}
                            newTab
                            contrast="theme"
                            tone="rose-soft"
                          />
                        )}
                      </div>
                      <p className="mb-0 mt-1 text-sm text-slate">{role.location}</p>
                      <p className="mb-4 mt-0 text-xs font-bold uppercase tracking-[0.04em] text-slate">{role.employmentType} · {role.workMode}</p>
                      {role.highlights.length > 0 && (
                        <ul className="m-0 grid list-none gap-2.5 p-0">
                          {role.highlights.map((highlight) => <li className="relative pl-5 leading-relaxed text-slate max-[640px]:text-sm max-[640px]:leading-6 before:absolute before:left-0 before:top-[0.72em] before:size-1.5 before:-translate-y-1/2 before:rounded-full before:bg-rose before:content-['']" key={highlight}>{highlight}</li>)}
                        </ul>
                      )}
                      {"skills" in role && role.skills && (
                        <div className="mt-4 flex flex-wrap gap-1.5" aria-label="Skills used">
                          {role.skills.map((skill) => <span className="rounded-full border border-slate/20 px-2 py-1 text-[0.7rem] font-bold text-slate" key={skill}>{skill}</span>)}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </article>
        ))}
      </section>
    </main>
  );
}
