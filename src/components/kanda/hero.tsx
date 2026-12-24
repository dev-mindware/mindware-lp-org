"use client";

import { useCallback, useRef, type CSSProperties } from "react";
import { ArrowDown, ArrowRight } from "lucide-react";
import { DEMO_HASH, SHOTS } from "@/data/kanda/site";
import { Laptop, KandaMark, ScreenImage } from "./devices";
import { DESKTOP, MOBILE, gsap, useScene } from "./motion";
import s from "./kanda.module.css";

const TITLE = "A gestão da sua instituição nunca mais será a mesma.";

/** Partículas com posições fixas (sem aleatoriedade no render, para não divergir na hidratação). */
const PARTICLES = Array.from({ length: 28 }, (_, i) => {
  const r = (n: number) => ((Math.sin(i * 97.13 + n * 13.7) + 1) / 2) % 1;
  return {
    left: `${(r(1) * 100).toFixed(2)}%`,
    top: `${(r(2) * 100).toFixed(2)}%`,
    size: 1.5 + r(3) * 2.5,
    t: `${(9 + r(4) * 10).toFixed(1)}s`,
    d: `${(-r(5) * 10).toFixed(1)}s`,
    x: `${((r(6) - 0.5) * 80).toFixed(0)}px`,
    y: `${(-20 - r(7) * 70).toFixed(0)}px`,
  };
});

