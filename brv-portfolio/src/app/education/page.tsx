"use client";

import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";
import { portfolio } from "../../data/portfolio";

gsap.registerPlugin(ScrollTrigger);

type TimelineEntry = {
  eyebrow: string;
  title: string;
  institution: string;
  result: string;
  period: string;
  marker: string;
  tone: "navy" | "rose" | "blue";
};

const degree = portfolio.education[0];
const higherSecondary = portfolio.education[1];
const secondary = portfolio.education[2];

const timelineEntries: TimelineEntry[] = [
  {
    eyebrow: "10th Standard",
    title: secondary?.qualification ?? "Secondary School",
    institution: secondary?.institution ?? "School details pending",
    result: secondary?.result ?? "Result pending",
    period: secondary?.period ?? "Period pending",
    marker: "10",
    tone: "navy",
  },
  {
    eyebrow: "12th Standard",
    title: higherSecondary?.qualification ?? "Higher Secondary",
    institution: higherSecondary?.institution ?? "School details pending",
    result: higherSecondary?.result ?? "Result pending",
    period: higherSecondary?.period ?? "Period pending",
    marker: "12",
    tone: "rose",
  },
  {
    eyebrow: "Undergraduate",
    title: degree?.qualification ?? "Bachelor of Engineering",
    institution: degree?.institution ?? "Education details pending",
    result: degree?.result ?? "Result pending",
    period: degree?.period ?? "Period pending",
    marker: "BE",
    tone: "blue",
  },
];

function TimelineCard({ entry, index }: { entry: TimelineEntry; index: number }) {
  const toneClasses = {
    navy: "border-navy/20 bg-slate text-blush-ivory",
    rose: "border-rose/30 bg-rose-soft text-navy",
    blue: "border-blue/40 bg-blue text-navy",
  }[entry.tone];

  return (
    <article
      className={`education-timeline-card absolute w-[calc(100%-8.5rem)] max-w-[60rem] rounded-[1.5rem] border p-4 shadow-[0_1.5rem_3rem_rgba(14,31,47,0.12)] opacity-0 max-[640px]:left-14 max-[640px]:w-[calc(100%-4.5rem)] max-[640px]:p-4 min-[641px]:w-[48%] min-[641px]:p-5 ${index % 2 === 0 ? "min-[641px]:left-[56%]" : "min-[641px]:right-[56%]"} ${toneClasses}`}
      data-timeline-card={index}
      style={{ top: `${index * 32}%` }}
    >
      <div className="flex items-start justify-between">
        <h2 className="max-w-[17ch] font-heading text-[clamp(1.35rem,2.4vw,2.25rem)] font-semibold leading-[1] tracking-[-0.05em]">
          {entry.title}
        </h2>
        <span className="shrink-0 pt-1 text-[0.68rem] font-bold uppercase tracking-[0.16em] opacity-70">0{index + 1}</span>
      </div>

      <div className="mt-2 grid gap-1 text-sm leading-[1.35] opacity-90">
        <p className="m-0">{entry.institution}</p>
        <p className="m-0 opacity-70">{entry.result}</p>
        <p className="m-0 opacity-70">{entry.period}</p>
      </div>
    </article>
  );
}

