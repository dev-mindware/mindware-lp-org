"use client";

import { useCallback, useRef } from "react";
import { Check } from "lucide-react";
import { SHOWCASE } from "@/data/mindschool/site";
import { Glass, Laptop, ScreenImage } from "./devices";
import { DESKTOP, gsap, useScene } from "./motion";

/**
 * Cena 04 — Product Showcase. No desktop o portátil fica fixo e o ecrã muda
 * com o scroll; no telemóvel (e com movimento reduzido) cada capítulo é um
 * bloco próprio, com a mesma informação.
 */
export function Showcase() {
  const root = useRef<HTMLElement>(null);

  const setup = useCallback((mm: ReturnType<typeof gsap.matchMedia>, el: HTMLElement) => {
    mm.add(DESKTOP, () => {
      const screens = gsap.utils.toArray<HTMLElement>("[data-screen]", el);
      const notes = gsap.utils.toArray<HTMLElement>("[data-note]", el);
      const dots = gsap.utils.toArray<HTMLElement>("[data-dot]", el);
      const n = screens.length;

      gsap.set(screens.slice(1), { clipPath: "inset(100% 0 0 0)" });
      gsap.set(notes.slice(1), { opacity: 0, y: 40 });

      const tl = gsap.timeline({
        defaults: { ease: "power2.inOut" },
        scrollTrigger: {
          trigger: "[data-showcase-stage]",
          start: "top top",
          end: `+=${n * 90}%`,
          scrub: 1,
          pin: true,
          snap: { snapTo: "labels", duration: { min: 0.2, max: 0.6 }, ease: "power1.inOut" },
        },
      });

      // entrada: o portátil vem do fundo e roda para a frente
      tl.from("[data-showcase-laptop]", { rotateX: 28, rotateY: -18, z: -300, opacity: 0.4, duration: 0.6 })
        .from(notes[0], { opacity: 0, x: 40, duration: 0.4 }, "<0.2")
        .addLabel("c0");

      for (let i = 1; i < n; i++) {
        const at = `c${i - 1}+=0.5`;
        tl.to("[data-showcase-laptop]", { scale: 1.06, rotateY: -6, duration: 0.35 }, at)
          .to(notes[i - 1], { opacity: 0, y: -40, duration: 0.35 }, at)
          .to(screens[i], { clipPath: "inset(0% 0 0 0)", duration: 0.6 }, `${at}+=0.1`)
          .to(screens[i - 1], { scale: 0.94, filter: "brightness(0.4)", duration: 0.6 }, `${at}+=0.1`)
          .to(notes[i], { opacity: 1, y: 0, duration: 0.4 }, `${at}+=0.4`)
          .to(dots[i], { backgroundColor: "#9956f6", scale: 1.4, duration: 0.2 }, `${at}+=0.4`)
          .to(dots[i - 1], { backgroundColor: "rgba(255,255,255,0.2)", scale: 1, duration: 0.2 }, `${at}+=0.4`)
          .to("[data-showcase-laptop]", { scale: 1, rotateY: -10, duration: 0.35 }, `${at}+=0.6`)
          .addLabel(`c${i}`);
      }

      // saída: a câmara afasta-se
      tl.to("[data-showcase-laptop]", { scale: 0.8, y: -60, opacity: 0, duration: 0.6 }, `c${n - 1}+=0.6`).to(
        notes[n - 1],
        { opacity: 0, duration: 0.4 },
        "<",
      );
    });
  }, []);
  useScene(root, setup);

  return (
    <section id="produto" ref={root} className="relative scroll-mt-20 bg-[#0d0d0d] text-white">
      <div className="mx-auto max-w-6xl px-5 pt-24 sm:px-8 lg:pt-28">
        <p className="text-xs font-bold tracking-[0.25em] text-[#b57bff] uppercase">O produto, a funcionar</p>
        <h2 className="mt-4 max-w-3xl text-4xl leading-[1.05] font-black tracking-tight text-balance sm:text-5xl">
          Não é uma maquete. É o MindSchool verdadeiro.
        </h2>
        <p className="mt-4 max-w-2xl text-white/60">
          Ecrãs reais do sistema, com os dados fictícios da escola de demonstração.
        </p>
      </div>

      {/* desktop: portátil fixo, ecrã sincronizado com o scroll */}
      <div data-showcase-stage className="relative hidden h-[100svh] items-center overflow-hidden motion-safe:lg:flex">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(ellipse_55%_55%_at_38%_55%,rgba(153,86,246,0.22),transparent_70%)]"
        />
        <div className="relative mx-auto grid w-full max-w-7xl grid-cols-[1.55fr_1fr] items-center gap-12 px-8">
          <div className="[perspective:1600px]">
            <div data-showcase-laptop className="will-change-transform [transform:rotateY(-10deg)]">
              <Laptop>
                {SHOWCASE.map((c, i) => (
                  <div key={c.id} data-screen className="absolute inset-0 will-change-[clip-path]" style={{ zIndex: i }}>
                    <ScreenImage shot={c.shot} sizes="(min-width: 1024px) 1100px, 100vw" />
                  </div>
                ))}
              </Laptop>
            </div>
          </div>

          <div className="relative h-[340px]">
            {SHOWCASE.map((c) => (
              <div key={c.id} data-note className="absolute inset-0">
                <Glass className="p-7">
                  <p className="text-xs font-bold tracking-[0.2em] text-[#b57bff] uppercase">{c.kicker}</p>
                  <h3 className="mt-3 text-2xl leading-tight font-black tracking-tight">{c.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-white/65">{c.description}</p>
                  <ul className="mt-5 space-y-2">
                    {c.points.map((p) => (
                      <li key={p} className="flex items-center gap-2.5 text-sm text-white/80">
                        <Check className="size-4 text-[#b57bff]" />
                        {p}
                      </li>
                    ))}
                  </ul>
                </Glass>
              </div>
            ))}
            <div className="absolute -bottom-10 left-0 flex gap-2">
              {SHOWCASE.map((c, i) => (
                <span
                  key={c.id}
                  data-dot
                  className="size-2 rounded-full"
                  style={{ backgroundColor: i === 0 ? "#9956f6" : "rgba(255,255,255,0.2)" }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* telemóvel e movimento reduzido: capítulos em sequência */}
      <div className="mx-auto max-w-6xl space-y-16 px-5 py-16 sm:px-8 motion-safe:lg:hidden">
        {SHOWCASE.map((c) => (
          <article key={c.id} className="grid items-center gap-8 lg:grid-cols-[1.4fr_1fr]">
            <Laptop>
              <ScreenImage shot={c.shot} sizes="(min-width: 1024px) 700px, 100vw" />
            </Laptop>
            <div>
              <p className="text-xs font-bold tracking-[0.2em] text-[#b57bff] uppercase">{c.kicker}</p>
              <h3 className="mt-3 text-2xl font-black tracking-tight">{c.title}</h3>
              <p className="mt-3 text-white/65">{c.description}</p>
              <ul className="mt-4 space-y-2">
                {c.points.map((p) => (
                  <li key={p} className="flex items-center gap-2.5 text-sm text-white/80">
                    <Check className="size-4 text-[#b57bff]" />
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