/** Cena 01 — The Opening. */
export function Hero() {
  const root = useRef<HTMLElement>(null);

  const setup = useCallback((mm: ReturnType<typeof gsap.matchMedia>) => {
    mm.add(DESKTOP, () => {
      const section = root.current as HTMLElement;
      // A cena seguinte fica por baixo desta e já está no lugar quando o pin
      // acaba: o herói dissolve-se sobre ela, sem um ecrã preto pelo meio.
      gsap.set(section, { marginBottom: "-100vh", zIndex: 10, backgroundColor: "transparent", pointerEvents: "none" });
      gsap.set("[data-hero-stage]", { height: "100vh", minHeight: 0, backgroundColor: "#0d0d0d", pointerEvents: "auto" });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: "[data-hero-stage]",
          start: "top top",
          end: "+=100%",
          scrub: 0.6,
          pin: true,
        },
      });
      // a câmara aproxima-se do ecrã e entra nele
      tl.to("[data-hero-copy]", { y: -120, opacity: 0, filter: "blur(10px)", duration: 0.45, ease: "none" }, 0)
        .to("[data-hero-laptop]", { scale: 2.1, y: "-26vh", duration: 1, ease: "power1.in" }, 0)
        .to("[data-hero-glow]", { opacity: 0.2, scale: 1.4, duration: 1, ease: "none" }, 0)
        .to("[data-hero-stage]", { autoAlpha: 0, duration: 0.3, ease: "power1.inOut" }, 0.66);

      // o portátil responde ao cursor, com inércia (só rato)
      const rotateX = gsap.quickTo("[data-hero-tilt]", "rotationX", { duration: 0.9, ease: "power3" });
      const rotateY = gsap.quickTo("[data-hero-tilt]", "rotationY", { duration: 0.9, ease: "power3" });
      const onMove = (e: PointerEvent) => {
        if (e.pointerType !== "mouse") return;
        rotateX((0.5 - e.clientY / window.innerHeight) * 5);
        rotateY((e.clientX / window.innerWidth - 0.5) * 8);
      };
      section.addEventListener("pointermove", onMove);
      return () => section.removeEventListener("pointermove", onMove);
    });
    mm.add(MOBILE, () => {
      gsap.to("[data-hero-laptop]", {
        y: -40,
        scale: 1.06,
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
      });
    });
  }, []);
  useScene(root, setup);

  const words = TITLE.split(" ");

  return (
    <section id="home" ref={root} className="relative bg-[#0d0d0d] text-white">
      <div data-hero-stage className="relative min-h-[100svh] overflow-hidden">
        {/* profundidade: brilhos, grelha em perspectiva e partículas */}
        <div
          data-hero-glow
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 60% 45% at 50% 0%, rgba(153,86,246,0.35), transparent 70%), radial-gradient(ellipse 50% 40% at 50% 85%, rgba(153,86,246,0.22), transparent 70%)",
          }}
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-[55%] opacity-[0.18] [mask-image:linear-gradient(to_top,black,transparent)]"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(181,123,255,0.5) 1px, transparent 1px), linear-gradient(to bottom, rgba(181,123,255,0.5) 1px, transparent 1px)",
            backgroundSize: "64px 64px",
            transform: "perspective(600px) rotateX(62deg)",
            transformOrigin: "50% 100%",
          }}
        />
        <div aria-hidden="true" className="absolute inset-0">
          {PARTICLES.map((p, i) => (
            <span
              key={i}
              className={s.particle}
              style={
                {
                  left: p.left,
                  top: p.top,
                  width: p.size,
                  height: p.size,
                  "--t": p.t,
                  "--d": p.d,
                  "--x": p.x,
                  "--y": p.y,
                } as CSSProperties
              }
            />
          ))}
        </div>

        <div className="relative mx-auto flex max-w-6xl flex-col items-center px-5 pt-28 text-center sm:px-8 sm:pt-32">
          <div data-hero-copy className="flex flex-col items-center">
            <div className={`${s.logoIn} flex items-center gap-3`}>
              <KandaMark className="size-11 drop-shadow-[0_0_24px_rgba(153,86,246,0.7)] sm:size-12" />
              <span className="text-xl font-bold tracking-tight sm:text-2xl">Kanda</span>
            </div>

            <h1 className="mt-7 max-w-4xl text-[2.6rem] leading-[1.02] font-black tracking-tight text-balance [perspective:800px] sm:text-6xl lg:text-7xl">
              {words.map((w, i) => (
                <span
                  key={i}
                  className={s.wordIn}
                  style={{ "--d": `${150 + i * 45}ms` } as CSSProperties}
                >
                  {w === "mesma." ? (
                    <span className="bg-gradient-to-r from-[#c9a2ff] to-[#9956f6] bg-clip-text text-transparent">
                      {w}
                    </span>
                  ) : (
                    w
                  )}
                  {i < words.length - 1 ? " " : ""}
                </span>
              ))}
            </h1>

            <p
              className={`${s.fadeIn} mt-6 max-w-2xl text-base leading-relaxed text-white/65 sm:text-lg`}
              style={{ "--d": "500ms" } as CSSProperties}
            >
              Centralize os processos administrativos, pedagógicos e financeiros da
              sua instituição num único software.
            </p>

            <div
              className={`${s.fadeIn} mt-8 flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row`}
              style={{ "--d": "600ms" } as CSSProperties}
            >
              <a
                href={`#${DEMO_HASH}`}
                className="group inline-flex w-full items-center justify-center gap-2 bg-[#9956f6] px-7 py-3.5 font-bold text-white shadow-[0_8px_40px_rgba(153,86,246,0.55)] transition-all hover:bg-[#a76bff] hover:shadow-[0_8px_56px_rgba(153,86,246,0.8)] sm:w-auto"
              >
                Solicitar demonstração
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </a>
              <a
                href="#produto"
                className="inline-flex w-full items-center justify-center gap-2 border border-white/15 bg-white/[0.03] px-7 py-3.5 font-semibold text-white backdrop-blur transition-colors hover:border-[#9956f6] hover:text-[#c9a2ff] sm:w-auto"
              >
                Explorar o Kanda
                <ArrowDown className="size-4" />
              </a>
            </div>
          </div>

          <div className="relative mt-14 w-full max-w-5xl sm:mt-16">
            <div className={s.laptopIn}>
              <div data-hero-laptop className="[perspective:1600px] will-change-transform">
                <div data-hero-tilt>
                  <Laptop>
                    <div className={`${s.screenOn} h-full`}>
                      <ScreenImage shot={SHOTS.dashboard} priority sizes="(min-width: 1024px) 1920px, 100vw" />
                    </div>
                  </Laptop>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#0d0d0d] to-transparent"
        />
      </div>
    </section>
  );
}