export default function EducationPage() {
  const section = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const railFill = useRef<HTMLDivElement>(null);
  const lockRef = useRef(false);

  useEffect(() => {
    lockRef.current = false;
    document.documentElement.classList.remove("overflow-hidden");
    document.body.classList.remove("overflow-hidden");
    window.scrollTo({ top: 0, behavior: "auto" });

    let nudgeActive = true;
    const nudgePosition = { value: 48 };
    window.scrollTo({ top: nudgePosition.value, behavior: "auto" });
    const stopNudge = () => {
      if (!nudgeActive) return;
      nudgeActive = false;
      nudge.kill();
      window.scrollTo({ top: 0, behavior: "auto" });
    };
    const nudge = gsap
      .to(nudgePosition, {
        value: 0,
        duration: 0.85,
        delay: 0.15,
        ease: "power3.out",
        onUpdate: () => window.scrollTo({ top: nudgePosition.value, behavior: "auto" }),
        onComplete: () => {
          nudgeActive = false;
        },
      });
    const onScrollIntent = () => stopNudge();
    window.addEventListener("wheel", onScrollIntent, { passive: true });
    window.addEventListener("touchstart", onScrollIntent, { passive: true });
    window.addEventListener("keydown", onScrollIntent);

    const refreshFrame = window.requestAnimationFrame(() => ScrollTrigger.refresh());

    return () => {
      nudge.kill();
      window.removeEventListener("wheel", onScrollIntent);
      window.removeEventListener("touchstart", onScrollIntent);
      window.removeEventListener("keydown", onScrollIntent);
      window.cancelAnimationFrame(refreshFrame);
      document.documentElement.classList.remove("overflow-hidden");
      document.body.classList.remove("overflow-hidden");
      ScrollTrigger.getById("education-timeline")?.kill();
    };
  }, []);

  useGSAP(
    () => {
      const cards = gsap.utils.toArray<HTMLElement>("[data-timeline-card]", section.current);
      if (!section.current || !stage.current || !railFill.current || cards.length !== 3) return;

      const lockPage = () => {
        if (lockRef.current) return;
        lockRef.current = true;
        document.documentElement.classList.add("overflow-hidden");
        document.body.classList.add("overflow-hidden");
      };

      const unlockPage = () => {
        document.documentElement.classList.remove("overflow-hidden");
        document.body.classList.remove("overflow-hidden");
      };

      const onLockedWheel = (event: WheelEvent) => {
        if (lockRef.current) event.preventDefault();
      };
      const onLockedTouch = (event: TouchEvent) => {
        if (lockRef.current) event.preventDefault();
      };
      const onLockedKey = (event: KeyboardEvent) => {
        if (!lockRef.current) return;
        if (["ArrowUp", "ArrowDown", "PageUp", "PageDown", "Home", "End", " "].includes(event.key)) {
          event.preventDefault();
        }
      };

      window.addEventListener("wheel", onLockedWheel, { passive: false });
      window.addEventListener("touchmove", onLockedTouch, { passive: false });
      window.addEventListener("keydown", onLockedKey, { passive: false });

      gsap.set(railFill.current, { scaleY: 0, transformOrigin: "top center" });
      gsap.set(cards, { autoAlpha: 0, y: 28, scale: 0.96 });

      const media = gsap.matchMedia();
      media.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(railFill.current, { scaleY: 1 });
        gsap.set(cards, { autoAlpha: 1, y: 0, scale: 1 });
      });

      media.add("(prefers-reduced-motion: no-preference)", () => {
        const timeline = gsap.timeline({
          defaults: { ease: "power2.out" },
          scrollTrigger: {
            id: "education-timeline",
            trigger: section.current,
            start: "top top",
            end: "bottom bottom",
            pin: stage.current,
            scrub: 0.8,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              if (self.progress >= 0.995) lockPage();
            },
          },
        });

        timeline
          .to(railFill.current, { scaleY: 1, duration: 3, ease: "none" }, 0)
          .to(cards[0], { autoAlpha: 1, y: 0, scale: 1, duration: 0.45 }, 0.15)
          .to(cards[1], { autoAlpha: 1, y: 0, scale: 1, duration: 0.45 }, 1.15)
          .to(cards[2], { autoAlpha: 1, y: 0, scale: 1, duration: 0.45 }, 2.15);

        return () => timeline.kill();
      });

      return () => {
        unlockPage();
        window.removeEventListener("wheel", onLockedWheel);
        window.removeEventListener("touchmove", onLockedTouch);
        window.removeEventListener("keydown", onLockedKey);
        media.revert();
      };
    },
    { scope: section },
  );

  return (
    <main className="relative h-[360vh] overflow-clip" ref={section}>
      <div className="relative mx-auto h-screen min-h-[42rem] w-[calc(100%_-_2.5rem)] py-12 pt-[clamp(7rem,12vh,8.5rem)] max-[640px]:min-h-[44rem] max-[640px]:w-[calc(100%_-_1.5rem)] max-[640px]:pt-20 min-[921px]:max-w-[1120px]" ref={stage}>
        <div className="relative z-10 max-w-3xl">
          <p className="eyebrow">Chapter 04 · Education</p>
          <h1 className="mt-2 max-w-[9ch] font-heading text-[clamp(2.5rem,5.8vw,5rem)] font-semibold leading-[0.95] tracking-[-0.06em]">Where the work began.</h1>
        </div>

        <div className="absolute inset-x-0 bottom-8 top-[18%]" aria-label="Education timeline">
          <div className="absolute bottom-0 left-1/2 top-0 w-px -translate-x-1/2 bg-slate/20 max-[640px]:left-6 max-[640px]:translate-x-0">
            <div className="absolute inset-x-0 top-0 h-full origin-top scale-y-0 bg-slate" ref={railFill} />
          </div>
          {timelineEntries.map((entry, index) => (
            <div
              className="absolute left-1/2 z-10 flex size-5 -translate-x-1/2 items-center justify-center rounded-full border-4 border-blush-ivory bg-slate shadow-[0_0_0_0.35rem_rgba(38,66,90,0.12)] max-[640px]:left-6 max-[640px]:translate-x-[-50%]"
              key={entry.eyebrow}
              style={{ top: `${index * 32}%` }}
            >
              <span className="size-1.5 rounded-full bg-blush-ivory" />
            </div>
          ))}
          {timelineEntries.map((entry, index) => (
            <TimelineCard entry={entry} index={index} key={`${entry.eyebrow}-card`} />
          ))}
        </div>

      </div>
    </main>
  );
}
