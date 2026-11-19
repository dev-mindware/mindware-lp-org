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

/**
 * "Constrói" um painel `Glass`: a aresta luminosa desenha-se a partir do canto,
 * o vidro preenche-se de cima para baixo, o conteúdo entra por camadas e a
 * aresta apaga-se. Devolve uma timeline sem ScrollTrigger própria, para ser
 * encaixada (`tl.add`) numa cena com scrub ou ligada ao scroll com `scrubBuild`.
 * Os filhos marcados com `data-build` entram um a um; sem marcação entram os
 * filhos directos do conteúdo.
 */
export function glassBuild(card: Element) {
  const edge = card.querySelector("[data-glass-edge]");
  const surface = card.querySelector("[data-glass-surface]");
  const marked = card.querySelectorAll("[data-build]");
  const parts = marked.length ? marked : card.querySelectorAll("[data-glass-content] > *");

  const tl = gsap.timeline({ defaults: { ease: "power2.inOut" } });
  if (edge) {
    tl.fromTo(
      edge,
      { opacity: 1, clipPath: "inset(0% 100% 100% 0%)" },
      { clipPath: "inset(0% 0% 0% 0%)", duration: 0.5 },
    );
  }
  if (surface) {
    tl.fromTo(
      surface,
      { opacity: 0, clipPath: "inset(0% 0% 100% 0%)" },
      { opacity: 1, clipPath: "inset(0% 0% 0% 0%)", duration: 0.45 },
      0.3,
    );
  }
  if (parts.length) {
    tl.fromTo(
      parts,
      { opacity: 0, y: 14 },
      { opacity: 1, y: 0, stagger: 0.08, duration: 0.3, ease: "power2.out" },
      0.5,
    );
  }
  if (edge) tl.to(edge, { opacity: 0, duration: 0.3 }, ">-0.05");
  return tl;
}

/** Liga uma timeline de construção ao scroll do próprio elemento (scrub). */
export function scrubBuild(
  el: Element,
  build: gsap.core.Timeline,
  start = "top 90%",
  end = "top 55%",
) {
  return gsap.timeline({ scrollTrigger: { trigger: el, start, end, scrub: 0.6 } }).add(build);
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
