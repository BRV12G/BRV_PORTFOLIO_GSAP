"use client";

import { useRef, type MouseEventHandler, type ReactNode } from "react";
import { gsap } from "gsap";

type RaisedButtonProps = {
  children: ReactNode;
  href?: string;
  className?: string;
  disabled?: boolean;
  label?: string;
  onClick?: MouseEventHandler<HTMLAnchorElement | HTMLButtonElement>;
  type?: "button" | "submit" | "reset";
  tone?: "navy" | "blue" | "rose" | "ivory";
};

export function RaisedButton({ children, href, className = "", disabled = false, label, onClick, type = "button", tone = "navy" }: RaisedButtonProps) {
  const face = useRef<HTMLSpanElement>(null);
  const faceClass = tone === "blue" ? "bg-blue hover:bg-rose" : tone === "rose" ? "bg-rose hover:bg-blue" : tone === "ivory" ? "bg-blush-ivory hover:bg-rose" : "bg-navy hover:bg-slate";
  const textClass = tone === "navy" ? "text-blush-ivory" : "text-navy";

  const press = (pressed: boolean) => {
    if (!face.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.to(face.current, {
      y: pressed ? 0 : -5,
      boxShadow: pressed ? "0px 0px 0px 0px transparent" : "0px 5px 0px -2px var(--navy)",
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

  const content = <span ref={face} className={`inline-flex min-h-12 items-center justify-center rounded-full border-2 border-navy/80 px-5 text-sm font-bold shadow-[0_5px_0_-2px_var(--navy)] transition-colors ${faceClass} ${textClass}`}>{children}</span>;
  const classes = `group inline-flex cursor-pointer rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue disabled:cursor-wait disabled:opacity-60 ${className}`;

  if (href) {
    return <a href={href} className={classes} aria-label={label} onClick={onClick as MouseEventHandler<HTMLAnchorElement>} {...interaction}>{content}</a>;
  }

  return <button type={type} disabled={disabled} className={classes} aria-label={label} onClick={onClick as MouseEventHandler<HTMLButtonElement>} {...interaction}>{content}</button>;
}
