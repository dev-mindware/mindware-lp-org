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
import { Glass, MindSchoolMark } from "./devices";
import { DESKTOP, MOBILE, gsap, useScene } from "./motion";
import s from "./mindschool.module.css";

/** Intervenientes com acesso próprio no MindSchool (só o que está implementado). */
const ACTORS: { icon: LucideIcon; title: string; text: string; x: number; y: number }[] = [
  { icon: Briefcase, title: "Direcção", text: "Painel, finanças, relatórios e mapas do MED.", x: 16, y: 20 },
  { icon: ClipboardList, title: "Secretaria", text: "Matrículas, processos, declarações e certificados.", x: 84, y: 20 },
  { icon: BookOpenCheck, title: "Professores", text: "Lançamento de notas, sumários e assiduidade.", x: 10, y: 74 },
  { icon: UserRound, title: "Alunos", text: "Notas, horário, provas online e biblioteca.", x: 50, y: 92 },
  { icon: HeartHandshake, title: "Encarregados", text: "Propinas, comprovativos e aproveitamento do educando.", x: 90, y: 74 },
];

const CX = 50;
const CY = 48;

/** Cena 05 — The Ecosystem: linhas luminosas ligam cada interveniente ao centro. */
export function Ecosystem() {
  const root = useRef<HTMLElement>(null);

  const setup = useCallback((mm: ReturnType<typeof gsap.matchMedia>) => {
    mm.add(DESKTOP, () => {
      const tl = gsap.timeline({
        scrollTrigger: { trigger: "[data-eco-map]", start: "top 75%", end: "center 45%", scrub: 1 },
      });
      tl.from("[data-eco-core]", { scale: 0.3, opacity: 0, duration: 0.4 })
        .fromTo("[data-eco-line]", { strokeDashoffset: 1 }, { strokeDashoffset: 0, stagger: 0.08, duration: 0.6 }, 0.2)
        .from("[data-eco-node]", { opacity: 0, scale: 0.6, z: -200, stagger: 0.08, duration: 0.5, ease: "back.out(1.5)" }, 0.45);
    });
    mm.add(MOBILE, () => {
      gsap.from("[data-eco-item]", {
        opacity: 0,
        x: -24,
        stagger: 0.08,
        duration: 0.6,
        scrollTrigger: { trigger: "[data-eco-list]", start: "top 80%" },
      });
    });
  }, []);
  useScene(root, setup);

  return (
    <section id="ecossistema" ref={root} className="relative scroll-mt-20 overflow-hidden bg-[#0d0d0d] py-24 text-white lg:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold tracking-[0.25em] text-[#b57bff] uppercase">O ecossistema</p>
          <h2 className="mt-4 text-4xl leading-[1.05] font-black tracking-tight text-balance sm:text-5xl">
            Toda a comunidade escolar, ligada.
          </h2>
          <p className="mt-4 text-white/60">
            Cada pessoa entra com a sua conta e vê apenas o que lhe diz respeito. A
            informação lançada uma vez chega a quem precisa dela.
          </p>
        </div>

        {/* mapa (desktop) */}
        <div data-eco-map className="relative mx-auto mt-16 hidden aspect-[16/9] max-w-5xl [perspective:1200px] lg:block">
          <svg aria-hidden="true" viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 size-full overflow-visible">
            <defs>
              <linearGradient id="eco-line" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#c9a2ff" />
                <stop offset="100%" stopColor="#9956f6" />
              </linearGradient>
            </defs>
            {ACTORS.map((a) => (
              <g key={a.title}>
                <line
                  data-eco-line
                  x1={CX}
                  y1={CY}
                  x2={a.x}
                  y2={a.y}
                  pathLength={1}
                  stroke="url(#eco-line)"
                  strokeWidth={0.35}
                  strokeDasharray={1}
                  vectorEffect="non-scaling-stroke"
                  style={{ strokeWidth: 1.5 }}
                />
                <line
                  className={s.flow}
                  x1={CX}
                  y1={CY}
                  x2={a.x}
                  y2={a.y}
                  stroke="#e9d8ff"
                  strokeLinecap="round"
                  vectorEffect="non-scaling-stroke"
                  style={{ strokeWidth: 2, opacity: 0.55 }}
                />
              </g>
            ))}
          </svg>

          <div
            data-eco-core
            className="absolute grid size-32 -translate-x-1/2 -translate-y-1/2 place-items-center"
            style={{ left: `${CX}%`, top: `${CY}%` }}
          >
            <span className={`${s.pulse} absolute inset-0 rounded-full bg-[#9956f6]/35 blur-2xl`} />
            <span className="absolute inset-2 rounded-full border border-[#9956f6]/40 bg-[#0d0d0d]/80 backdrop-blur" />
            <MindSchoolMark className="relative size-16" />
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
