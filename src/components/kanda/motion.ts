"use client";

import { useLayoutEffect, type RefObject } from "react";
import gsap from "gsap";
import { CustomEase } from "gsap/CustomEase";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger, CustomEase);

/**
 * Linguagem de movimento única da página (personalidade "confiança": sem
 * overshoot). Curvas emphasized do Material, como na skill motion-foundations:
 * - `enter`: entra e assenta (desacelera);
 * - `exit`: parte e desaparece (acelera), usado com ~70% da duração da entrada;
 * - `move`: movimento ou transformação dentro do ecrã (in-out).
 */
CustomEase.create("ms-enter", "0.05,0.7,0.1,1");
CustomEase.create("ms-exit", "0.3,0,0.8,0.15");
CustomEase.create("ms-move", "0.2,0,0,1");
export const EASE = { enter: "ms-enter", exit: "ms-exit", move: "ms-move" } as const;

export { gsap, ScrollTrigger };

/** Cenas completas (pin, scrub, 3D): só em ecrãs grandes e sem pedido de movimento reduzido. */
export const DESKTOP = "(min-width: 1024px) and (prefers-reduced-motion: no-preference)";
/** Versão leve (2.5D) para telemóvel e tablet. */
export const MOBILE = "(max-width: 1023px) and (prefers-reduced-motion: no-preference)";
/** Entradas simples, iguais em todos os ecrãs. */
export const ANY_SIZE = "(prefers-reduced-motion: no-preference)";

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
 * encaixada (`tl.add`) numa cena com scrub ou tocada ao entrar no ecrã com `buildOnEnter`.
 * Os filhos marcados com `data-build` entram um a um; sem marcação entram os
 * filhos directos do conteúdo.
 */
export function glassBuild(card: Element) {
  const edge = card.querySelector("[data-glass-edge]");
  const surface = card.querySelector("[data-glass-surface]");
  const marked = card.querySelectorAll("[data-build]");
  const parts = marked.length ? marked : card.querySelectorAll("[data-glass-content] > *");

  const tl = gsap.timeline();
  // 1. a aresta desenha-se (movimento dentro do ecrã)
  if (edge) {
    tl.fromTo(
      edge,
      { opacity: 1, clipPath: "inset(0% 100% 100% 0%)" },
      { clipPath: "inset(0% 0% 0% 0%)", duration: 0.45, ease: EASE.move },
    );
  }
  // 2. o vidro entra e assenta
  if (surface) {
    tl.fromTo(
      surface,
      { opacity: 0, clipPath: "inset(0% 0% 100% 0%)" },
      { opacity: 1, clipPath: "inset(0% 0% 0% 0%)", duration: 0.45, ease: EASE.enter },
      0.28,
    );
  }
  // 3. o conteúdo chega depois do vidro (follow-through), em ordem de leitura,
  //    com o stagger total limitado (≤ 0,6 da duração) para não arrastar
  if (parts.length) {
    tl.fromTo(
      parts,
      { opacity: 0, y: 12 },
      { opacity: 1, y: 0, duration: 0.35, ease: EASE.enter, stagger: { amount: Math.min(0.3, parts.length * 0.07) } },
      0.45,
    );
  }
  // 4. a aresta sai mais depressa do que entrou
  if (edge) tl.to(edge, { opacity: 0, duration: 0.3, ease: EASE.exit }, ">-0.05");
  return tl;
}

/**
 * Toca uma timeline de construção uma vez, quando o elemento entra no ecrã. É
 * por tempo e não por scroll: quem pára a meio vê sempre o conteúdo completo.
 * `delay` serve para encadear elementos lado a lado.
 */
export function buildOnEnter(
  el: Element,
  build: gsap.core.Animation,
  { start = "top 85%", delay = 0 }: { start?: string; delay?: number } = {},
) {
  return gsap.timeline({ scrollTrigger: { trigger: el, start, once: true } }).add(build, delay);
}

/**
 * Monta o logótipo (`KandaMarkParts`) peça a peça: o arco roda até ao lugar, o
 * corpo e a cabeça juntam-se e o capelo pousa por último.
 */
export function logoBuild(mark: Element) {
  const part = (name: string) => mark.querySelector(`[data-logo-part="${name}"]`);
  return gsap
    .timeline({ defaults: { ease: EASE.enter } })
    .fromTo(
      part("arc"),
      { opacity: 0, rotation: -150, scale: 0.7, svgOrigin: "487 575" },
      { opacity: 1, rotation: 0, scale: 1, duration: 0.7 },
      0,
    )
    .fromTo(part("body"), { opacity: 0, x: 150, y: 90 }, { opacity: 1, x: 0, y: 0, duration: 0.5 }, 0.25)
    .fromTo(
      part("head"),
      { opacity: 0, scale: 0, svgOrigin: "788 500" },
      { opacity: 1, scale: 1, duration: 0.35 },
      0.45,
    )
    .fromTo(
      part("cap"),
      { opacity: 0, y: -260, rotation: -16, svgOrigin: "412 283" },
      { opacity: 1, y: 0, rotation: 0, duration: 0.5 },
      0.55,
    );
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
