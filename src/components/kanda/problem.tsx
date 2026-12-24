"use client";

import { useCallback, useRef, type CSSProperties } from "react";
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
import { Glass, KandaMarkParts } from "./devices";
import { EASE, MOBILE, buildOnEnter, deltaToCenter, glassBuild, gsap, logoBuild, useScene } from "./motion";
import s from "./kanda.module.css";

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
 * Cena 02 — The Problem (desktop, montada no palco de `Story`). Um protagonista
 * de cada vez: o texto escreve-se, os fragmentos constroem-se, o texto sai, os
 * fragmentos convergem, o logótipo monta-se peça a peça, a pergunta lê-se e o
 * logótipo abre-se para dar lugar aos módulos da cena seguinte.
 */
export function problemScene(el: HTMLElement) {
  const frags = gsap.utils.toArray<HTMLElement>("[data-frag]", el);
  const core = el.querySelector("[data-core]") as HTMLElement;
  const mark = el.querySelector("[data-core-mark]") as HTMLElement;

  const tl = gsap.timeline({ defaults: { ease: EASE.move } });

  // 1. o texto escreve-se
  tl.fromTo("[data-problem-glow]", { opacity: 0 }, { opacity: 1, duration: 0.4 }, 0)
    .fromTo("[data-problem-kicker], [data-problem-title]", { opacity: 0, y: 24 }, { opacity: 1, y: 0, stagger: 0.1, duration: 0.3, ease: EASE.enter }, 0)
    .fromTo(
      "[data-pain]",
      { opacity: 0, clipPath: "inset(0% 100% 0% 0%)" },
      { opacity: 1, clipPath: "inset(0% 0% 0% 0%)", stagger: { amount: 0.5 }, duration: 0.35, ease: EASE.enter },
      0.2,
    );

  // 2. cada fragmento constrói-se no seu lugar
  frags.forEach((f, i) => tl.add(glassBuild(f), 0.25 + i * 0.09));

  // 3. o texto sai primeiro, para a convergência ficar sozinha em cena
  tl.to("[data-problem-copy]", { opacity: 0, y: -30, duration: 0.25, ease: EASE.exit }, 1.75);

  // 4. os fragmentos são puxados para o centro em arco (x e y com curvas diferentes)
  frags.forEach((f, i) => {
    const at = 1.85 + i * 0.05;
    tl.to(f, { x: () => deltaToCenter(f, core).x, z: 0, rotate: 0, duration: 0.6, ease: EASE.exit }, at)
      .to(f, { y: () => deltaToCenter(f, core).y, scale: 0.2, duration: 0.6, ease: "power1.inOut" }, at)
      .to(f, { opacity: 0, duration: 0.15, ease: EASE.exit }, at + 0.45);
  });

  // 5. o centro acende-se à medida que recebe os fragmentos e o logótipo monta-se
  tl.fromTo("[data-core-glow]", { opacity: 0, scale: 0.4 }, { opacity: 1, scale: 1, duration: 0.7, ease: EASE.enter }, 2.3)
    .fromTo("[data-core-ring]", { strokeDashoffset: 1 }, { strokeDashoffset: 0, stagger: 0.12, duration: 0.6 }, 2.6)
    .add(logoBuild(mark), 2.65)
    // 6. a pergunta escreve-se palavra a palavra e fica parada o tempo de se ler
    .fromTo("[data-answer-word]", { opacity: 0, y: 18 }, { opacity: 1, y: 0, stagger: 0.05, duration: 0.3, ease: EASE.enter }, 3.35)
    // 7. o logótipo abre-se: os anéis alargam e a marca dissolve-se no centro
    .to("[data-problem-answer]", { opacity: 0, y: -20, duration: 0.25, ease: EASE.exit }, 4.35)
    .to("[data-core-ring]", { scale: 4, opacity: 0, svgOrigin: "100 100", stagger: 0.06, duration: 0.6, ease: EASE.exit }, 4.4)
    .to(mark, { scale: 0.4, opacity: 0, duration: 0.45, ease: EASE.exit }, 4.4)
    .to("[data-core-glow]", { scale: 2.6, opacity: 0, duration: 0.6, ease: EASE.exit }, 4.45);
  return tl;
}

export function Problem() {
  const root = useRef<HTMLElement>(null);

  const setup = useCallback((mm: ReturnType<typeof gsap.matchMedia>, el: HTMLElement) => {
    mm.add(MOBILE, () => {
      const write = (item: Element) =>
        gsap.fromTo(
          item,
          { opacity: 0, clipPath: "inset(0% 100% 0% 0%)" },
          { opacity: 1, clipPath: "inset(0% 0% 0% 0%)", duration: 0.6, ease: EASE.enter },
        );
      gsap.utils
        .toArray<HTMLElement>("[data-pain], [data-frag-chip], [data-problem-answer]", el)
        .forEach((item) => buildOnEnter(item, write(item), { start: "top 90%" }));
    });
  }, []);
  useScene(root, setup);

  return (
    <section id="problema" ref={root} className="relative scroll-mt-20 bg-[#0d0d0d] text-white">
      <div data-problem-stage className="relative overflow-hidden lg:h-[100svh]">
        <div
          data-problem-glow
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(ellipse_45%_50%_at_70%_50%,rgba(153,86,246,0.12),transparent_70%)]"
        />

        {/* desordem em 3D (desktop), na metade direita */}
        <div aria-hidden="true" className="absolute inset-0 hidden [perspective:1200px] lg:block">
          {FRAGMENTS.map((f, i) => (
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
              {/* flutua sem parar: a desordem nunca está quieta */}
              <div className={s.drift} style={{ "--t": `${5 + (i % 4)}s`, "--d": `${-i * 1.3}s` } as CSSProperties}>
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
            </div>
          ))}
        </div>

        {/* núcleo: onde tudo converge (sem movimento ficaria por cima dos fragmentos) */}
        <div className="pointer-events-none absolute inset-0 hidden items-center justify-center motion-safe:lg:flex">
          <div data-core className="relative grid size-40 place-items-center">
            <svg aria-hidden="true" viewBox="0 0 200 200" className="absolute inset-[-60%] size-[220%] overflow-visible">
              <circle data-core-ring cx="100" cy="100" r="70" fill="none" stroke="rgba(153,86,246,0.45)" strokeWidth="0.8" pathLength={1} strokeDasharray={1} />
              <circle data-core-ring cx="100" cy="100" r="96" fill="none" stroke="rgba(153,86,246,0.22)" strokeWidth="0.6" pathLength={1} strokeDasharray={1} />
            </svg>
            <span data-core-glow className="absolute inset-0 rounded-full bg-[#9956f6]/30 blur-3xl" />
            <div data-core-mark className="relative">
              <KandaMarkParts className="size-32 drop-shadow-[0_0_40px_rgba(153,86,246,0.9)]" />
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
            className="pointer-events-none mt-10 text-center text-2xl font-bold tracking-tight text-white/90 motion-safe:lg:absolute motion-safe:lg:inset-x-0 motion-safe:lg:bottom-[14%] motion-safe:lg:mt-0 motion-safe:lg:text-3xl motion-reduce:lg:max-w-md motion-reduce:lg:text-left"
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
