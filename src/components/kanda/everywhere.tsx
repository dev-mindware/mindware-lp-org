"use client";

import { useCallback, useRef } from "react";
import { Globe, MonitorSmartphone, Smartphone } from "lucide-react";
import { SHOTS } from "@/data/kanda/site";
import { Laptop, Phone, ScreenImage, Tablet } from "./devices";
import { DESKTOP, EASE, MOBILE, gsap, useScene } from "./motion";
import { SectionHead } from "./section-head";

const POINTS = [
  { icon: Globe, text: "Funciona no navegador, sem instalar nada" },
  { icon: MonitorSmartphone, text: "Direcção e secretaria no computador" },
  { icon: Smartphone, text: "Encarregados e alunos no telemóvel" },
];

/** Cena 07 — Experience Everywhere: a câmara percorre portátil, tablet e telemóveis. */
export function Everywhere() {
  const root = useRef<HTMLElement>(null);

  const setup = useCallback((mm: ReturnType<typeof gsap.matchMedia>) => {
    // a composição monta-se com o scroll: o portátil abre e liga-se, depois o
    // tablet entra pela esquerda e os telemóveis pela direita, cada um no seu lugar
    const assemble = (dx: number) =>
      gsap
        .timeline({
          defaults: { ease: EASE.enter },
          scrollTrigger: { trigger: "[data-devices]", start: "top 85%", end: "center 55%", scrub: 0.8 },
        })
        .fromTo("[data-dev-laptop]", { rotateX: 32, opacity: 0.001, y: 40 }, { rotateX: 0, opacity: 1, y: 0, duration: 0.5 }, 0)
        .fromTo("[data-dev-power]", { opacity: 1 }, { opacity: 0, duration: 0.35, ease: EASE.move }, 0.35)
        .fromTo("[data-dev-tablet]", { x: -dx, rotateY: 30, opacity: 0.001 }, { x: 0, rotateY: 10, opacity: 1, duration: 0.45 }, 0.55)
        .fromTo("[data-dev-phone-a]", { x: dx, rotateY: -30, opacity: 0.001 }, { x: 0, rotateY: -10, opacity: 1, duration: 0.45 }, 0.7)
        .fromTo("[data-dev-phone-b]", { x: dx * 1.2, rotateY: -24, opacity: 0.001 }, { x: 0, rotateY: -6, opacity: 1, duration: 0.45 }, 0.82);
    mm.add(DESKTOP, () => {
      assemble(220);
    });
    mm.add(MOBILE, () => {
      assemble(80);
    });
  }, []);
  useScene(root, setup);

  return (
    <section ref={root} className="relative overflow-hidden bg-[#0d0d0d] py-24 text-white lg:py-32">
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-1/3 h-2/3 bg-[radial-gradient(ellipse_60%_50%_at_50%_50%,rgba(153,86,246,0.2),transparent_70%)]"
      />
      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHead className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold tracking-[0.25em] text-[#b57bff] uppercase">Em qualquer ecrã</p>
          <h2 className="mt-4 text-4xl leading-[1.05] font-black tracking-tight text-balance sm:text-5xl">
            No gabinete, na sala de aula e em casa.
          </h2>
          <ul className="mt-6 flex flex-col items-center justify-center gap-3 text-sm text-white/65 sm:flex-row sm:gap-6">
            {POINTS.map((p) => (
              <li key={p.text} className="flex items-center gap-2">
                <p.icon className="size-4 text-[#b57bff]" />
                {p.text}
              </li>
            ))}
          </ul>
        </SectionHead>

        <div data-devices className="relative mx-auto mt-16 max-w-5xl [perspective:1800px] lg:mt-20">
          <div data-dev data-dev-laptop className="relative z-10 mx-auto w-full will-change-transform lg:w-[78%]">
            <Laptop>
              <ScreenImage shot={SHOTS.relatorios} sizes="(min-width: 1024px) 780px, 100vw" />
              {/* ecrã desligado, que se acende ao montar a cena */}
              <div data-dev-power aria-hidden="true" className="absolute inset-0 z-[5] bg-[#050506] opacity-0" />
            </Laptop>
          </div>
          <div
            data-dev
            data-dev-tablet
            className="relative z-20 mx-auto -mt-10 w-[46%] will-change-transform sm:w-[36%] lg:absolute lg:bottom-[-12%] lg:left-[-2%] lg:mt-0 lg:w-[26%]"
          >
            <Tablet shot={SHOTS.tablet} />
          </div>
          <div className="mt-6 flex justify-center gap-4 lg:contents">
            <div
              data-dev
              data-dev-phone-a
              className="relative z-30 w-[40%] will-change-transform sm:w-[26%] lg:absolute lg:right-[4%] lg:bottom-[-16%] lg:w-[15%]"
            >
              <Phone shot={SHOTS.movelInicio} />
            </div>
            <div
              data-dev
              data-dev-phone-b
              className="relative z-20 w-[40%] will-change-transform sm:w-[26%] lg:absolute lg:right-[-4%] lg:bottom-[2%] lg:w-[13%]"
            >
              <Phone shot={SHOTS.movelAproveitamento} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
