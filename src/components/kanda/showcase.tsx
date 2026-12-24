"use client";

import { useCallback, useRef } from "react";
import { Check } from "lucide-react";
import { SHOWCASE } from "@/data/kanda/site";
import { Glass, Laptop, ScreenImage } from "./devices";
import { DESKTOP, EASE, gsap, useScene } from "./motion";
import { SectionHead } from "./section-head";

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
      const pans = gsap.utils.toArray<HTMLElement>("[data-pan]", el);
      const notes = gsap.utils.toArray<HTMLElement>("[data-note]", el);
      const chapters = gsap.utils.toArray<HTMLElement>("[data-chapter]", el);
      const n = screens.length;
      const HOLD = 0.6; // tempo de leitura de cada capítulo

      gsap.set(screens.slice(1), { autoAlpha: 0 });
      gsap.set(notes.slice(1), { autoAlpha: 0 });
      gsap.set("[data-sweep]", { xPercent: -130 });

      // entrada: o portátil roda para a frente enquanto a cena sobe, para o
      // primeiro capítulo já estar legível quando o palco fica fixo
      gsap
        .timeline({
          defaults: { ease: "power2.out" },
          scrollTrigger: { trigger: "[data-showcase-stage]", start: "top 90%", end: "top top", scrub: 0.6 },
        })
        .fromTo("[data-showcase-enter]", { rotateX: 30, rotateY: -18, z: -300, opacity: 0 }, { rotateX: 0, rotateY: 0, z: 0, opacity: 1, duration: 1 }, 0)
        .fromTo("[data-showcase-side]", { opacity: 0, x: 48 }, { opacity: 1, x: 0, duration: 0.5 }, 0.45);

      const tl = gsap.timeline({
        defaults: { ease: EASE.move },
        scrollTrigger: {
          trigger: "[data-showcase-stage]",
          start: "top top",
          end: `+=${n * 85}%`,
          scrub: 0.6,
          pin: true,
          // sem inércia: um gesto rápido avança um capítulo, não salta vários
          snap: { snapTo: "labelsDirectional", inertia: false, duration: { min: 0.25, max: 0.7 }, delay: 0.05, ease: EASE.move },
        },
      });

      tl.addLabel("c0").to(pans[0], { scale: 1.045, yPercent: -1.5, ease: "none", duration: HOLD }, "c0");

      for (let i = 1; i < n; i++) {
        const at = `c${i - 1}+=${HOLD}`;
        tl
          // a câmara aproxima-se e um reflexo de luz atravessa o vidro
          .to("[data-showcase-laptop]", { scale: 1.035, duration: 0.45, ease: EASE.move }, at)
          .fromTo("[data-sweep]", { xPercent: -130 }, { xPercent: 230, duration: 0.75, ease: EASE.move, immediateRender: false }, at)
          // ecrã anterior recua e desfoca; o novo entra nítido
          // saídas aceleram e duram ~70% das entradas; entradas desaceleram e assentam
          .to(screens[i - 1], { autoAlpha: 0, scale: 0.965, filter: "blur(8px)", duration: 0.42, ease: EASE.exit }, `${at}+=0.12`)
          .fromTo(
            screens[i],
            { autoAlpha: 0, scale: 1.06, filter: "blur(12px)" },
            { autoAlpha: 1, scale: 1, filter: "blur(0px)", duration: 0.6, ease: EASE.enter, immediateRender: false },
            `${at}+=0.18`,
          )
          // texto e navegação de capítulos
          .to(notes[i - 1], { autoAlpha: 0, y: -24, filter: "blur(6px)", duration: 0.3, ease: EASE.exit }, at)
          .fromTo(
            notes[i],
            { autoAlpha: 0, y: 24, filter: "blur(6px)" },
            { autoAlpha: 1, y: 0, filter: "blur(0px)", duration: 0.45, ease: EASE.enter, immediateRender: false },
            // só depois de o texto anterior ter saído (0.35): nunca há dois textos sobrepostos
            `${at}+=0.4`,
          )
          .to("[data-rail-fill]", { scaleY: i / (n - 1), duration: 0.6 }, `${at}+=0.1`)
          .to(chapters[i - 1], { opacity: 0.4, x: 0, duration: 0.3 }, `${at}+=0.2`)
          .to(chapters[i], { opacity: 1, x: 6, duration: 0.3 }, `${at}+=0.3`)
          .to("[data-showcase-laptop]", { scale: 1, duration: 0.45, ease: EASE.move }, `${at}+=0.5`)
          .addLabel(`c${i}`)
          .to(pans[i], { scale: 1.045, yPercent: -1.5, ease: "none", duration: HOLD }, `c${i}`);
      }

      // ao longo de toda a cena o portátil roda devagar para a frente
      tl.fromTo("[data-showcase-tilt]", { rotateY: -12 }, { rotateY: -3, ease: "none", duration: tl.duration() }, 0);

      // o último capítulo sai com o scroll da página (sem fade, que deixava o
      // palco vazio). Etiqueta no fim, senão o encaixe puxava de volta quem sai.
      tl.addLabel("out");
    });
  }, []);
  useScene(root, setup);

  return (
    <section id="produto" ref={root} className="relative scroll-mt-20 bg-[#0d0d0d] text-white">
      <SectionHead className="mx-auto max-w-6xl px-5 pt-24 sm:px-8 lg:pt-28">
        <p className="text-xs font-bold tracking-[0.25em] text-[#b57bff] uppercase">O produto, a funcionar</p>
        <h2 className="mt-4 max-w-3xl text-4xl leading-[1.05] font-black tracking-tight text-balance sm:text-5xl">
          Não é uma maquete. É o Kanda verdadeiro.
        </h2>
        <p className="mt-4 max-w-2xl text-white/60">
          Ecrãs reais do sistema, com os dados fictícios da instituição de demonstração.
        </p>
      </SectionHead>

      {/* desktop: portátil fixo, ecrã sincronizado com o scroll */}
      <div data-showcase-stage className="relative hidden h-[100svh] items-center overflow-hidden motion-safe:lg:flex">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(ellipse_55%_55%_at_38%_55%,rgba(153,86,246,0.22),transparent_70%)]"
        />
        <div className="relative mx-auto grid w-full max-w-[1400px] grid-cols-[1.7fr_1fr] items-center gap-14 px-8">
          <div className="[perspective:1800px]">
            <div data-showcase-enter className="[transform-style:preserve-3d]">
            <div data-showcase-tilt className="[transform-style:preserve-3d]">
              <div data-showcase-laptop className="will-change-transform">
                <Laptop>
                  {SHOWCASE.map((c, i) => (
                    <div key={c.id} data-screen className="absolute inset-0 overflow-hidden will-change-transform" style={{ zIndex: i }}>
                      <div data-pan className="h-full origin-top will-change-transform">
                        <ScreenImage shot={c.shot} sizes="(min-width: 1024px) 1400px, 100vw" />
                      </div>
                    </div>
                  ))}
                  <div
                    data-sweep
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 left-0 z-20 w-1/2 bg-[linear-gradient(100deg,transparent_0%,rgba(201,162,255,0.10)_35%,rgba(255,255,255,0.22)_50%,rgba(201,162,255,0.10)_65%,transparent_100%)] mix-blend-screen"
                  />
                </Laptop>
              </div>
            </div>
            </div>
          </div>

          <div data-showcase-side>
            <nav data-showcase-nav aria-label="Capítulos" className="relative mb-6 pl-5">
              <span className="absolute top-1 bottom-1 left-0 w-px bg-white/10" />
              <span data-rail-fill className="absolute top-1 bottom-1 left-0 w-px origin-top scale-y-0 bg-gradient-to-b from-[#c9a2ff] to-[#9956f6]" />
              <ol className="space-y-2">
                {SHOWCASE.map((c, i) => (
                  <li
                    key={c.id}
                    data-chapter
                    className="text-[11px] font-bold tracking-[0.2em] text-white uppercase"
                    style={{ opacity: i === 0 ? 1 : 0.4, transform: i === 0 ? "translateX(6px)" : undefined }}
                  >
                    {c.kicker}
                  </li>
                ))}
              </ol>
            </nav>

            <div className="relative h-[330px]">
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
