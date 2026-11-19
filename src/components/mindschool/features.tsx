"use client";

import { useCallback, useRef, useState, type PointerEvent } from "react";
import Image from "next/image";
import { Maximize2 } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import { SHOTS, type Shot } from "@/data/mindschool/site";
import { DESKTOP, MOBILE, gsap, useScene } from "./motion";

type Card = { area: string; title: string; text: string; shot: Shot; className: string };

const CARDS: Card[] = [
  {
    area: "Finanças",
    title: "Propinas, facturas e comprovativos",
    text: "Facturado contra cobrado, dívidas por antiguidade e validação de comprovativos enviados pelas famílias.",
    shot: SHOTS.financas,
    className: "lg:col-span-2 lg:row-span-2",
  },
  {
    area: "Alunos",
    title: "Processos completos",
    text: "Matrícula, turma, BI e encarregado de cada aluno, com filtros e pesquisa.",
    shot: SHOTS.alunos,
    className: "lg:col-span-2",
  },
  {
    area: "Pedagogia",
    title: "Pautas trimestrais",
    text: "Fecho, homologação e conformidade das pautas por turma.",
    shot: SHOTS.pautas,
    className: "",
  },
  {
    area: "Calendário",
    title: "Ano lectivo organizado",
    text: "Períodos, feriados, avaliações e actividades da escola.",
    shot: SHOTS.calendario,
    className: "",
  },
  {
    area: "Acompanhamento",
    title: "Prevenção do abandono escolar",
    text: "Faltas e notas cruzadas num semáforo de risco, com diagnóstico e registo da intervenção.",
    shot: SHOTS.risco,
    className: "lg:col-span-2",
  },
  {
    area: "Administração",
    title: "Importação a partir de Excel",
    text: "Alunos, turmas, professores e encarregados entram de uma vez, validados antes de gravar.",
    shot: SHOTS.importacao,
    className: "",
  },
  {
    area: "Relatórios",
    title: "Relatórios e exportação",
    text: "Relatório financeiro, mapas do MED e documentos em PDF e Excel.",
    shot: SHOTS.relatorios,
    className: "",
  },
];

/** Inclinação 3D que segue o cursor (microinteracção). */
function tilt(e: PointerEvent<HTMLButtonElement>) {
  if (e.pointerType !== "mouse") return;
  const el = e.currentTarget;
  const r = el.getBoundingClientRect();
  const px = (e.clientX - r.left) / r.width - 0.5;
  const py = (e.clientY - r.top) / r.height - 0.5;
  el.style.setProperty("--rx", `${(-py * 6).toFixed(2)}deg`);
  el.style.setProperty("--ry", `${(px * 8).toFixed(2)}deg`);
  el.style.setProperty("--gx", `${((px + 0.5) * 100).toFixed(0)}%`);
  el.style.setProperty("--gy", `${((py + 0.5) * 100).toFixed(0)}%`);
}

function resetTilt(e: PointerEvent<HTMLButtonElement>) {
  e.currentTarget.style.setProperty("--rx", "0deg");
  e.currentTarget.style.setProperty("--ry", "0deg");
}

/** Cena 06 — Deep Dive: grelha assimétrica de capturas reais, com ampliação ao clicar. */
export function Features() {
  const root = useRef<HTMLElement>(null);
  const [open, setOpen] = useState<Card | null>(null);

  const setup = useCallback((mm: ReturnType<typeof gsap.matchMedia>) => {
    const reveal = (y: number) =>
      gsap.from("[data-card]", {
        opacity: 0,
        y,
        rotateX: y > 40 ? -12 : 0,
        stagger: 0.08,
        duration: 0.9,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: { trigger: "[data-bento]", start: "top 78%" },
      });
    mm.add(DESKTOP, () => {
      reveal(80);
    });
    mm.add(MOBILE, () => {
      reveal(30);
    });
  }, []);
  useScene(root, setup);

  return (
    <section id="funcionalidades" ref={root} className="relative scroll-mt-20 bg-[#0d0d0d] py-24 text-white lg:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-bold tracking-[0.25em] text-[#b57bff] uppercase">Funcionalidades</p>
          <h2 className="mt-4 text-4xl leading-[1.05] font-black tracking-tight text-balance sm:text-5xl">
            Veja de perto o que a sua equipa vai usar.
          </h2>
          <p className="mt-4 text-white/60">Clique numa área para ampliar o ecrã.</p>
        </div>

        <div data-bento className="mt-12 grid gap-4 [perspective:1400px] sm:grid-cols-2 lg:auto-rows-[minmax(0,1fr)] lg:grid-cols-4">
          {CARDS.map((c) => (
            <button
              key={c.title}
              type="button"
              data-card
              onClick={() => setOpen(c)}
              onPointerMove={tilt}
              onPointerLeave={resetTilt}
              className={cn(
                "group relative flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#121212] text-left transition-[transform,border-color,box-shadow] duration-300 ease-out [transform:rotateX(var(--rx,0))_rotateY(var(--ry,0))] hover:border-[#9956f6]/45 hover:shadow-[0_30px_80px_-30px_rgba(153,86,246,0.6)] focus-visible:ring-2 focus-visible:ring-[#9956f6] focus-visible:outline-none",
                c.className,
              )}
            >
              <div className="relative min-h-44 flex-1 overflow-hidden border-b border-white/5 bg-[#0d0d0d]">
                <Image
                  src={c.shot.src}
                  alt={c.shot.alt}
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover object-[left_top] transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#121212] via-transparent to-transparent" />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  style={{
                    background:
                      "radial-gradient(400px circle at var(--gx,50%) var(--gy,50%), rgba(153,86,246,0.18), transparent 60%)",
                  }}
                />
                <span className="absolute top-3 right-3 grid size-8 place-items-center rounded-lg bg-black/50 text-white/70 opacity-0 backdrop-blur transition-opacity group-hover:opacity-100">
                  <Maximize2 className="size-4" />
                </span>
              </div>
              <div className="p-5">
                <p className="text-[11px] font-bold tracking-[0.2em] text-[#b57bff] uppercase">{c.area}</p>
                <h3 className="mt-1.5 text-lg font-bold">{c.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-white/55">{c.text}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      <Dialog open={open !== null} onOpenChange={(v) => !v && setOpen(null)}>
        <DialogContent className="dark border-white/10 bg-[#121212] p-3 text-white sm:max-w-6xl">
          {open ? (
            <>
              <div className="px-2 pt-1 pr-10">
                <DialogTitle className="text-base">{open.title}</DialogTitle>
                <DialogDescription className="text-white/55">{open.text}</DialogDescription>
              </div>
              <Image
                src={open.shot.src}
                alt={open.shot.alt}
                width={open.shot.width}
                height={open.shot.height}
                sizes="(min-width: 1200px) 1150px, 95vw"
                className="h-auto w-full rounded-lg"
              />
            </>
          ) : null}
        </DialogContent>
      </Dialog>
    </section>
  );
}
