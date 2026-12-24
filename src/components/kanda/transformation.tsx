"use client";

import { useCallback, useRef } from "react";
import { DESKTOP, EASE, MOBILE, gsap, useScene } from "./motion";

const STATEMENT = "Mais organização para quem ensina. Mais controlo para quem gere.";
const MESSAGES = [
  "Menos processos manuais.",
  "Mais visibilidade sobre a instituição.",
  "Melhor organização da comunidade educativa.",
];

/** Cena 09 — The Transformation: tipografia que se acende palavra a palavra, ao ritmo do scroll. */
export function Transformation() {
  const root = useRef<HTMLElement>(null);

  const setup = useCallback((mm: ReturnType<typeof gsap.matchMedia>) => {
    const words = (start: string, end: string) =>
      gsap.fromTo(
        "[data-word]",
        { opacity: 0.12 },
        { opacity: 1, stagger: 0.1, ease: "none", scrollTrigger: { trigger: "[data-statement]", start, end, scrub: true } },
      );
    // a linha divisória desenha-se e cada mensagem escreve-se da esquerda para a direita
    const messages = (start: string, end: string) =>
      gsap
        .timeline({
          defaults: { ease: EASE.move },
          scrollTrigger: { trigger: "[data-msgs]", start, end, scrub: 0.8 },
        })
        .fromTo("[data-msgs-line]", { scaleX: 0 }, { scaleX: 1, duration: 0.6 }, 0)
        .fromTo(
          "[data-msg]",
          { opacity: 0, clipPath: "inset(0% 100% 0% 0%)" },
          { opacity: 1, clipPath: "inset(0% 0% 0% 0%)", stagger: 0.3, duration: 0.5 },
          0.3,
        );
    mm.add(DESKTOP, () => {
      words("top 80%", "bottom 45%");
      messages("top 85%", "bottom 70%");
    });
    mm.add(MOBILE, () => {
      words("top 85%", "bottom 60%");
      messages("top 90%", "bottom 80%");
    });
  }, []);
  useScene(root, setup);

  return (
    <section ref={root} className="relative bg-[#0d0d0d] py-28 text-white lg:py-40">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <p data-statement className="text-4xl leading-[1.08] font-black tracking-tight sm:text-5xl lg:text-6xl">
          {STATEMENT.split(" ").map((w, i) => (
            <span key={i} data-word className="inline-block">
              {w}
              {" "}
            </span>
          ))}
        </p>
        <div data-msgs className="relative mt-14 grid gap-6 pt-10 sm:grid-cols-3">
          <span data-msgs-line aria-hidden="true" className="absolute inset-x-0 top-0 h-px origin-left bg-gradient-to-r from-[#9956f6] via-white/20 to-white/5" />
          {MESSAGES.map((m, i) => (
            <p key={m} data-msg className="text-lg leading-snug text-white/70">
              <span className="mb-3 block font-mono text-xs text-[#b57bff]">0{i + 1}</span>
              {m}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}
