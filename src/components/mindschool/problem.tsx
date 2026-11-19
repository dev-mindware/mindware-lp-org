"use client";

import { useCallback, useRef } from "react";
import {
  BookOpen,
  FileSpreadsheet,
  FileText,
  MessageCircle,
  NotebookPen,
  Phone,
  Receipt,
  Table2,
  type LucideIcon,
} from "lucide-react";
import { MindSchoolMark } from "./devices";
import { DESKTOP, MOBILE, deltaToCenter, gsap, useScene } from "./motion";

/** Fragmentos da gestão dispersa: posição (%), profundidade e rotação no espaço. */
const FRAGMENTS: {
  icon: LucideIcon;
  label: string;
  hint: string;
  left: number;
  top: number;
  z: number;
  r: number;
}[] = [
  { icon: FileSpreadsheet, label: "Propinas.xlsx", hint: "versão final (3)", left: 8, top: 16, z: 120, r: -8 },
  { icon: NotebookPen, label: "Caderno de faltas", hint: "7.ª classe A", left: 70, top: 10, z: -60, r: 6 },
  { icon: Receipt, label: "Recibos em papel", hint: "talão n.º 0412", left: 80, top: 52, z: 80, r: -5 },
  { icon: MessageCircle, label: "Comprovativo", hint: "enviado no WhatsApp", left: 4, top: 60, z: -40, r: 7 },
  { icon: Table2, label: "Pauta à mão", hint: "médias por calcular", left: 30, top: 78, z: 60, r: -4 },
  { icon: FileText, label: "Declaração.docx", hint: "por imprimir", left: 58, top: 80, z: -90, r: 5 },
  { icon: Phone, label: "Ligar aos pais", hint: "14 chamadas pendentes", left: 40, top: 6, z: 30, r: 3 },
  { icon: BookOpen, label: "Mapas do MED", hint: "prazo amanhã", left: 88, top: 28, z: -120, r: -9 },
];

const PAINS = [
  "Informação dispersa por cadernos, folhas e telemóveis",
  "Processos administrativos que demoram dias",
  "Pouca visibilidade sobre propinas e dívidas",
  "Notas e pautas calculadas à mão",
  "Comunicação fragmentada com as famílias",
];

