"use client";

import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { usePathname, useRouter } from "next/navigation";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  type MouseEvent as ReactMouseEvent,
  type ReactNode,
} from "react";

gsap.registerPlugin(useGSAP);

const transitionCircles = [
  { color: "var(--rose)", x: 14, y: 20 },
  { color: "var(--rose-soft)", x: 82, y: 24 },
  { color: "var(--blue)", x: 48, y: 76 },
  { color: "var(--blush-ivory)", x: 12, y: 82 },
  { color: "var(--slate)", x: 88, y: 80 },
  { color: "var(--navy)", x: 51, y: 45 },
];
type TransitionContextValue = {
  playOpeningTransition: (onCovered?: () => void) => Promise<void>;
};
type TransitionAnimation = (done: () => void) => void;

const TransitionContext = createContext<TransitionContextValue | null>(null);

export function usePageTransition() {
  const context = useContext(TransitionContext);
  if (!context) {
    throw new Error("usePageTransition must be used within PageTransitionProvider");
  }
  return context;
}

export function PageTransitionProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const overlay = useRef<HTMLDivElement>(null);
  const circleLayer = useRef<HTMLDivElement>(null);
  const gradientLayer = useRef<HTMLDivElement>(null);
  const mark = useRef<HTMLDivElement>(null);
  const coverAnimation = useRef<TransitionAnimation | null>(null);
  const revealAnimation = useRef<TransitionAnimation | null>(null);
  const transitioning = useRef(false);
  const pendingPath = useRef<string | null>(null);

  useGSAP(
    (_context, contextSafe) => {
      const makeContextSafe =
        contextSafe ?? ((callback: TransitionAnimation): TransitionAnimation => callback);
      const circles = gsap.utils.toArray<HTMLElement>(
        ".page-transition__circle",
        overlay.current,
      );

      gsap.set(circles, { autoAlpha: 0, scale: 0.001 });
      gsap.set(mark.current, { autoAlpha: 0, rotationY: 0, scale: 0.72 });

      coverAnimation.current = makeContextSafe((done: () => void) => {
        gsap.set(circleLayer.current, { autoAlpha: 1 });
        gsap.set(gradientLayer.current, { autoAlpha: 0 });
        gsap.set(circles, { autoAlpha: 1, scale: 0.001 });
        gsap.set(mark.current, { autoAlpha: 0, rotationY: 0, scale: 0.72 });

        const timeline = gsap
          .timeline({ onComplete: done })
          .to(circles, {
            scale: 1,
            duration: 1.2,
            ease: "power3.inOut",
            stagger: 0.1,
          });

        timeline
          .to(
            circleLayer.current,
            { autoAlpha: 0, duration: 0.8, ease: "power2.inOut" },
            ">-0.05",
          )
          .to(
            gradientLayer.current,
            { autoAlpha: 1, duration: 0.8, ease: "power2.inOut" },
            "<",
          )
          .fromTo(
            mark.current,
            {
              autoAlpha: 0,
              rotationY: 0,
              scale: 0.72,
              transformPerspective: 800,
            },
            {
              autoAlpha: 1,
              rotationY: 360,
              scale: 1,
              duration: 1.6,
              ease: "power2.inOut",
            },
            ">",
          );
      });

      revealAnimation.current = makeContextSafe((done: () => void) => {
        const gradient = gradientLayer.current;
        if (!gradient) {
          done();
          return;
        }

        gsap.set(gradient, { autoAlpha: 1 });

        gsap
          .timeline({
            onComplete: () => {
              gsap.set(circles, { autoAlpha: 0, scale: 0.001 });
              gsap.set(circleLayer.current, { autoAlpha: 1 });
              gsap.set(gradient, { autoAlpha: 0 });
              gsap.set(mark.current, { autoAlpha: 0, rotationY: 0, scale: 0.72 });
              done();
            },
          })
          .to(
            gradient,
            {
              autoAlpha: 0,
              duration: 1.6,
              ease: "power2.inOut",
            },
          )
          .to(
            mark.current,
            {
              autoAlpha: 0,
              scale: 0.72,
              duration: 0.25,
              ease: "power1.out",
            },
            0,
          );
      });

      return () => {
        coverAnimation.current = null;
        revealAnimation.current = null;
      };
    },
    { scope: overlay },
  );

  const playOpeningTransition = useCallback(
    (onCovered?: () => void) => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        onCovered?.();
        return Promise.resolve();
      }

      if (transitioning.current || !coverAnimation.current || !revealAnimation.current) {
        onCovered?.();
        return Promise.resolve();
      }

      transitioning.current = true;
      return new Promise<void>((resolve) => {
        coverAnimation.current?.(() => {
          onCovered?.();
          revealAnimation.current?.(() => {
            transitioning.current = false;
            resolve();
          });
        });
      });
    },
    [],
  );

  const handleNavigation = useCallback(
    (event: ReactMouseEvent<HTMLDivElement>) => {
      if (event.defaultPrevented) return;
      const clicked = event.target;
      if (!(clicked instanceof Element)) return;

      const anchor = clicked.closest<HTMLAnchorElement>("a[href]");
      if (!anchor) return;
      if (
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey ||
        anchor.target === "_blank" ||
        anchor.hasAttribute("download")
      ) {
        return;
      }

      const destination = new URL(anchor.href, window.location.href);
      if (destination.origin !== window.location.origin) return;
      if (destination.pathname === pathname) return;

      event.preventDefault();
      if (transitioning.current) return;

      const href = `${destination.pathname}${destination.search}${destination.hash}`;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        router.push(href);
        return;
      }

      transitioning.current = true;
      pendingPath.current = destination.pathname;
      coverAnimation.current?.(() => router.push(href));
    },
    [pathname, router],
  );

  useEffect(() => {
    if (!pendingPath.current || pathname !== pendingPath.current) return;
    pendingPath.current = null;
    revealAnimation.current?.(() => {
      transitioning.current = false;
    });
  }, [pathname]);

  return (
    <TransitionContext.Provider value={{ playOpeningTransition }}>
      <div className="contents" onClickCapture={handleNavigation}>
        {children}
      </div>
      <div
        className="pointer-events-none fixed inset-0 z-[1200] overflow-hidden"
        ref={overlay}
        aria-hidden="true"
      >
        <div className="absolute inset-0" ref={circleLayer}>
          {transitionCircles.map((circle, index) => (
            <span
              className="page-transition__circle absolute h-[320vmax] w-[320vmax] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-0 will-change-transform"
              key={`${circle.color}-${index}`}
              style={{
                left: `${circle.x}%`,
                top: `${circle.y}%`,
                backgroundColor: circle.color,
              }}
            />
          ))}
        </div>
        <div
          className="absolute inset-0 opacity-0"
          ref={gradientLayer}
          style={{
            backgroundColor: "#E9D7D1",
            backgroundImage:
              "radial-gradient(circle at 47% 45%, rgba(195, 142, 180, 0.78) 0%, rgba(195, 142, 180, 0.3) 28%, rgba(195, 142, 180, 0) 63%), radial-gradient(circle at 56% 56%, rgba(134, 168, 207, 0.74) 0%, rgba(134, 168, 207, 0.28) 34%, rgba(134, 168, 207, 0) 68%)",
          }}
        />
        <div
          className="absolute left-1/2 top-1/2 z-20 grid size-76 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-rose font-heading text-8xl font-semibold text-navy opacity-0 [backface-visibility:hidden]"
          ref={mark}
        >
          BRV
        </div>
      </div>
    </TransitionContext.Provider>
  );
}
