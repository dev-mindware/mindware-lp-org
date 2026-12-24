"use client";

import { useCallback, useRef, type ReactNode } from "react";
import { ANY_SIZE, DESKTOP, gsap, useScene } from "@/components/kanda/motion";

type MatchMedia = ReturnType<typeof gsap.matchMedia>;

/** Moldura que se levanta e assenta à medida que a página sobe. */
export function ScrollFrame({ children, className }: { children: ReactNode; className?: string }) {
  const root = useRef<HTMLDivElement>(null);

  const setup = useCallback((mm: MatchMedia, el: HTMLElement) => {
    const rise = (from: gsap.TweenVars) => () => {
      gsap.fromTo(
        "[data-frame]",
        { transformPerspective: 1400, transformOrigin: "50% 100%", ...from },
        {
          rotationX: 0,
          scale: 1,
          y: 0,
          ease: "none",
          scrollTrigger: { trigger: el, start: "top bottom", end: "top 35%", scrub: 0.6 },
        },
      );
    };
    mm.add(DESKTOP, rise({ rotationX: 22, scale: 0.88, y: 60 }));
    mm.add("(max-width: 1023px) and (prefers-reduced-motion: no-preference)", rise({ rotationX: 0, scale: 0.94, y: 30 }));
  }, []);
  useScene(root, setup);

  return (
    <div ref={root} className={className}>
      <div data-frame>{children}</div>
    </div>
  );
}

/** Frase que se acende palavra a palavra com o scroll. */
export function ScrollWords({ text, className }: { text: string; className?: string }) {
  const root = useRef<HTMLParagraphElement>(null);

  const setup = useCallback((mm: MatchMedia, el: HTMLElement) => {
    mm.add(ANY_SIZE, () => {
      gsap.fromTo(
        el.children,
        { opacity: 0.25 },
        {
          opacity: 1,
          ease: "none",
          stagger: 0.5,
          scrollTrigger: { trigger: el, start: "top 85%", end: "bottom 55%", scrub: 0.4 },
        },
      );
    });
  }, []);
  useScene(root, setup);

  return (
    <p ref={root} className={className}>
      {text.split(" ").map((word, i) => (
        <span key={i}>{word} </span>
      ))}
    </p>
  );
}
