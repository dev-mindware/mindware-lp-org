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
import { Glass, MindSchoolMark } from "./devices";
import { DESKTOP, MOBILE, deltaToCenter, gsap, useScene } from "./motion";

const MODULES: { icon: LucideIcon; title: string; text: string; tags: string[] }[] = [
  {
    icon: Building2,
    title: "Gestão administrativa",
    text: "Anos lectivos, turmas, salas, horários e calendário da escola.",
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
        scrollTrigger: {
          trigger: "[data-solution-stage]",
          start: "top top",
          end: "+=150%",
          scrub: 1,
          pin: true,
          invalidateOnRefresh: true,
        },
      });

      tl.from("[data-solution-title] > *", { opacity: 0, y: 50, rotateX: -50, stagger: 0.12, duration: 0.5 }, 0)
        .fromTo(core, { scale: 1.6, opacity: 1 }, { scale: 0.6, opacity: 0, duration: 0.6, ease: "power2.in" }, 0.35)
        .from(
          panels,
          {
            x: (_i, p: HTMLElement) => deltaToCenter(p, core).x,
            y: (_i, p: HTMLElement) => deltaToCenter(p, core).y,
            z: -400,
            rotateX: 35,
            rotateY: (i: number) => (i % 3 === 0 ? 40 : i % 3 === 2 ? -40 : 0),
            scale: 0.3,
            opacity: 0,
            stagger: 0.06,
            duration: 1,
            ease: "power3.out",
          },
          0.5,
        )
        // "exploded UI": os painéis afastam-se e voltam a encaixar
        .to(panels, { z: 60, stagger: { each: 0.03, from: "center" }, duration: 0.3, ease: "sine.inOut" }, 1.55)
        .to(panels, { z: 0, duration: 0.3, ease: "sine.inOut" }, 1.85);
    });

    mm.add(MOBILE, () => {
      gsap.from("[data-module]", {
        opacity: 0,
        y: 40,
        scale: 0.96,
        stagger: 0.08,
        duration: 0.7,
        ease: "power3.out",
        scrollTrigger: { trigger: "[data-module-grid]", start: "top 80%" },
      });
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
            <span className="inline-block">Uma escola.</span>{" "}
            <span className="inline-block">Um ecossistema.</span>{" "}
            <span className="inline-block bg-gradient-to-r from-[#c9a2ff] to-[#9956f6] bg-clip-text text-transparent">
              Controlo total.
            </span>
          </h2>

          <div className="relative mt-12 [perspective:1400px] lg:mt-14">
            <div
              data-solution-core
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-1/2 z-10 hidden size-28 -translate-x-1/2 -translate-y-1/2 opacity-0 lg:block"
            >
              <span className="absolute inset-0 rounded-full bg-[#9956f6]/40 blur-3xl" />
              <MindSchoolMark className="relative size-28" />
            </div>

            <div data-module-grid className="grid gap-4 [transform-style:preserve-3d] sm:grid-cols-2 lg:grid-cols-3">
              {MODULES.map((m) => (
                <div key={m.title} data-module className="will-change-transform">
                  <Glass className="h-full p-6 transition-colors hover:border-[#9956f6]/40">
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
