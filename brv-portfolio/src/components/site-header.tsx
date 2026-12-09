"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useTheme } from "./theme-provider";

type IconName =
  | "home"
  | "about"
  | "projects"
  | "experience"
  | "certifications"
  | "education"
  | "activities";

const navigationItems: { label: string; href: string; icon: IconName }[] = [
  { label: "Home", href: "/", icon: "home" },
  { label: "About", href: "/#about", icon: "about" },
  { label: "Projects", href: "/projects", icon: "projects" },
  { label: "Experience", href: "/experience", icon: "experience" },
  { label: "Certifications", href: "/certifications", icon: "certifications" },
  { label: "Education", href: "/education", icon: "education" },
  { label: "Activities", href: "/activities", icon: "activities" },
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
    case "about":
      return <svg {...common}><circle cx="12" cy="8" r="3.2" /><path d="M5 21a7 7 0 0 1 14 0" /></svg>;
    case "projects":
      return <svg {...common}><rect x="3" y="4" width="18" height="16" rx="2" /><path d="M3 9h18M8 4v5" /></svg>;
    case "experience":
      return <svg {...common}><rect x="3" y="7" width="18" height="14" rx="2" /><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 12h18M10 12v2h4v-2" /></svg>;
    case "certifications":
      return <svg {...common}><circle cx="12" cy="9" r="6" /><path d="m8.5 14-1 7 4.5-2.5 4.5 2.5-1-7" /><path d="m10 9 1.3 1.3L14.5 7" /></svg>;
    case "education":
      return <svg {...common}><path d="m2.5 8 9.5-5 9.5 5-9.5 5-9.5-5Z" /><path d="M6 10v5c3.5 3 8.5 3 12 0v-5M21.5 8v6" /></svg>;
    case "activities":
      return <svg {...common}><path d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Z" /><path d="m19 15 .9 2.1L22 18l-2.1.9L19 21l-.9-2.1L16 18l2.1-.9L19 15ZM5 2l.6 1.4L7 4l-1.4.6L5 6l-.6-1.4L3 4l1.4-.6L5 2Z" /></svg>;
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
  const [hash, setHash] = useState("");

  useEffect(() => {
    const updateHash = () => setHash(window.location.hash);
    updateHash();
    window.addEventListener("hashchange", updateHash);
    return () => window.removeEventListener("hashchange", updateHash);
  }, [pathname]);

  function isActive(href: string) {
    if (href === "/") return pathname === "/" && hash !== "#about";
    if (href === "/#about") return pathname === "/" && hash === "#about";
    return pathname === href || pathname.startsWith(`${href}/`);
  }

  return (
    <header className="site-header-wrap site-header-wrap--fixed">
      <div className="site-header">
        <Link className="site-brand" href="/" aria-label="BRV home">
          <span className="site-brand__mark">BRV</span>
        </Link>

        <nav className="site-nav" aria-label="Main navigation">
          {navigationItems.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.label}
                href={item.href}
                className={`site-nav__link${active ? " is-active" : ""}`}
                aria-label={item.label}
                aria-current={active ? "page" : undefined}
              >
                <NavigationIcon name={item.icon} />
                {active ? (
                  <span className="site-nav__active-label">{item.label}</span>
                ) : (
                  <span className="site-nav__tooltip" aria-hidden="true">{item.label}</span>
                )}
              </Link>
            );
          })}
        </nav>

        <div className="site-header__actions">
          <button
            className="theme-toggle"
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
            title={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
          >
            <ThemeIcon isDark={theme === "dark"} />
          </button>
          <Link className="contact-button" href="/#contact">Contact Me</Link>
        </div>
      </div>
    </header>
  );
}
