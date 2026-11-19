"use client";

import { useLayoutEffect, type RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export { gsap, ScrollTrigger };

/** Cenas completas (pin, scrub, 3D): só em ecrãs grandes e sem pedido de movimento reduzido. */
export const DESKTOP = "(min-width: 1024px) and (prefers-reduced-motion: no-preference)";
/** Versão leve (2.5D) para telemóvel e tablet. */
export const MOBILE = "(max-width: 1023px) and (prefers-reduced-motion: no-preference)";

type MatchMedia = ReturnType<typeof gsap.matchMedia>;

/**
 * Monta as animações de uma cena dentro de `gsap.matchMedia`, limitado ao
 * elemento da cena, e desfaz tudo ao desmontar. Sem movimento (reduced
 * motion) nenhuma condição corre e o conteúdo fica no seu estado final.
 */
export function useScene(
  scope: RefObject<HTMLElement | null>,
  setup: (mm: MatchMedia, root: HTMLElement) => void,
) {
  useLayoutEffect(() => {
    const root = scope.current;
    if (!root) return;
    const mm = gsap.matchMedia(root);
    setup(mm, root);
    return () => mm.revert();
  }, [scope, setup]);
}

/** Deslocamento (px) que leva o centro de `el` ao centro de `target`. */
export function deltaToCenter(el: Element, target: Element) {
  const a = el.getBoundingClientRect();
  const b = target.getBoundingClientRect();
  return {
    x: b.left + b.width / 2 - (a.left + a.width / 2),
    y: b.top + b.height / 2 - (a.top + a.height / 2),
  };
}
