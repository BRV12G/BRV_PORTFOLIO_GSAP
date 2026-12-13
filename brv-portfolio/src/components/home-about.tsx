"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const aboutParagraphs = [
  [
    { text: "I'm a Software Developer with a Bachelor's degree in Computer Engineering and hands-on experience in building scalable web applications and intuitive digital solutions. I enjoy working across the full stack, transforming ideas into functional, user-centric applications using technologies like " },
    { text: "React, Next.js, Node.js, NestJS, Python", className: "font-bold text-rose" },
    { text: ", and " },
    { text: "PostgreSQL", className: "font-bold text-blue" },
    { text: "." },
  ],
  [
    { text: "Throughout my professional journey, I've worked on diverse projects involving full-stack development, AI-powered applications, backend engineering, and database management. Beyond coding, I bring strong collaboration skills, having worked across cross-functional teams." },
  ],
  [
    { text: "I'm driven by curiosity, continuous learning, and the excitement of solving real-world problems through technology. I believe in writing clean, efficient code and contributing to products that make a meaningful difference." },
  ],
] as const;

function TypedParagraph({ segments, className = "" }: { segments: readonly { text: string; className?: string }[]; className?: string }) {
  const fullText = segments.map((segment) => segment.text).join("");

  return (
    <p data-typing-paragraph className={className}>
      <span className="sr-only">{fullText}</span>
      <span aria-hidden="true">
        {segments.map((segment, segmentIndex) => (
          <span key={`${segment.text}-${segmentIndex}`} className={segment.className}>
            {Array.from(segment.text).map((character, characterIndex) => (
              <span key={`${segmentIndex}-${characterIndex}`} data-typing-char>{character}</span>
            ))}
          </span>
        ))}
      </span>
    </p>
  );
}

export function HomeAbout() {
  const section = useRef<HTMLElement>(null);

  useGSAP(() => {
    const media = gsap.matchMedia();

    media.add({ reduceMotion: "(prefers-reduced-motion: reduce)" }, ({ conditions }) => {
      const content = gsap.utils.toArray<HTMLElement>("[data-about-content]");

      if (conditions?.reduceMotion) {
        gsap.set("[data-typing-char]", { autoAlpha: 1 });
        gsap.set(content, { autoAlpha: 1, y: 0 });
        return;
      }

      const typingCharacters = gsap.utils.toArray<HTMLElement>("[data-typing-char]");
      gsap.set(typingCharacters, { autoAlpha: 0 });
      const typingTimeline = gsap.timeline({
        scrollTrigger: {
          trigger: section.current,
          start: "top 90%",
          once: true,
        },
      });
      typingTimeline.to(typingCharacters, { autoAlpha: 1, duration: 0.018, ease: "none", stagger: 0.018 });

      gsap.fromTo(
        content,
        { autoAlpha: 0, y: 36 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.75,
          ease: "power3.out",
          stagger: 0.12,
          scrollTrigger: {
            trigger: section.current,
            start: "top 72%",
            toggleActions: "play none none reverse",
          },
        },
      );
    });

    return () => media.revert();
  }, { scope: section });

  return (
    <section
      ref={section}
      id="about"
      className="relative z-10 -mx-5 -mt-[12vh] rounded-t-[1.5rem] border-t border-slate/20 bg-background px-5 pb-12 pt-10 text-foreground shadow-[0_-1.5rem_4rem_color-mix(in_srgb,var(--navy)_14%,transparent)] sm:-mx-6 sm:px-8 sm:pb-16 sm:pt-14 md:-mt-[10vh] md:px-10 lg:px-16"
      aria-labelledby="about-title"
    >
      <div className="mx-auto w-full max-w-[1120px]">
        <div data-about-content className="flex flex-wrap items-end justify-between gap-4 border-b border-slate/20 pb-5 sm:pb-7">
          <div>
            <h2 id="about-title" className="font-heading text-[clamp(2.5rem,6vw,4.8rem)] font-semibold leading-none tracking-[-0.055em] text-navy">About me</h2>
          </div>
          <span className="mb-1 h-2 w-20 rounded-full bg-gradient-to-r from-rose via-rose-soft to-blue sm:w-32" aria-hidden="true" />
        </div>

        <div className="mt-7 max-w-5xl space-y-5 text-sm leading-6 text-slate/85 sm:text-base sm:leading-7 md:mt-9">
          <TypedParagraph segments={aboutParagraphs[0]} className="sm:text-xl sm:leading-8" />
          <TypedParagraph segments={aboutParagraphs[1]} />
          <TypedParagraph segments={aboutParagraphs[2]} />
        </div>
      </div>
    </section>
  );
}
