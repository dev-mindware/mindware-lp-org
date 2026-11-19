"use client";

import { useCallback, useRef } from "react";
import { DESKTOP, MOBILE, gsap, useScene } from "./motion";

const STATEMENT = "Mais organização para quem ensina. Mais controlo para quem gere.";
const MESSAGES = [
  "Menos processos manuais.",
  "Mais visibilidade sobre a instituição.",
  "Melhor organização da comunidade escolar.",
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
    mm.add(DESKTOP, () => {
      words("top 80%", "bottom 45%");
      gsap.from("[data-msg]", {
        opacity: 0,
        y: 30,
        filter: "blur(6px)",
        stagger: 0.25,
        duration: 1.1,
        ease: "power2.out",
        scrollTrigger: { trigger: "[data-msgs]", start: "top 80%" },
      });
    });
    mm.add(MOBILE, () => {
      words("top 85%", "bottom 60%");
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
        <div data-msgs className="mt-14 grid gap-6 border-t border-white/10 pt-10 sm:grid-cols-3">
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
