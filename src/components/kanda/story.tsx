"use client";

import { useCallback, useRef } from "react";
import { DESKTOP, gsap, useScene } from "./motion";
import { Problem, problemScene } from "./problem";
import { Solution, solutionScene } from "./solution";

/**
 * Cenas 02 e 03 num só palco (desktop): a desordem converge no logótipo e é o
 * próprio logótipo que se abre nos módulos, sem ecrã vazio entre as duas. No
 * telemóvel e com movimento reduzido são duas secções seguidas.
 */
export function Story() {
  const root = useRef<HTMLDivElement>(null);

  const setup = useCallback((mm: ReturnType<typeof gsap.matchMedia>, el: HTMLElement) => {
    mm.add(DESKTOP, () => {
      // a Solução fica por cima do Problema, transparente
      gsap.set("[data-solution]", { position: "absolute", inset: 0, backgroundColor: "transparent" });

      gsap
        .timeline({
          scrollTrigger: {
            trigger: el,
            start: "top top",
            end: "+=380%",
            scrub: 0.8,
            pin: true,
            invalidateOnRefresh: true,
          },
        })
        .add(problemScene(el))
        // os módulos começam a sair enquanto o logótipo ainda se abre
        .add(solutionScene(el), "-=0.4")
        .to({}, { duration: 0.35 });
    });
  }, []);
  useScene(root, setup);

  return (
    <div ref={root} className="relative bg-[#0d0d0d]">
      <Problem />
      <Solution />
    </div>
  );
}
