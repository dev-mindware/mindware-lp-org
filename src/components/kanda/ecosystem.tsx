"use client";

import { useCallback, useRef } from "react";
import {
  BookOpenCheck,
  Briefcase,
  ClipboardList,
  HeartHandshake,
  UserRound,
  type LucideIcon,
} from "lucide-react";
import { Glass, KandaMark } from "./devices";
import { DESKTOP, EASE, MOBILE, ScrollTrigger, buildOnEnter, glassBuild, gsap, useScene } from "./motion";
import { SectionHead } from "./section-head";

/** Intervenientes com acesso próprio no Kanda (só o que está implementado). */
const ACTORS: { icon: LucideIcon; title: string; text: string; x: number; y: number }[] = [
  { icon: Briefcase, title: "Direcção", text: "Painel, finanças, relatórios e mapas do MED.", x: 16, y: 20 },
  { icon: ClipboardList, title: "Secretaria", text: "Matrículas, processos, declarações e certificados.", x: 84, y: 20 },
  { icon: BookOpenCheck, title: "Professores", text: "Lançamento de notas, sumários e assiduidade.", x: 10, y: 74 },
  { icon: UserRound, title: "Alunos", text: "Notas, horário, provas online e biblioteca.", x: 50, y: 92 },
  { icon: HeartHandshake, title: "Encarregados", text: "Propinas, comprovativos e aproveitamento do educando.", x: 90, y: 74 },
];

const CX = 50;
const CY = 48;

/** Coordenadas do SVG (1600×900, a proporção do mapa) a partir das percentagens. */
const px = (x: number) => x * 16;
const py = (y: number) => y * 9;

/** Impulso de luz escondido antes do centro (`HIDDEN_IN`) ou para lá do cartão (`HIDDEN_OUT`). */
const HIDDEN_IN = 14;
const HIDDEN_OUT = -100;

/**
 * Cena 05 — The Ecosystem: as linhas ligam cada interveniente ao centro e,
 * depois de montado, o mapa mostra a frase da secção: a informação que uma
 * pessoa lança chega ao centro e de lá segue para todas as outras.
 */
