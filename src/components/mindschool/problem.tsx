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
import { Glass, MindSchoolMark } from "./devices";
import { DESKTOP, EASE, MOBILE, deltaToCenter, glassBuild, gsap, scrubBuild, useScene } from "./motion";

/**
 * Fragmentos da gestão dispersa. Ficam só na metade direita do ecrã (left ≥ 52%),
 * para nunca passarem por cima do texto, que vive à esquerda.
 */
const FRAGMENTS: {
  icon: LucideIcon;
  label: string;
  hint: string;
  left: number;
  top: number;
  z: number;
  r: number;
}[] = [
  { icon: FileSpreadsheet, label: "Propinas.xlsx", hint: "versão final (3)", left: 56, top: 14, z: 80, r: -6 },
  { icon: NotebookPen, label: "Caderno de faltas", hint: "7.ª classe A", left: 78, top: 9, z: -60, r: 5 },
  { icon: Phone, label: "Ligar aos pais", hint: "14 chamadas pendentes", left: 86, top: 31, z: 40, r: -4 },
  { icon: BookOpen, label: "Mapas do MED", hint: "prazo amanhã", left: 53, top: 36, z: -110, r: 7 },
  { icon: Receipt, label: "Recibos em papel", hint: "talão n.º 0412", left: 82, top: 55, z: 90, r: -7 },
  { icon: MessageCircle, label: "Comprovativo", hint: "enviado no WhatsApp", left: 58, top: 62, z: -40, r: 6 },
  { icon: Table2, label: "Pauta à mão", hint: "médias por calcular", left: 74, top: 79, z: 60, r: -3 },
  { icon: FileText, label: "Declaração.docx", hint: "por imprimir", left: 54, top: 84, z: -80, r: 4 },
];

const PAINS = [
  "Informação dispersa por cadernos, folhas e telemóveis",
  "Processos administrativos que demoram dias",
  "Pouca visibilidade sobre propinas e dívidas",
  "Notas e pautas calculadas à mão",
  "Comunicação fragmentada com as famílias",
];

const ANSWER = ["E", "se", "tudo", "convergisse", "num", "só", "lugar?"];

/**
 * Cena 02 — The Problem. Tudo acontece ao ritmo do scroll, por esta ordem:
 * o texto escreve-se linha a linha, os fragmentos constroem-se um a um, depois
 * convergem para o centro, o texto sai e o logótipo forma-se (anéis a desenhar).
 */
