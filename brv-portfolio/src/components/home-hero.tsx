"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { portfolio } from "../data/portfolio";
import { RaisedIconButton } from "./raised-icon-button";

gsap.registerPlugin(useGSAP);

const actions = [
  { label: "Email", href: `mailto:${portfolio.identity.email}`, icon: "email", tone: "rose" as const },
  { label: "LinkedIn", href: portfolio.links.linkedin, icon: "linkedin", tone: "rose" as const },
  { label: "GitHub", href: portfolio.links.github, icon: "github", tone: "blue" as const },
  { label: "HackerRank", href: portfolio.links.hackerRank, icon: "hackerrank", tone: "rose" as const },
];

function ActionIcon({ name }: { name: string }) {
  const attrs = { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, className: "size-8", "aria-hidden": true as const };
  switch (name) {
    case "email": return <svg aria-hidden="true" focusable="false" viewBox="0 0 20 20" className="size-8" fill="var(--navy)"><path d="M17.5 4H3.49C2.66 4 2 4.67 2 5.5v9c0 .83.66 1.5 1.49 1.5H17.5c.83 0 1.5-.67 1.5-1.5v-9c0-.83-.67-1.5-1.5-1.5Zm.19 1.39c.33.33.15.67-.03.84L13.6 9.95l3.9 4.06c.12.14.2.36.06.51-.13.16-.43.15-.56.05l-4.37-3.73-2.14 1.95-2.13-1.95-4.37 3.73c-.13.1-.43.11-.56-.05-.14-.15-.06-.37.06-.51l3.9-4.06-4.06-3.72c-.18-.17-.36-.51-.03-.84s.67-.17.95.07l6.24 5.04 6.25-5.04c.28-.24.62-.4.95-.07Z"/></svg>;
    case "phone": return <svg {...attrs}><path d="M7 3H4a1 1 0 0 0-1 1c0 9.4 7.6 17 17 17a1 1 0 0 0 1-1v-3l-5-2-2 3a14 14 0 0 1-7-7l3-2-3-6Z"/></svg>;
    case "linkedin": return <svg aria-hidden="true" focusable="false" viewBox="0 0 512 512" className="size-8" fill="var(--navy)"><path fillRule="evenodd" clipRule="evenodd" d="M116.504 500.219V170.654H6.975v329.564h109.529zM61.751 125.674c38.183 0 61.968-25.328 61.968-56.953-.722-32.328-23.785-56.941-61.252-56.941C24.994 11.781.5 36.394.5 68.722c0 31.625 23.772 56.953 60.53 56.953h.721zM177.124 500.219s1.437-298.643 0-329.564H286.67v47.794h-.727c14.404-22.49 40.354-55.533 99.44-55.533 72.085 0 126.116 47.103 126.116 148.333v188.971H401.971V323.912c0-44.301-15.848-74.531-55.497-74.531-30.254 0-48.284 20.38-56.202 40.08-2.897 7.012-3.602 16.861-3.602 26.711v184.047H177.124z"/></svg>;
    case "github": return <svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" className="size-8" fill="var(--navy)"><path d="M12 2A10 10 0 0 0 8.84 21.5c.5.08.66-.23.66-.5v-1.69C6.73 19.91 6.14 18 6.14 18A2.69 2.69 0 0 0 5 16.5c-.91-.62.07-.6.07-.6a2.1 2.1 0 0 1 1.53 1 2.15 2.15 0 0 0 2.91.83 2.16 2.16 0 0 1 .63-1.34C8 16.17 5.62 15.31 5.62 11.5a3.87 3.87 0 0 1 1-2.71 3.58 3.58 0 0 1 .1-2.64s.84-.27 2.75 1a9.63 9.63 0 0 1 5 0c1.91-1.29 2.75-1 2.75-1a3.58 3.58 0 0 1 .1 2.64 3.87 3.87 0 0 1 1 2.71c0 3.82-2.34 4.66-4.57 4.91a2.39 2.39 0 0 1 .69 1.85V21c0 .27.16.59.67.5A10 10 0 0 0 12 2Z"/></svg>;
    case "hackerrank": return <svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" className="size-8" fill="var(--navy)"><path fillRule="evenodd" d="M0 0v24h24V0zm9.95 8.002h1.805c.061 0 .111.05.111.111v7.767c0 .061-.05.111-.11.111H9.95a.111.111 0 0 1-.111-.11v-2.87H7.894v2.87c0 .06-.05.11-.11.11H5.976a.11.11 0 0 1-.11-.11V8.112c0-.06.05-.11.11-.11h1.806c.061 0 .11.05.11.11v2.869H9.84v-2.87c0-.06.05-.11.11-.11zm2.999 0h5.778c.061 0 .111.05.111.11v7.767a.11.11 0 0 1-.11.112h-5.78a.11.11 0 0 1-.11-.11v-7.77c0-.06.05-.11.11-.11z"/></svg>;
    case "download": return <svg aria-hidden="true" focusable="false" viewBox="0 0 32 32" className="size-8" fill="var(--navy)"><path d="M0 16q0 2.912 1.824 5.088t4.576 2.752q.032 0 .032-.032v-.064t.032-.032q.544-1.344 1.344-2.176t2.208-1.184v-2.336q0-2.496 1.728-4.256t4.256-1.76 4.256 1.76 1.76 4.256v2.336q1.376.384 2.176 1.216t1.344 2.144l.096.288h.384q2.464 0 4.224-1.76t1.76-4.224v-2.016q0-2.464-1.76-4.224t-4.224-1.76q-.096 0-.32.032.32-1.152.32-2.048 0-3.296-2.368-5.632t-5.632-2.368q-2.88 0-5.056 1.824t-2.784 4.544q-1.152-.352-2.176-.352-3.296 0-5.664 2.336T0 14.016V16zm10.016 9.824q-.096.928.576 1.6l4 4q.576.576 1.408.576t1.408-.576l4-4q.672-.672.608-1.6-.064-.32-.16-.576-.224-.576-.736-.896t-1.12-.352h-1.984v-5.984q0-.832-.608-1.408t-1.408-.608-1.408.608-.576 1.408v5.984h-2.016q-.608 0-1.12.352t-.736.896q-.096.288-.128.576z"/></svg>;
    default: return <svg {...attrs}><path d="M12 3v12m-5-5 5 5 5-5M5 17v4h14v-4"/></svg>;
  }
}

