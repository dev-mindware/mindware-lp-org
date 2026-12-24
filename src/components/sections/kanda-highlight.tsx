"use client";

import Link from "next/link";
import { useCallback, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import { KandaMarkParts, Laptop, Phone, ScreenImage } from "@/components/kanda/devices";
import { ANY_SIZE, DESKTOP, EASE, buildOnEnter, gsap, logoBuild, useScene } from "@/components/kanda/motion";
import { SectionHead } from "@/components/kanda/section-head";
import { DEMO_HASH, SHOTS, SHOWCASE } from "@/data/kanda/site";
import { cn } from "@/lib/utils";
import s from "./home.module.css";

/**
 * O Kanda na página inicial, no palco escuro da sua própria página. O portátil
 * percorre os ecrãs uma vez; pára com o rato em cima e quando a pessoa escolhe.
 */
export function KandaHighlight() {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const [touring, setTouring] = useState(false);
  const [paused, setPaused] = useState(false);

  const setup = useCallback((mm: ReturnType<typeof gsap.matchMedia>, el: HTMLElement) => {
    mm.add(ANY_SIZE, () => {
      const mark = el.querySelector("[data-kanda-mark]");
      if (mark) buildOnEnter(mark, logoBuild(mark));
      gsap.timeline({
        scrollTrigger: { trigger: "[data-kanda-stage]", start: "top 60%", once: true, onEnter: () => setTouring(true) },
      });
    });
    mm.add(DESKTOP, () => {
      gsap
        .timeline({
          defaults: { ease: EASE.enter },
          scrollTrigger: { trigger: "[data-kanda-stage]", start: "top 75%", once: true },
        })
        .fromTo(
          "[data-kanda-laptop]",
          { opacity: 0, transformPerspective: 1600, rotationX: 18, rotationY: -24, x: 90 },
          { opacity: 1, rotationX: 0, rotationY: 0, x: 0, duration: 1.3 },
          0,
        )
        .fromTo("[data-kanda-phone]", { opacity: 0, y: 110, rotation: 8 }, { opacity: 1, y: 0, rotation: 0, duration: 0.9 }, 0.5);

      gsap.fromTo(
        "[data-kanda-float]",
        { y: 36 },
        { y: -36, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: 0.8 } },
      );
    });
  }, []);
  useScene(root, setup);

  const next = () => {
    if (active === SHOWCASE.length - 1) {
      setTouring(false);
      setActive(0);
    } else setActive(active + 1);
  };

  return (
    <section
      id="kanda"
      ref={root}
      className="relative scroll-mt-20 overflow-hidden bg-[#0d0d0d] py-24 text-white sm:py-32"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(ellipse_50%_55%_at_75%_50%,rgba(153,86,246,0.26),transparent_70%)]"
      />

      <div className="relative mx-auto max-w-6xl px-6 sm:px-10">
        <SectionHead className="max-w-2xl">
          <div className="flex items-center gap-3 text-xs font-bold tracking-[0.25em] text-[#b57bff] uppercase">
            <span>02</span>
            <span className="h-px w-8 bg-[#b57bff]/40" />
            <span className="text-white/60">Gestão escolar</span>
          </div>
          <div className="mt-7 flex items-center gap-3">
            <div data-kanda-mark>
              <KandaMarkParts className="size-11" />
            </div>
            <span className="text-2xl font-bold tracking-tight">Kanda</span>
          </div>
          <h2 className="mt-5 text-3xl font-black tracking-tight text-balance sm:text-4xl lg:text-5xl">
            A sua escola inteira, <span className="text-[#b57bff]">num só sistema</span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-white/65 sm:text-lg">
            Matrículas, notas, propinas e comunicação com os encarregados, para
            escolas, colégios, institutos e centros de formação em Angola.
          </p>
        </SectionHead>

        <div
          data-kanda-stage
          className={cn("mt-14 grid items-center gap-12 lg:grid-cols-[0.8fr_1.5fr] lg:gap-14", paused && s.paused)}
          onPointerEnter={(e) => setPaused(e.pointerType === "mouse")}
          onPointerLeave={() => setPaused(false)}
        >
          <ul className="order-2 lg:order-1">
            {SHOWCASE.map((chapter, i) => (
              <li key={chapter.id}>
                <button
                  type="button"
                  aria-pressed={i === active}
                  onClick={() => {
                    setTouring(false);
                    setActive(i);
                  }}
                  className={cn(
                    "relative block w-full border-b border-white/10 py-4 text-left transition-colors duration-300",
                    i === active ? "text-white" : "text-white/55 hover:text-white",
                  )}
                >
                  <span className="block text-xs font-bold tracking-[0.2em] text-[#b57bff] uppercase">
                    {chapter.kicker.split(" · ")[1]}
                  </span>
                  <span className="mt-1.5 block font-bold">{chapter.title}</span>
                  {i === active ? (
                    <span
                      key={String(touring)}
                      aria-hidden="true"
                      onAnimationEnd={next}
                      className={cn("absolute inset-x-0 -bottom-px h-0.5 bg-[#9956f6]", touring && s.tour)}
                    />
                  ) : null}
                </button>
              </li>
            ))}
          </ul>

          <div className="relative order-1 pr-[6%] pb-[5%] lg:order-2">
            <div data-kanda-laptop>
              <Laptop>
                {SHOWCASE.map((chapter, i) => (
                  <div
                    key={chapter.id}
                    aria-hidden={i !== active}
                    className={cn(
                      "absolute inset-0 transition-[opacity,scale] duration-700 ease-out motion-reduce:transition-none",
                      i === active ? "scale-100 opacity-100" : "scale-[1.04] opacity-0",
                    )}
                  >
                    <ScreenImage shot={chapter.shot} sizes="(min-width: 1024px) 660px, 100vw" />
                  </div>
                ))}
              </Laptop>
            </div>
            <div data-kanda-float className="absolute right-0 bottom-0 z-10 w-[19%]">
              <div data-kanda-phone>
                <Phone shot={SHOTS.movelInicio} />
              </div>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 sm:flex-row">
          <Link
            href="/kanda"
            className="group inline-flex items-center justify-center gap-2 bg-primary px-8 py-4 text-base font-bold text-primary-foreground shadow-[0_8px_32px_rgba(153,86,246,0.4)] transition-all hover:bg-primary/90 hover:shadow-[0_8px_44px_rgba(153,86,246,0.6)]"
          >
            Conhecer o Kanda
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
          </Link>
          <Link
            href={`/kanda#${DEMO_HASH}`}
            className="inline-flex items-center justify-center gap-2 border border-white/15 px-8 py-4 text-base font-semibold text-white transition-colors hover:border-primary hover:text-[#c9a2ff]"
          >
            Pedir demonstração
          </Link>
        </div>
      </div>
    </section>
  );
}
