"use client";

import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { useRef, useState, type ReactNode } from "react";
import { usePageTransition } from "./page-transition-provider";

gsap.registerPlugin(useGSAP);

const colorTokens = ["--rose", "--rose-soft", "--blue", "--slate", "--navy"];

const introIcons = [
  {
    name: "laptop",
    foreground: "var(--slate)",
    position:
      "left-[8%] top-[20%] max-[640px]:left-[8%] max-[640px]:top-[14%]",
  },
  {
    name: "headphones",
    foreground: "var(--rose)",
    position:
      "right-[8%] top-[18%] max-[640px]:right-[8%] max-[640px]:top-[14%]",
  },
  {
    name: "microchip",
    foreground: "var(--blue)",
    position:
      "left-[19%] top-[37%] max-[640px]:left-[10%] max-[640px]:top-[31%]",
  },
  {
    name: "smartphone",
    foreground: "var(--navy)",
    position:
      "right-[18%] top-[36%] max-[640px]:right-[10%] max-[640px]:top-[31%]",
  },
  {
    name: "code",
    foreground: "var(--slate)",
    position:
      "left-[6%] top-[53%] max-[640px]:left-[6%] max-[640px]:top-[52%]",
  },
  {
    name: "mouse",
    foreground: "var(--rose)",
    position:
      "right-[6%] top-[57%] max-[640px]:right-[6%] max-[640px]:top-[55%]",
  },
  {
    name: "lightbulb",
    foreground: "var(--blue)",
    position:
      "left-[17%] top-[76%] max-[640px]:left-[12%] max-[640px]:top-[74%]",
  },
  {
    name: "keyboard",
    foreground: "var(--navy)",
    position:
      "left-[38%] top-[86%] max-[640px]:left-[29%] max-[640px]:top-[88%]",
  },
  {
    name: "coffee",
    foreground: "var(--slate)",
    position:
      "right-[17%] top-[78%] max-[640px]:right-[12%] max-[640px]:top-[75%]",
  },
];

function IntroIcon({ name }: { name: string }) {
  const common = {
    "aria-hidden": true as const,
    className: "h-full w-full",
    fill: "none",
    stroke: "currentColor",
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    strokeWidth: 1.6,
    viewBox: "0 0 24 24",
  };

  switch (name) {
    case "laptop":
      return (
        <svg {...common}>
          <rect x="4" y="4" width="16" height="12" rx="1.5" />
          <path d="M2.5 19h19l-1.5-3H4l-1.5 3Z" />
        </svg>
      );
    case "headphones":
      return (
        <svg {...common}>
          <path d="M4 13v-1a8 8 0 0 1 16 0v1" />
          <rect x="3" y="12" width="4" height="7" rx="2" />
          <rect x="17" y="12" width="4" height="7" rx="2" />
          <path d="M17 19a4 4 0 0 1-4 3h-1" />
        </svg>
      );
    case "mouse":
      return (
        <svg {...common}>
          <rect x="6" y="2.5" width="12" height="19" rx="6" />
          <path d="M12 3v5m-6 1h12" />
        </svg>
      );
    case "keyboard":
      return (
        <svg {...common}>
          <rect x="2.5" y="6" width="19" height="12" rx="2" />
          <path d="M6 10h.01M9 10h.01M12 10h.01M15 10h.01M18 10h.01M6 13h.01M9 13h.01m3 0h.01m3 0h.01m-8 3h7" />
        </svg>
      );
    case "microchip":
      return (
        <svg {...common}>
          <rect x="7" y="7" width="10" height="10" rx="2" />
          <path d="M9 2v5m6-5v5m-6 10v5m6-5v5M2 9h5m-5 6h5m10-6h5m-5 6h5M10 10h4v4h-4z" />
        </svg>
      );
    case "smartphone":
      return (
        <svg {...common}>
          <rect x="6" y="2.5" width="12" height="19" rx="2" />
          <path d="M10 5h4m-3 13h2" />
        </svg>
      );
    case "lightbulb":
      return (
        <svg {...common}>
          <path d="M9 18h6m-5 3h4m-4-6a7 7 0 1 1 4 0c-.7.5-1 1.1-1 2h-2c0-.9-.3-1.5-1-2Z" />
          <path d="M12 6v3m-4 0 2 2m6-2-2 2" />
        </svg>
      );
    case "coffee":
      return (
        <svg {...common}>
          <path d="M5 9h12v8a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4V9Zm12 2h2a2 2 0 0 1 0 4h-2M8 5c0-1 1-1 1-2m4 2c0-1 1-1 1-2" />
        </svg>
      );
    default:
      return (
        <svg {...common}>
          <path d="m8 6-5 6 5 6m8-12 5 6-5 6m-2-14-4 16" />
        </svg>
      );
  }
}

function NameWord({ word }: { word: string }) {
  return (
    <span className="name-intro__word inline-flex whitespace-nowrap" aria-hidden="true">
      {Array.from(word).map((letter, index) => (
        <span className="name-intro__letter inline-block text-rose" key={`${letter}-${index}`}>
          {letter}
        </span>
      ))}
    </span>
  );
}