/** Cena 02 — The Problem: a desordem converge para um único ponto, o MindSchool. */
export function Problem() {
  const root = useRef<HTMLElement>(null);

  const setup = useCallback((mm: ReturnType<typeof gsap.matchMedia>, el: HTMLElement) => {
    mm.add(DESKTOP, () => {
      const frags = gsap.utils.toArray<HTMLElement>("[data-frag]", el);
      const core = el.querySelector("[data-core]") as HTMLElement;

      // deriva lenta enquanto a cena está visível
      frags.forEach((f, i) => {
        gsap.to(f.firstElementChild, {
          y: i % 2 ? 14 : -14,
          rotate: i % 2 ? 2 : -2,
          duration: 3 + (i % 3),
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: "[data-problem-stage]",
          start: "top top",
          end: "+=160%",
          scrub: 1,
          pin: true,
          invalidateOnRefresh: true,
        },
      });

      tl.from("[data-pain]", { opacity: 0, x: -30, stagger: 0.08, duration: 0.3 }, 0)
        .to(
          frags,
          {
            x: (_i, f: HTMLElement) => deltaToCenter(f, core).x,
            y: (_i, f: HTMLElement) => deltaToCenter(f, core).y,
            z: 0,
            rotate: 0,
            scale: 0.15,
            opacity: 0,
            ease: "power3.in",
            stagger: 0.04,
            duration: 1,
          },
          0.45,
        )
        .to("[data-problem-copy]", { opacity: 0, y: -40, duration: 0.4 }, 0.9)
        .fromTo(
          core,
          { scale: 0.2, opacity: 0, rotateY: -90 },
          { scale: 1, opacity: 1, rotateY: 0, ease: "back.out(1.6)", duration: 0.6 },
          1.25,
        )
        .fromTo("[data-core-ring]", { scale: 0.4, opacity: 0 }, { scale: 1, opacity: 1, stagger: 0.1, duration: 0.6 }, 1.3)
        .from("[data-problem-answer]", { opacity: 0, y: 40, duration: 0.5 }, 1.55);
    });

    mm.add(MOBILE, () => {
      gsap.from("[data-pain], [data-frag-chip]", {
        opacity: 0,
        y: 24,
        stagger: 0.06,
        duration: 0.6,
        ease: "power2.out",
        scrollTrigger: { trigger: el, start: "top 70%" },
      });
    });
  }, []);
  useScene(root, setup);

  return (
    <section id="problema" ref={root} className="relative scroll-mt-20 bg-[#0d0d0d] text-white">
      <div data-problem-stage className="relative overflow-hidden lg:h-[100svh]">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(ellipse_50%_50%_at_50%_50%,rgba(153,86,246,0.12),transparent_70%)]"
        />

        {/* desordem em 3D (desktop) */}
        <div aria-hidden="true" className="absolute inset-0 hidden [perspective:1200px] lg:block">
          {FRAGMENTS.map((f) => (
            <div
              key={f.label}
              data-frag
              className="absolute will-change-transform"
              style={{
                left: `${f.left}%`,
                top: `${f.top}%`,
                transform: `translateZ(${f.z}px) rotate(${f.r}deg)`,
              }}
            >
              <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.05] px-4 py-3 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.8)] backdrop-blur-md">
                <span className="grid size-9 place-items-center rounded-lg bg-white/[0.06] text-white/70">
                  <f.icon className="size-4.5" />
                </span>
                <span className="text-left">
                  <span className="block text-sm font-semibold text-white/85">{f.label}</span>
                  <span className="block text-xs text-white/40">{f.hint}</span>
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* núcleo: onde tudo converge */}
        <div className="pointer-events-none absolute inset-0 hidden items-center justify-center [perspective:900px] lg:flex">
          <div data-core className="relative grid size-40 place-items-center">
            <span data-core-ring className="absolute inset-[-40%] rounded-full border border-[#9956f6]/25" />
            <span data-core-ring className="absolute inset-[-90%] rounded-full border border-[#9956f6]/12" />
            <span className="absolute inset-0 rounded-full bg-[#9956f6]/30 blur-3xl" />
            <MindSchoolMark className="relative size-32 drop-shadow-[0_0_40px_rgba(153,86,246,0.9)]" />
          </div>
        </div>

        <div className="relative mx-auto flex h-full max-w-6xl flex-col justify-center px-5 py-24 sm:px-8 lg:py-0">
          <div data-problem-copy className="max-w-md lg:rounded-2xl lg:bg-[#0d0d0d]/70 lg:p-8 lg:backdrop-blur-sm">
            <p className="text-xs font-bold tracking-[0.25em] text-[#b57bff] uppercase">O problema</p>
            <h2 className="mt-4 text-4xl leading-[1.05] font-black tracking-tight text-balance sm:text-5xl">
              Gerir uma escola não deveria ser complicado.
            </h2>
            <ul className="mt-7 space-y-3">
              {PAINS.map((p) => (
                <li key={p} data-pain className="flex gap-3 text-white/70">
                  <span className="mt-2 size-1.5 shrink-0 rounded-full bg-[#9956f6]" />
                  {p}
                </li>
              ))}
            </ul>

            {/* fragmentos em lista (telemóvel e movimento reduzido) */}
            <div className="mt-8 flex flex-wrap gap-2 lg:hidden">
              {FRAGMENTS.map((f) => (
                <span
                  key={f.label}
                  data-frag-chip
                  className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs text-white/60"
                >
                  <f.icon className="size-3.5" />
                  {f.label}
                </span>
              ))}
            </div>
          </div>

          <p
            data-problem-answer
            className="pointer-events-none mt-10 text-center text-2xl font-bold tracking-tight text-white/90 lg:absolute lg:inset-x-0 lg:bottom-[14%] lg:mt-0 lg:text-3xl"
          >
            E se tudo convergisse <span className="text-[#b57bff]">num só lugar?</span>
          </p>
        </div>
      </div>
    </section>
  );
}
