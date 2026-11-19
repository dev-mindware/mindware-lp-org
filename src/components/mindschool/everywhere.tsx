"use client";

import { useCallback, useRef } from "react";
import { Globe, MonitorSmartphone, Smartphone } from "lucide-react";
import { SHOTS } from "@/data/mindschool/site";
import { Laptop, Phone, ScreenImage, Tablet } from "./devices";
import { DESKTOP, MOBILE, gsap, useScene } from "./motion";

const POINTS = [
  { icon: Globe, text: "Funciona no navegador, sem instalar nada" },
  { icon: MonitorSmartphone, text: "Direcção e secretaria no computador" },
  { icon: Smartphone, text: "Encarregados e alunos no telemóvel" },
];

/** Cena 07 — Experience Everywhere: a câmara percorre portátil, tablet e telemóveis. */
export function Everywhere() {
  const root = useRef<HTMLElement>(null);

  const setup = useCallback((mm: ReturnType<typeof gsap.matchMedia>) => {
    mm.add(DESKTOP, () => {
      const st = { trigger: "[data-devices]", start: "top bottom", end: "bottom top", scrub: 1 };
      gsap.fromTo("[data-dev-laptop]", { y: 80, rotateX: 18 }, { y: -40, rotateX: 0, ease: "none", scrollTrigger: st });
      gsap.fromTo("[data-dev-tablet]", { y: 200, rotateY: 28, x: -40 }, { y: -80, rotateY: 12, x: 0, ease: "none", scrollTrigger: st });
      gsap.fromTo("[data-dev-phone-a]", { y: 260, rotateY: -30 }, { y: -120, rotateY: -12, ease: "none", scrollTrigger: st });
      gsap.fromTo("[data-dev-phone-b]", { y: 340, rotateY: -20 }, { y: -40, rotateY: -6, ease: "none", scrollTrigger: st });
    });
    mm.add(MOBILE, () => {
      gsap.from("[data-dev]", {
        opacity: 0,
        y: 40,
        stagger: 0.1,
        duration: 0.8,
        scrollTrigger: { trigger: "[data-devices]", start: "top 80%" },
      });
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
        <div className="mx-auto max-w-2xl text-center">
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
        </div>

        <div data-devices className="relative mx-auto mt-16 max-w-5xl [perspective:1800px] lg:mt-20">
          <div data-dev data-dev-laptop className="relative z-10 mx-auto w-full will-change-transform lg:w-[78%]">
            <Laptop>
              <ScreenImage shot={SHOTS.relatorios} sizes="(min-width: 1024px) 780px, 100vw" />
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
