"use client";

import { useCallback, useRef, type ReactNode } from "react";
import { ANY_SIZE, EASE, buildOnEnter, gsap, useScene } from "./motion";

/** Cabeçalho de secção: cada linha sobe e assenta, por ordem de leitura, ao entrar no ecrã. */
export function SectionHead({ children, className }: { children: ReactNode; className?: string }) {
  const root = useRef<HTMLDivElement>(null);

  const setup = useCallback((mm: ReturnType<typeof gsap.matchMedia>, el: HTMLElement) => {
    mm.add(ANY_SIZE, () => {
      buildOnEnter(
        el,
        gsap.fromTo(
          el.children,
          { opacity: 0, y: 32, clipPath: "inset(0% 0% 100% 0%)" },
          {
            opacity: 1,
            y: 0,
            // folga à volta para não cortar acentos, descendentes nem sombras
            clipPath: "inset(-20% -10% -40% -10%)",
            duration: 0.8,
            ease: EASE.enter,
            stagger: 0.09,
            clearProps: "clipPath,transform",
          },
        ),
      );
    });
  }, []);
  useScene(root, setup);

  return (
    <div ref={root} className={className}>
      {children}
    </div>
  );
}