export function HomeHero() {
  const hero = useRef<HTMLElement>(null);
  useGSAP(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.fromTo(".home-hero__action", { y: 14 }, {
      y: 0, duration: 0.45, ease: "power2.out", stagger: 0.08, delay: 0.25,
      clearProps: "transform",
    });
  }, { scope: hero });

  return (
    <section ref={hero} className="relative isolate -mx-5 grid min-h-svh w-screen grid-cols-1 items-end gap-8 overflow-hidden bg-navy px-6 pb-32 pt-32 text-blush-ivory sm:-mx-6 md:ml-[calc((min(100vw-2.5rem,1120px)-100vw)/2)] md:mr-0 md:grid-cols-[minmax(18rem,.9fr)_1.1fr] md:items-center md:gap-[clamp(2rem,6vw,6rem)] md:px-[max(7vw,calc((100vw-1120px)/2))] md:pb-24 md:pt-32" aria-labelledby="home-title">
      <div className="absolute inset-0 w-full bg-[linear-gradient(0deg,var(--navy)_8%,transparent_85%),url('/bhairavi-hero.png')] bg-cover bg-[position:35%_center] md:inset-y-0 md:right-auto md:w-[48%] md:bg-[linear-gradient(90deg,transparent_60%,var(--navy)_100%),url('/bhairavi-hero.png')] md:bg-[position:center_35%]" role="img" aria-label="Bhairavi in a thoughtful profile portrait" />
      <div className="relative z-10 md:col-start-2">
        <p className="eyebrow text-rose-soft">{portfolio.identity.designation} · Portfolio</p>
        <h1 id="home-title" className="mt-3 text-[clamp(4rem,18vw,7rem)] font-heading font-semibold leading-[.9] tracking-[-.065em] md:text-[clamp(4.5rem,10vw,9rem)]">{portfolio.identity.firstName}<br />{portfolio.identity.lastName}</h1>
        <p className="mt-6 text-[clamp(1.1rem,2.4vw,1.5rem)] text-rose-soft">{portfolio.identity.tagline}</p>
        <p className="mt-2 text-sm text-rose-soft">{portfolio.identity.location}</p>
        <div className="mt-7 flex flex-wrap gap-2.5" aria-label="Contact and profile links">
          {actions.map((action) => <RaisedIconButton key={action.label} label={action.label} href={action.href} icon={<ActionIcon name={action.icon} />} tone={action.tone} className="home-hero__action" />)}
          <RaisedIconButton label="Download résumé" href={portfolio.identity.resume} download icon={<ActionIcon name="download" />} tone="rose-soft" className="home-hero__action" />
        </div>
      </div>
      <a className="absolute bottom-0 left-1/2 z-20 flex size-24 -translate-x-1/2 translate-y-1/2 flex-col items-center gap-2 rounded-full bg-rose pt-3 text-center text-sm font-bold text-navy transition-colors hover:bg-blue" href="#explore-title" aria-label="Scroll down to explore the portfolio"><span>Scroll<br />down</span><span aria-hidden="true">↓</span></a>
    </section>
  );
}