export function Problem() {
  const root = useRef<HTMLElement>(null);

  const setup = useCallback((mm: ReturnType<typeof gsap.matchMedia>, el: HTMLElement) => {
    mm.add(DESKTOP, () => {
      const frags = gsap.utils.toArray<HTMLElement>("[data-frag]", el);
      const core = el.querySelector("[data-core]") as HTMLElement;

      const tl = gsap.timeline({
        defaults: { ease: EASE.move },
        scrollTrigger: {
          trigger: "[data-problem-stage]",
          start: "top top",
          end: "+=220%",
          scrub: 0.8,
          pin: true,
          invalidateOnRefresh: true,
        },
      });

      // 1. o texto escreve-se
      tl.fromTo("[data-problem-kicker], [data-problem-title]", { opacity: 0, y: 24 }, { opacity: 1, y: 0, stagger: 0.1, duration: 0.3, ease: EASE.enter }, 0)
        .fromTo(
          "[data-pain]",
          { opacity: 0, clipPath: "inset(0% 100% 0% 0%)" },
          { opacity: 1, clipPath: "inset(0% 0% 0% 0%)", stagger: { amount: 0.5 }, duration: 0.35, ease: EASE.enter },
          0.2,
        );

      // 2. cada fragmento constrói-se no seu lugar
      frags.forEach((f, i) => tl.add(glassBuild(f), 0.25 + i * 0.09));

      // 3. convergem para o centro (só metade direita: não cruzam o texto)
      tl.to(
        frags,
        {
          x: (_i, f: HTMLElement) => deltaToCenter(f, core).x,
          y: (_i, f: HTMLElement) => deltaToCenter(f, core).y,
          z: 0,
          rotate: 0,
          scale: 0.2,
          opacity: 0,
          stagger: 0.05,
          duration: 0.8,
          ease: EASE.exit,
        },
        1.7,
      )
        // 4. o texto sai antes de o logótipo nascer
        .to("[data-problem-copy]", { opacity: 0, y: -30, duration: 0.25, ease: EASE.exit }, 2.3)
        // 5. o logótipo forma-se: anéis desenham-se, a marca revela-se do centro
        //    e o brilho chega depois da marca (follow-through)
        .fromTo("[data-core-ring]", { strokeDashoffset: 1 }, { strokeDashoffset: 0, stagger: 0.12, duration: 0.6 }, 2.35)
        .fromTo(
          "[data-core-mark]",
          { clipPath: "circle(0% at 50% 50%)", scale: 0.85 },
          { clipPath: "circle(75% at 50% 50%)", scale: 1, duration: 0.6, ease: EASE.enter },
          2.45,
        )
        .fromTo("[data-core-glow]", { opacity: 0, scale: 0.4 }, { opacity: 1, scale: 1, duration: 0.6, ease: EASE.enter }, 2.55)
        // 6. a pergunta escreve-se palavra a palavra
        .fromTo("[data-answer-word]", { opacity: 0, y: 18 }, { opacity: 1, y: 0, stagger: 0.06, duration: 0.3, ease: EASE.enter }, 2.85)
        .to({}, { duration: 0.3 });
    });

    mm.add(MOBILE, () => {
      gsap.utils.toArray<HTMLElement>("[data-pain], [data-frag-chip], [data-problem-answer]", el).forEach((item) =>
        scrubBuild(
          item,
          gsap.timeline().fromTo(item, { opacity: 0, clipPath: "inset(0% 100% 0% 0%)" }, { opacity: 1, clipPath: "inset(0% 0% 0% 0%)", ease: EASE.enter }),
          "top 92%",
          "top 72%",
        ),
      );
    });
  }, []);
  useScene(root, setup);

  return (
    <section id="problema" ref={root} className="relative scroll-mt-20 bg-[#0d0d0d] text-white">
      <div data-problem-stage className="relative overflow-hidden lg:h-[100svh]">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(ellipse_45%_50%_at_70%_50%,rgba(153,86,246,0.12),transparent_70%)]"
        />

        {/* desordem em 3D (desktop), na metade direita */}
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
              <Glass className="rounded-xl px-4 py-3">
                <div className="flex items-center gap-3">
                  <span className="grid size-9 place-items-center rounded-lg bg-white/[0.06] text-white/70">
                    <f.icon className="size-4.5" />
                  </span>
                  <span className="text-left">
                    <span className="block text-sm font-semibold text-white/85">{f.label}</span>
                    <span className="block text-xs text-white/40">{f.hint}</span>
                  </span>
                </div>
              </Glass>
            </div>
          ))}
        </div>

        {/* núcleo: onde tudo converge */}
        <div className="pointer-events-none absolute inset-0 hidden items-center justify-center lg:flex">
          <div data-core className="relative grid size-40 place-items-center">
            <svg aria-hidden="true" viewBox="0 0 200 200" className="absolute inset-[-60%] size-[220%] overflow-visible">
              <circle data-core-ring cx="100" cy="100" r="70" fill="none" stroke="rgba(153,86,246,0.45)" strokeWidth="0.8" pathLength={1} strokeDasharray={1} />
              <circle data-core-ring cx="100" cy="100" r="96" fill="none" stroke="rgba(153,86,246,0.22)" strokeWidth="0.6" pathLength={1} strokeDasharray={1} />
            </svg>
            <span data-core-glow className="absolute inset-0 rounded-full bg-[#9956f6]/30 blur-3xl" />
            <div data-core-mark className="relative">
              <MindSchoolMark className="size-32 drop-shadow-[0_0_40px_rgba(153,86,246,0.9)]" />
            </div>
          </div>
        </div>

        <div className="relative mx-auto flex h-full max-w-6xl flex-col justify-center px-5 py-24 sm:px-8 lg:py-0">
          <div data-problem-copy className="max-w-md">
            <p data-problem-kicker className="text-xs font-bold tracking-[0.25em] text-[#b57bff] uppercase">
              O problema
            </p>
            <h2 data-problem-title className="mt-4 text-4xl leading-[1.05] font-black tracking-tight text-balance sm:text-5xl">
              Gerir uma instituição de ensino não deveria ser complicado.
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
            {ANSWER.map((w, i) => (
              <span
                key={i}
                data-answer-word
                className={`inline-block ${i >= ANSWER.length - 3 ? "text-[#b57bff]" : ""}`}
              >
                {w}
                {i < ANSWER.length - 1 ? " " : ""}
              </span>
            ))}
          </p>
        </div>
      </div>
    </section>
  );
}
