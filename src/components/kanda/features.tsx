"use client";

import { useCallback, useRef, useState, type PointerEvent } from "react";
import Image from "next/image";
import { Maximize2 } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import { SHOTS, type Shot } from "@/data/kanda/site";
import { DESKTOP, EASE, MOBILE, buildOnEnter, gsap, useScene } from "./motion";
import { SectionHead } from "./section-head";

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
    text: "Períodos, feriados, avaliações e actividades da instituição.",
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

  const setup = useCallback((mm: ReturnType<typeof gsap.matchMedia>, el: HTMLElement) => {
    const reveal = (y: number) => {
      // cada cartão constrói-se ao entrar no ecrã: a aresta desenha-se a partir
      // do canto, a moldura preenche-se, a captura assenta e o texto entra.
      // Só se anima clip-path e opacidade (a inclinação do botão fica intacta).
      gsap.utils.toArray<HTMLElement>("[data-card]", el).forEach((card, i) => {
        const tl = gsap.timeline({ defaults: { ease: EASE.move } });
        tl.fromTo(
          card.querySelector("[data-card-frame]"),
          { clipPath: "inset(0% 100% 100% 0% round 16px)" },
          { clipPath: "inset(0% 0% 0% 0% round 16px)", duration: 0.55 },
        )
          .fromTo(card.querySelector("[data-card-edge]"), { opacity: 1 }, { opacity: 0, duration: 0.3 }, 0.6)
          .fromTo(
            card.querySelector("[data-card-media]"),
            { opacity: 0, scale: 1.12 },
            { opacity: 1, scale: 1, duration: 0.6, ease: EASE.enter },
            0.2,
          )
          .fromTo(
            card.querySelectorAll("[data-card-text]"),
            { opacity: 0, y: y },
            { opacity: 1, y: 0, stagger: 0.08, duration: 0.3, ease: EASE.enter },
            0.45,
          );
        // cartões lado a lado constroem-se em cascata
        buildOnEnter(card, tl, { delay: (i % 2) * 0.12 });
      });
    };
    mm.add(DESKTOP, () => {
      reveal(16);
    });
    mm.add(MOBILE, () => {
      reveal(10);
    });
  }, []);
  useScene(root, setup);

  return (
    <section id="funcionalidades" ref={root} className="relative scroll-mt-20 bg-[#0d0d0d] py-24 text-white lg:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHead className="max-w-2xl">
          <p className="text-xs font-bold tracking-[0.25em] text-[#b57bff] uppercase">Funcionalidades</p>
          <h2 className="mt-4 text-4xl leading-[1.05] font-black tracking-tight text-balance sm:text-5xl">
            Veja de perto o que a sua equipa vai usar.
          </h2>
          <p className="mt-4 text-white/60">Clique numa área para ampliar o ecrã.</p>
        </SectionHead>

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
                "group relative flex rounded-2xl text-left transition-[transform,box-shadow] duration-300 ease-out [transform:rotateX(var(--rx,0))_rotateY(var(--ry,0))] hover:shadow-[0_30px_80px_-30px_rgba(153,86,246,0.6)] focus-visible:ring-2 focus-visible:ring-[#9956f6] focus-visible:outline-none",
                c.className,
              )}
            >
              {/* moldura: é ela que se "constrói" (o botão fica livre para o foco e a inclinação) */}
              <div
                data-card-frame
                className="relative flex w-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#121212] transition-colors duration-300 group-hover:border-[#9956f6]/45"
              >
              <span
                data-card-edge
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-10 rounded-2xl border border-[#c9a2ff]/80 opacity-0 shadow-[inset_0_0_18px_rgba(153,86,246,0.35)]"
              />
              <div className="relative min-h-44 flex-1 overflow-hidden border-b border-white/5 bg-[#0d0d0d]">
                <div data-card-media className="absolute inset-0">
                  <Image
                    src={c.shot.src}
                    alt={c.shot.alt}
                    fill
                    sizes="(min-width: 1024px) 50vw, 100vw"
                    className="object-cover object-[left_top] transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                </div>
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
                <p data-card-text className="text-[11px] font-bold tracking-[0.2em] text-[#b57bff] uppercase">{c.area}</p>
                <h3 data-card-text className="mt-1.5 text-lg font-bold">{c.title}</h3>
                <p data-card-text className="mt-1.5 text-sm leading-relaxed text-white/55">{c.text}</p>
              </div>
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
