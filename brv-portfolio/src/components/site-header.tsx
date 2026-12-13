"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { useTheme } from "./theme-provider";
import { RaisedButton } from "./raised-button";

type IconName =
  | "home"
  | "projects"
  | "experience"
  | "certifications"
  | "education";

const navigationItems: { label: string; href: string; icon: IconName }[] = [
  { label: "Home", href: "/", icon: "home" },
  { label: "Projects", href: "/projects", icon: "projects" },
  { label: "Experience", href: "/experience", icon: "experience" },
  { label: "Certifications", href: "/certifications", icon: "certifications" },
  { label: "Education", href: "/education", icon: "education" },
];

function NavigationIcon({ name }: { name: IconName }) {
  const common = {
    "aria-hidden": true as const,
    fill: "none",
    stroke: "currentColor",
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    strokeWidth: 1.7,
    viewBox: "0 0 24 24",
  };

  switch (name) {
    case "home":
      return <svg {...common}><path d="m3 10 9-7 9 7" /><path d="M5 9v12h14V9M9 21v-7h6v7" /></svg>;
    case "projects":
      return <svg {...common}><rect x="3" y="4" width="18" height="16" rx="2" /><path d="M3 9h18M8 4v5" /></svg>;
    case "experience":
      return <svg {...common}><rect x="3" y="7" width="18" height="14" rx="2" /><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 12h18M10 12v2h4v-2" /></svg>;
    case "certifications":
      return <svg {...common}><circle cx="12" cy="9" r="6" /><path d="m8.5 14-1 7 4.5-2.5 4.5 2.5-1-7" /><path d="m10 9 1.3 1.3L14.5 7" /></svg>;
    case "education":
      return <svg {...common}><path d="m2.5 8 9.5-5 9.5 5-9.5 5-9.5-5Z" /><path d="M6 10v5c3.5 3 8.5 3 12 0v-5M21.5 8v6" /></svg>;
  }
}

function ThemeIcon({ isDark }: { isDark: boolean }) {
  return isDark ? (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
    </svg>
  ) : (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20.5 15.3A8.5 8.5 0 0 1 8.7 3.5 8.5 8.5 0 1 0 20.5 15.3Z" />
    </svg>
  );
}

export function SiteHeader() {
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);

  function isActive(href: string) {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  }

  return (
    <header className="site-header-wrap site-header-wrap--fixed max-[640px]:!px-2 max-[640px]:!pt-2">
      <div className="site-header max-[640px]:!relative max-[640px]:!min-h-0 max-[640px]:!grid-cols-[auto_1fr] max-[640px]:!gap-2 max-[640px]:!p-1 max-[640px]:!rounded-full">
        <Link className="site-brand" href="/" aria-label="BRV home">
          <span className="site-brand__mark max-[640px]:!size-10">BRV</span>
        </Link>

        <nav className={`site-nav max-[920px]:!justify-start max-[920px]:!overflow-x-auto ${mobileOpen ? "max-[640px]:!absolute max-[640px]:!z-20 max-[640px]:!top-[calc(100%+0.5rem)] max-[640px]:!right-0 max-[640px]:!left-0 max-[640px]:!flex max-[640px]:!flex-col max-[640px]:!items-stretch max-[640px]:!justify-start max-[640px]:!gap-1 max-[640px]:!p-2 max-[640px]:!rounded-[1.2rem] max-[640px]:!border max-[640px]:!border-slate/20 max-[640px]:!bg-background/95 max-[640px]:!shadow-2xl max-[640px]:!backdrop-blur-md" : "max-[640px]:!hidden"}`} aria-label="Main navigation">
          {navigationItems.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.label}
                href={item.href}
                className={`site-nav__link max-[640px]:!w-full max-[640px]:!min-w-0 max-[640px]:!h-11 max-[640px]:!justify-start max-[640px]:!px-3${active ? " is-active" : ""}`}
                aria-label={item.label}
                aria-current={active ? "page" : undefined}
                onClick={() => setMobileOpen(false)}
              >
                <NavigationIcon name={item.icon} />
                {active ? (
                  <span className="site-nav__active-label">{item.label}</span>
                ) : (
                  <span className={`site-nav__tooltip ${mobileOpen ? "max-[640px]:!static max-[640px]:!inline max-[640px]:!p-0 max-[640px]:!border-0 max-[640px]:!bg-transparent max-[640px]:!text-inherit max-[640px]:!opacity-100 max-[640px]:!transform-none max-[640px]:!shadow-none max-[640px]:!pointer-events-auto max-[640px]:!text-sm" : ""}`} aria-hidden="true">{item.label}</span>
                )}
              </Link>
            );
          })}
          <RaisedButton
            href={pathname === "/" ? "#contact" : "/#contact"}
            tone="blue"
            className="!hidden max-[640px]:!flex max-[640px]:!w-full max-[640px]:[&>span]:!w-full"
            onClick={() => setMobileOpen(false)}
          >
            Contact Me
          </RaisedButton>
        </nav>

        <div className="site-header__actions max-[640px]:!col-start-2 max-[640px]:!row-start-1 max-[640px]:!justify-self-end">
          <button
            className="theme-toggle max-[640px]:!min-h-10 max-[640px]:!w-10"
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
            title={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
          >
            <ThemeIcon isDark={theme === "dark"} />
          </button>
          <RaisedButton href={pathname === "/" ? "#contact" : "/#contact"} tone="blue" className="max-sm:hidden">Contact Me</RaisedButton>
          <button
            type="button"
            className="hidden size-10 place-items-center rounded-full border border-slate/25 text-navy transition-colors hover:bg-blue max-sm:grid"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((open) => !open)}
          >
            <span className="sr-only">{mobileOpen ? "Close menu" : "Open menu"}</span>
            <span className="flex w-5 flex-col gap-1.5" aria-hidden="true">
              <span className={`h-0.5 w-full rounded-full bg-current transition-transform ${mobileOpen ? "translate-y-2 rotate-45" : ""}`} />
              <span className={`h-0.5 w-full rounded-full bg-current transition-opacity ${mobileOpen ? "opacity-0" : ""}`} />
              <span className={`h-0.5 w-full rounded-full bg-current transition-transform ${mobileOpen ? "-translate-y-2 -rotate-45" : ""}`} />
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
