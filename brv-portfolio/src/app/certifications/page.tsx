"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

gsap.registerPlugin(useGSAP);

const certifications = [
  { title: "Cyber Security and Privacy", image: "/certifications/nptel-cyber-security.png", tone: "rose" },
  { title: "Public Speaking", image: "/certifications/nptel-public-speaking.png", tone: "blue" },
  { title: "Introduction to Front-End Development", image: "/certifications/meta-frontend.png", tone: "blue" },
  { title: "GitHub Copilot", image: "/certifications/github-copilot.png", tone: "rose" },
  { title: "Microsoft Certified: Power Platform Developer Associate", image: "/certifications/power-platform.png", tone: "blue" },
] as const;

type Certification = (typeof certifications)[number];

export default function CertificationsPage() {
  const root = useRef<HTMLElement>(null);
  const [selected, setSelected] = useState<Certification | null>(null);

  useGSAP(() => {
    const media = gsap.matchMedia();
    media.add({ reduceMotion: "(prefers-reduced-motion: reduce)" }, ({ conditions }) => {
      const cards = gsap.utils.toArray<HTMLElement>("[data-cert-card]");
      if (conditions?.reduceMotion) {
        gsap.set(cards, { autoAlpha: 1, x: 0, y: 0, rotation: 0, scale: 1 });
        return;
      }

      const archiveReveal = gsap.timeline({ defaults: { duration: 0.8, ease: "power3.out" } });
      archiveReveal.fromTo(
        cards,
        {
          autoAlpha: 0,
          x: (index) => (index % 2 === 0 ? -18 : 18),
          y: (index) => (index % 2 === 0 ? 30 : -24),
          rotation: (index) => (index % 2 === 0 ? -3 : 3),
          scale: 0.96,
        },
        { autoAlpha: 1, x: 0, y: 0, rotation: 0, scale: 1, stagger: 0.12 },
      );
    });
    return () => media.revert();
  }, { scope: root });

  return (
    <main ref={root} className="min-h-screen bg-background text-foreground">
      <section className="mx-auto w-[min(100%-1.5rem,1240px)] pb-16 pt-16 sm:w-[min(100%-2.5rem,1240px)] sm:pb-24 sm:pt-28">
        <div className="mb-10 max-w-2xl sm:mb-14">
          <h1 className="font-heading text-[clamp(2.5rem,6vw,4.8rem)] font-semibold leading-none tracking-[-0.055em]">Certifications</h1>
        </div>

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {certifications.map((certificate) => (
            <article key={certificate.title} data-cert-card className="group overflow-hidden rounded-[1.5rem] border border-slate/15 bg-background/75 p-2 shadow-[0_1.25rem_3.5rem_color-mix(in_srgb,var(--navy)_8%,transparent)]">
              <button type="button" className="block w-full cursor-zoom-in text-left" onClick={() => setSelected(certificate)} aria-label={`Open ${certificate.title} certificate`}>
                <div className={`relative aspect-[1.55] overflow-hidden rounded-[1.1rem] ${certificate.tone === "rose" ? "bg-rose-soft/35" : "bg-blue/20"}`}>
                  <Image src={certificate.image} alt={`${certificate.title} certificate issued to Bhairavi Gawas`} fill sizes="(min-width: 1280px) 50vw, (min-width: 768px) 66vw, 100vw" className="object-contain transition-transform duration-500 group-hover:scale-[1.025]" />
                  <span className="pointer-events-none absolute inset-y-0 left-0 w-1/3 -translate-x-[180%] skew-x-[-18deg] bg-gradient-to-r from-transparent via-blush-ivory/55 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-[440%]" aria-hidden="true" />
                </div>
              </button>
            </article>
          ))}
        </div>
      </section>

      {selected && <div className="fixed inset-0 z-[200] grid place-items-center bg-navy/75 p-4 backdrop-blur-sm" role="dialog" aria-modal="true" aria-label={`${selected.title} certificate preview`}><button type="button" className="absolute inset-0 cursor-default" onClick={() => setSelected(null)} aria-label="Close certificate preview" /><div className="relative z-10 w-full max-w-5xl rounded-[1.25rem] bg-background p-3 shadow-2xl shadow-navy/40 sm:p-5"><button type="button" onClick={() => setSelected(null)} className="absolute right-3 top-3 z-10 grid size-10 place-items-center rounded-full border border-slate/25 bg-background/90 text-2xl leading-none text-slate hover:border-rose hover:text-navy" aria-label="Close certificate preview">×</button><div className="relative aspect-[1.55] overflow-hidden rounded-[0.8rem] bg-rose-soft/20"><Image src={selected.image} alt={`${selected.title} certificate enlarged`} fill sizes="100vw" className="object-contain" /></div></div></div>}
    </main>
  );
}
