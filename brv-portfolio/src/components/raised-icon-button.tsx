"use client";

import { useRef, type MouseEvent, type ReactNode } from "react";
import { gsap } from "gsap";

type RaisedIconButtonProps = {
  label: string;
  icon: ReactNode;
  href?: string;
  download?: boolean;
  onClick?: (event: MouseEvent<HTMLElement>) => void;
  className?: string;
  tone?: "rose" | "blue" | "rose-soft";
  showLabel?: boolean;
  newTab?: boolean;
  contrast?: "light" | "theme";
};

export function RaisedIconButton({ label, icon, href, download, onClick, className = "", tone = "rose", showLabel = false, newTab = false, contrast = "light" }: RaisedIconButtonProps) {
  const face = useRef<HTMLSpanElement>(null);
  const textClass = contrast === "theme" ? "text-foreground" : "text-blush-ivory";
  const borderClass = contrast === "theme" ? "border-foreground/70" : "border-blush-ivory";
  const shadowClass = contrast === "theme" ? "shadow-[0_5px_0_-2px_var(--foreground)]" : "shadow-[0_5px_0_-2px_var(--blush-ivory)]";
  const shadowColor = contrast === "theme" ? "var(--foreground)" : "var(--blush-ivory)";
  const classes = `group relative flex w-[5.25rem] shrink-0 cursor-pointer flex-col items-center pt-0.5 text-xs font-bold ${textClass} focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue ${className}`;
  const press = (pressed: boolean) => {
    if (!face.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.to(face.current, {
      y: pressed ? 0 : -6,
      boxShadow: pressed ? "0px 0px 0px 0px transparent" : `0px 5px 0px -2px ${shadowColor}`,
      duration: 0.2,
      ease: "power2.out",
      overwrite: "auto",
    });
  };
  const interaction = {
    onPointerEnter: () => press(true),
    onPointerLeave: () => press(false),
    onFocus: () => press(true),
    onBlur: () => press(false),
  };
  const faceStyle = tone === "blue" ? "bg-blue" : tone === "rose-soft" ? "bg-rose-soft" : "bg-rose";
  const iconFace = <span ref={face} className={`relative z-10 grid size-[3.5rem] -translate-y-1.5 place-items-center rounded-full border-2 ${borderClass} text-navy ${shadowClass} ${faceStyle}`}>{icon}</span>;
  const contents = showLabel ? <>{iconFace}<span className="whitespace-nowrap">{label}</span></> : iconFace;

  if (href) {
    const external = href.startsWith("https://") || href.startsWith("http://");
    const target = newTab || external ? "_blank" : undefined;
    return <a className={classes} href={href} download={download} target={target} rel={target ? "noreferrer" : undefined} aria-label={label} title={label} onClick={onClick} {...interaction}>{contents}</a>;
  }
  return <button className={classes} type="button" aria-label={label} title={label} onClick={onClick} {...interaction}>{contents}</button>;
}