export function Ecosystem() {
  const root = useRef<HTMLElement>(null);

  const setup = useCallback((mm: ReturnType<typeof gsap.matchMedia>, el: HTMLElement) => {
    mm.add(DESKTOP, () => {
      const lines = gsap.utils.toArray<SVGLineElement>("[data-eco-line]", el);
      const flows = gsap.utils.toArray<SVGLineElement>("[data-eco-flow]", el);
      const nodes = gsap.utils.toArray<HTMLElement>("[data-eco-node]", el);

      const edges = nodes.map((node) => node.querySelector("[data-glass-edge]"));

      // ciclo: um interveniente de cada vez lança, o centro recebe e distribui
      const loop = gsap.timeline({ repeat: -1, paused: true, defaults: { ease: EASE.move, immediateRender: false } });
      flows.forEach((flow, i) => {
        const at = i * 2.8;
        const isOther = (_: unknown, j: number) => j !== i;
        loop
          .fromTo(edges[i], { opacity: 0 }, { opacity: 1, duration: 0.3, repeat: 1, yoyo: true, repeatDelay: 0.3 }, at)
          .fromTo(flow, { strokeDashoffset: HIDDEN_OUT }, { strokeDashoffset: HIDDEN_IN, duration: 0.8 }, at + 0.2)
          .fromTo("[data-eco-glow]", { scale: 1, opacity: 0.6 }, { scale: 1.5, opacity: 1, duration: 0.3, repeat: 1, yoyo: true }, at + 0.8)
          .fromTo(flows.filter(isOther), { strokeDashoffset: HIDDEN_IN }, { strokeDashoffset: HIDDEN_OUT, duration: 0.8 }, at + 1.05)
          .fromTo(edges.filter(isOther), { opacity: 0 }, { opacity: 0.7, duration: 0.25, repeat: 1, yoyo: true, repeatDelay: 0.2 }, at + 1.6);
      });
      loop.to({}, { duration: 0.5 });

      let built = false;
      const view = ScrollTrigger.create({
        trigger: "[data-eco-map]",
        start: "top bottom",
        end: "bottom top",
        onToggle: ({ isActive }) => loop.paused(!(built && isActive)),
      });

      const tl = gsap.timeline({
        defaults: { ease: EASE.move },
        onComplete: () => {
          built = true;
          loop.paused(!view.isActive);
        },
      });
      // o núcleo forma-se: anel desenha-se, a marca revela-se do centro
      tl.fromTo("[data-eco-ring]", { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.6 }, 0)
        .fromTo("[data-eco-disc]", { opacity: 0 }, { opacity: 1, duration: 0.3 }, 0.1)
        .fromTo(
          "[data-eco-mark]",
          { clipPath: "circle(0% at 50% 50%)" },
          { clipPath: "circle(75% at 50% 50%)", duration: 0.5 },
          0.15,
        );
      // cada linha sai do centro e, quando chega, o cartão do interveniente constrói-se
      lines.forEach((line, i) => {
        const at = 0.45 + i * 0.12;
        tl.fromTo(line, { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.5 }, at).add(glassBuild(nodes[i]), at + 0.35);
      });
      buildOnEnter(el.querySelector("[data-eco-map]") as HTMLElement, tl, { start: "top 65%" });
    });
    mm.add(MOBILE, () => {
      gsap.utils.toArray<HTMLElement>("[data-eco-item]", el).forEach((item) => {
        const card = item.querySelector("[data-glass]");
        if (card) buildOnEnter(item, glassBuild(card));
      });
    });
  }, []);
  useScene(root, setup);

  return (
    <section id="ecossistema" ref={root} className="relative scroll-mt-20 overflow-hidden bg-[#0d0d0d] py-24 text-white lg:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHead className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold tracking-[0.25em] text-[#b57bff] uppercase">O ecossistema</p>
          <h2 className="mt-4 text-4xl leading-[1.05] font-black tracking-tight text-balance sm:text-5xl">
            Toda a comunidade educativa, ligada.
          </h2>
          <p className="mt-4 text-white/60">
            Cada pessoa entra com a sua conta e vê apenas o que lhe diz respeito. A
            informação lançada uma vez chega a quem precisa dela.
          </p>
        </SectionHead>

        {/* mapa (desktop) */}
        <div data-eco-map className="relative mx-auto mt-16 hidden aspect-[16/9] max-w-5xl [perspective:1200px] lg:block">
          <svg aria-hidden="true" viewBox="0 0 1600 900" className="absolute inset-0 size-full overflow-visible">
            <defs>
              {/* em coordenadas do mapa: por objecto, a linha vertical ficava sem cor */}
              <radialGradient id="eco-line" gradientUnits="userSpaceOnUse" cx={px(CX)} cy={py(CY)} r={700}>
                <stop offset="0%" stopColor="#c9a2ff" stopOpacity={0.75} />
                <stop offset="100%" stopColor="#9956f6" stopOpacity={0.45} />
              </radialGradient>
            </defs>
            {ACTORS.map((a) => (
              <g key={a.title}>
                <line
                  data-eco-line
                  x1={px(CX)}
                  y1={py(CY)}
                  x2={px(a.x)}
                  y2={py(a.y)}
                  pathLength={1}
                  stroke="url(#eco-line)"
                  strokeWidth={2}
                  strokeDasharray={1}
                />
                <line
                  data-eco-flow
                  x1={px(CX)}
                  y1={py(CY)}
                  x2={px(a.x)}
                  y2={py(a.y)}
                  pathLength={100}
                  stroke="#f0e4ff"
                  strokeWidth={5}
                  strokeDasharray="12 300"
                  strokeDashoffset={HIDDEN_IN}
                  style={{ filter: "drop-shadow(0 0 8px rgba(181,123,255,0.95))" }}
                />
              </g>
            ))}
          </svg>

          <div
            data-eco-core
            className="absolute grid size-32 -translate-x-1/2 -translate-y-1/2 place-items-center"
            style={{ left: `${CX}%`, top: `${CY}%` }}
          >
            <span data-eco-glow className="absolute inset-0 rounded-full bg-[#9956f6]/45 opacity-60 blur-2xl" />
            <span data-eco-disc className="absolute inset-2 rounded-full bg-[#0d0d0d]/85 backdrop-blur" />
            <svg aria-hidden="true" viewBox="0 0 100 100" className="absolute inset-2 size-[calc(100%-1rem)] -rotate-90">
              <circle data-eco-ring cx="50" cy="50" r="49" fill="none" stroke="rgba(181,123,255,0.7)" strokeWidth="1" pathLength={1} strokeDasharray={1} />
            </svg>
            <div data-eco-mark className="relative">
              <KandaMark className="size-16" />
            </div>
          </div>

          {ACTORS.map((a) => (
            <div
              key={a.title}
              data-eco-node
              className="absolute w-56 -translate-x-1/2 -translate-y-1/2"
              style={{ left: `${a.x}%`, top: `${a.y}%` }}
            >
              <Glass className="p-4">
                <div className="flex items-center gap-3">
                  <span className="grid size-10 place-items-center rounded-xl bg-[#9956f6]/15 text-[#c9a2ff] ring-1 ring-[#9956f6]/30">
                    <a.icon className="size-5" />
                  </span>
                  <h3 className="font-bold">{a.title}</h3>
                </div>
                <p className="mt-2.5 text-xs leading-relaxed text-white/60">{a.text}</p>
              </Glass>
            </div>
          ))}
        </div>

        {/* lista (telemóvel) */}
        <ol data-eco-list className="relative mt-12 space-y-4 border-l border-[#9956f6]/30 pl-6 lg:hidden">
          {ACTORS.map((a) => (
            <li key={a.title} data-eco-item className="relative">
              <span className="absolute top-4 -left-[31px] size-2.5 rounded-full bg-[#9956f6] shadow-[0_0_12px_rgba(153,86,246,0.9)]" />
              <Glass className="p-4">
                <div className="flex items-center gap-3">
                  <a.icon className="size-5 text-[#c9a2ff]" />
                  <h3 className="font-bold">{a.title}</h3>
                </div>
                <p className="mt-2 text-sm text-white/60">{a.text}</p>
              </Glass>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