export function NameIntro({ children }: { children: ReactNode }) {
  const overlay = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);
  const { playOpeningTransition } = usePageTransition();

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        setVisible(false);
        return;
      }

      const letters = gsap.utils.toArray<HTMLElement>(
        ".name-intro__letter",
        overlay.current,
      );
      const rootStyle = getComputedStyle(document.documentElement);
      const colorCycle = colorTokens.map((token) =>
        rootStyle.getPropertyValue(token).trim(),
      );
      // Start each following letter as the previous letter begins its second color.
      const letterStep = 0.2;
      const entranceDuration = 0.2;
      const colorDuration = 0.14;
      const timeline = gsap.timeline({
        onComplete: () => {
          void playOpeningTransition(() => setVisible(false));
        },
      });

      letters.forEach((letter, index) => {
        const start = index * letterStep;

        timeline.fromTo(
          letter,
          { y: 28, scale: 0.88, autoAlpha: 0, color: colorCycle[0] },
          {
            y: 0,
            scale: 1,
            autoAlpha: 1,
            duration: entranceDuration,
            ease: "back.out(1.15)",
            clearProps: "transform,opacity,visibility",
          },
          start,
        );

        colorCycle.slice(1).forEach((color, colorIndex) => {
          timeline.to(
            letter,
            {
              color,
              duration: colorDuration,
              ease: "power1.inOut",
            },
            start + entranceDuration + colorIndex * colorDuration,
          );
        });
      });

      timeline.fromTo(
        ".name-intro__role",
        { y: 14, autoAlpha: 0 },
        {
          y: 0,
          autoAlpha: 1,
          duration: 0.55,
          ease: "power2.out",
          clearProps: "transform,opacity,visibility",
        },
      );

      timeline.fromTo(
        ".name-intro__icon",
        { y: 12, scale: 0.72, rotation: -8, autoAlpha: 0 },
        {
          y: 0,
          scale: 1,
          rotation: 0,
          autoAlpha: 1,
          duration: 0.45,
          ease: "back.out(1.2)",
          stagger: 0.1,
          clearProps: "transform,visibility",
        },
      );

      timeline.fromTo(
        ".name-intro__accent-line",
        { autoAlpha: 0 },
        {
          autoAlpha: 1,
          duration: 0.8,
          ease: "power1.out",
          stagger: 0.1,
          clearProps: "visibility",
        },
      );

      // Keep the finished name, designation, badges, and accent strokes visible together.
      timeline.to({}, { duration: 1.1 });
    },
    { scope: overlay },
  );

  return (
    <>
      <div className="site-stage" inert={visible || undefined}>
        {children}
      </div>
      {visible && (
        <div
          className="name-intro fixed inset-0 z-[1000] grid place-items-center overflow-hidden bg-blush-ivory text-navy"
          ref={overlay}
        >
          <div className="pointer-events-none absolute inset-0" aria-hidden="true">
            {introIcons.map((icon) => (
              <span
                className={`name-intro__icon absolute ${icon.position} grid size-[clamp(3.25rem,7vw,5.5rem)] -translate-x-1/2 -translate-y-1/2 place-items-center opacity-0`}
                key={icon.name}
                style={{ color: icon.foreground }}
              >
                <IntroIcon name={icon.name} />
              </span>
            ))}
          </div>
          <div className="relative z-10 flex w-[calc(100%-2rem)] max-w-[1360px] flex-col items-center">
            <h1
              className="name-intro__title m-0 flex w-full flex-wrap items-baseline justify-center gap-x-[0.22em] gap-y-[0.04em] text-center font-heading text-[clamp(4rem,13vw,12rem)] font-semibold leading-[0.95] tracking-[-0.06em] max-[640px]:flex-col max-[640px]:items-center max-[640px]:gap-0 max-[640px]:text-[clamp(4.25rem,19vw,6rem)]"
              aria-label="Bhairavi Gawas"
            >
              <NameWord word="Bhairavi" />
              <NameWord word="Gawas" />
            </h1>
            <p className="name-intro__role mt-[clamp(1.1rem,3vw,2rem)] mb-0 text-center font-body text-[clamp(1rem,2.5vw,1.45rem)] font-bold tracking-[0.08em] text-slate uppercase">
              Software Developer
            </p>
            <div
              className="name-intro__accents mt-[1.3rem] flex w-[min(52rem,86vw)] justify-center gap-[0.45rem]"
              aria-hidden="true"
            >
              <span className="name-intro__accent-line h-2 flex-1 rounded-full bg-rose opacity-0" />
              <span className="name-intro__accent-line h-2 flex-1 rounded-full bg-rose-soft opacity-0" />
              <span className="name-intro__accent-line h-2 flex-1 rounded-full bg-blue opacity-0" />
              <span className="name-intro__accent-line h-2 flex-1 rounded-full bg-slate opacity-0" />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
