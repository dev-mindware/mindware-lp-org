"use client";

import { useCallback, useRef } from "react";
import {
  BarChart3,
  Building2,
  GraduationCap,
  ShieldCheck,
  Users,
  Wallet,
  type LucideIcon,
} from "lucide-react";
import { Glass } from "./devices";
import { DESKTOP, EASE, MOBILE, deltaToCenter, glassBuild, gsap, scrubBuild, useScene } from "./motion";

const MODULES: { icon: LucideIcon; title: string; text: string; tags: string[] }[] = [
  {
    icon: Building2,
    title: "Gestão administrativa",
    text: "Anos lectivos, turmas, salas, horários e calendário da instituição.",
    tags: ["Turmas", "Horários", "Calendário"],
  },
  {
    icon: Users,
    title: "Gestão de alunos",
    text: "Candidaturas, matrículas, processos e encarregados num só registo.",
    tags: ["Matrículas", "Encarregados", "Excel"],
  },
  {
    icon: GraduationCap,
    title: "Gestão pedagógica",
    text: "Notas, pautas trimestrais, exames, conselhos de turma e sumários.",
    tags: ["Pautas", "Exames", "Sumários"],
  },
  {
    icon: Wallet,
    title: "Gestão financeira",
    text: "Propinas, facturas, multas de mora, recibos e comprovativos.",
    tags: ["Propinas", "Recibos", "Cobrança"],
  },
  {
    icon: ShieldCheck,
    title: "Utilizadores e permissões",
    text: "Cada papel vê e faz apenas o que lhe compete, com registo de auditoria.",
    tags: ["Papéis", "Auditoria", "2FA"],
  },
  {
    icon: BarChart3,
    title: "Relatórios e documentos",
    text: "Mapas do MED, relatórios financeiros, declarações e boletins em PDF.",
    tags: ["MED", "PDF", "Exportação"],
  },
];

/** Cena 03 — The Solution: o logótipo abre-se nos módulos, que se alinham numa interface. */
export function Solution() {
  const root = useRef<HTMLElement>(null);

  const setup = useCallback((mm: ReturnType<typeof gsap.matchMedia>, el: HTMLElement) => {
    mm.add(DESKTOP, () => {
      const panels = gsap.utils.toArray<HTMLElement>("[data-module]", el);
      const core = el.querySelector("[data-solution-core]") as HTMLElement;

      const tl = gsap.timeline({
        defaults: { ease: EASE.move },
        scrollTrigger: {
          trigger: "[data-solution-stage]",
          start: "top top",
          end: "+=190%",
          scrub: 0.8,
          pin: true,
        },
      });
      // medido antes de qualquer transformação: é só a origem curta da entrada
      const origins = panels.map((p) => deltaToCenter(p, core));

      // o título escreve-se frase a frase
      tl.fromTo(
        "[data-solution-title] > *",
        { opacity: 0, y: 40, rotateX: -45 },
        { opacity: 1, y: 0, rotateX: 0, stagger: 0.18, duration: 0.45 },
        0,
      );

      // cada módulo desdobra-se a partir do centro, com um percurso curto (35%)
      // para os painéis nunca se cruzarem, e constrói-se enquanto chega
      panels.forEach((p, i) => {
        const at = 0.55 + i * 0.16;
        tl.fromTo(
          p,
          {
            x: origins[i].x * 0.35,
            y: origins[i].y * 0.35,
            z: -180,
            rotateX: 18,
            opacity: 0.001,
          },
          { x: 0, y: 0, z: 0, rotateX: 0, opacity: 1, duration: 0.7, ease: EASE.enter },
          at,
        ).add(glassBuild(p), at + 0.05);
      });
      tl.to({}, { duration: 0.35 });
    });

    mm.add(MOBILE, () => {
      gsap.utils.toArray<HTMLElement>("[data-module]", el).forEach((p) => scrubBuild(p, glassBuild(p)));
    });
  }, []);
  useScene(root, setup);

  return (
    <section ref={root} className="relative bg-[#0d0d0d] text-white">
      <div data-solution-stage className="relative overflow-hidden py-24 lg:flex lg:h-[100svh] lg:items-center lg:py-0">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_50%_60%,rgba(153,86,246,0.16),transparent_70%)]"
        />
        <div className="relative mx-auto w-full max-w-6xl px-5 sm:px-8">
          <h2
            data-solution-title
            className="text-center text-4xl leading-[1.02] font-black tracking-tight [perspective:800px] sm:text-5xl lg:text-6xl"
          >
            <span className="inline-block">Uma instituição.</span>{" "}
            <span className="inline-block">Um ecossistema.</span>{" "}
            <span className="inline-block bg-gradient-to-r from-[#c9a2ff] to-[#9956f6] bg-clip-text text-transparent">
              Controlo total.
            </span>
          </h2>

          <div className="relative mt-12 [perspective:1400px] lg:mt-14">
            {/* centro de onde os módulos se desdobram (só referência de posição) */}
            <span data-solution-core aria-hidden="true" className="pointer-events-none absolute top-1/2 left-1/2 size-px" />

            <div data-module-grid className="grid gap-4 [transform-style:preserve-3d] sm:grid-cols-2 lg:grid-cols-3">
              {MODULES.map((m) => (
                <div key={m.title} data-module className="will-change-transform">
                  <Glass className="h-full p-6">
                    <div className="flex items-start justify-between">
                      <span className="grid size-11 place-items-center rounded-xl bg-gradient-to-br from-[#9956f6] to-[#5b2bb0] shadow-[0_8px_24px_-6px_rgba(153,86,246,0.8)]">
                        <m.icon className="size-5" />
                      </span>
                      <span className="mt-1 size-2 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.9)]" />
                    </div>
                    <h3 className="mt-5 text-lg font-bold">{m.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-white/60">{m.text}</p>
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {m.tags.map((t) => (
                        <span key={t} className="rounded-md bg-white/[0.06] px-2 py-0.5 text-[11px] font-medium text-white/55">
                          {t}
                        </span>
                      ))}
                    </div>
                  </Glass>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
