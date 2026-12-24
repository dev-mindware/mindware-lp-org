"use client";

import { useCallback, useRef } from "react";
import {
  Building,
  FileClock,
  Fingerprint,
  KeyRound,
  LockKeyhole,
  UserCog,
  type LucideIcon,
} from "lucide-react";
import { Glass } from "./devices";
import { DESKTOP, EASE, MOBILE, buildOnEnter, glassBuild, gsap, useScene } from "./motion";
import { SectionHead } from "./section-head";

/** Mecanismos que existem no Kanda hoje (sem certificações que não temos). */
const ITEMS: { icon: LucideIcon; title: string; text: string }[] = [
  { icon: Building, title: "Dados isolados por instituição", text: "Cada instituição só acede aos seus registos, garantido na própria base de dados." },
  { icon: UserCog, title: "Permissões por papel", text: "Direcção, secretaria, finanças, professores e famílias com acessos distintos." },
  { icon: Fingerprint, title: "Dupla autenticação", text: "Código de verificação ou passkey para proteger contas com mais acesso." },
  { icon: LockKeyhole, title: "Dados sensíveis encriptados", text: "Campos pessoais sensíveis são guardados encriptados, não em texto simples." },
  { icon: FileClock, title: "Registo de auditoria", text: "Quem alterou o quê, e quando, fica registado e pode ser consultado." },
  { icon: KeyRound, title: "Passwords protegidas", text: "Passwords fracas ou já expostas em fugas de dados são recusadas." },
];

/** Cena 08 — Security & Reliability: um escudo envolve os dados da instituição. */
export function Security() {
  const root = useRef<HTMLElement>(null);

  const setup = useCallback((mm: ReturnType<typeof gsap.matchMedia>, el: HTMLElement) => {
    const items = () => gsap.utils.toArray<HTMLElement>("[data-sec-item]", el);
    mm.add(DESKTOP, () => {
      // escudo e lista montam-se na mesma timeline: o escudo desenha-se e cada
      // bloco de dados que entra corresponde a um mecanismo a ser construído
      const tl = gsap.timeline({ defaults: { ease: EASE.move } });
      tl.fromTo("[data-shield-ring]", { scale: 0.6, opacity: 0 }, { scale: 1, opacity: 1, stagger: 0.15, duration: 0.5 }, 0)
        .fromTo("[data-shield-path]", { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.9 }, 0.1)
        .fromTo("[data-shield-fill]", { opacity: 0 }, { opacity: 1, duration: 0.4 }, 0.9)
        .fromTo("[data-shield-block]", { opacity: 0, scale: 0.4 }, { opacity: 0.85, scale: 1, stagger: 0.06, duration: 0.25 }, 0.8);
      items().forEach((item, i) => tl.add(glassBuild(item), 0.3 + i * 0.12));
      buildOnEnter(el.querySelector("[data-sec-grid]") as HTMLElement, tl, { start: "top 65%" });
    });
    mm.add(MOBILE, () => {
      items().forEach((item) => buildOnEnter(item, glassBuild(item)));
    });
  }, []);
  useScene(root, setup);

  return (
    <section id="seguranca" ref={root} className="relative scroll-mt-20 overflow-hidden bg-[#0d0d0d] py-24 text-white lg:py-32">
      <div data-sec-grid className="mx-auto grid max-w-6xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <SectionHead>
          <p className="text-xs font-bold tracking-[0.25em] text-[#b57bff] uppercase">Segurança</p>
          <h2 className="mt-4 text-4xl leading-[1.05] font-black tracking-tight text-balance sm:text-5xl">
            Os dados da sua instituição, protegidos.
          </h2>
          <p className="mt-4 text-white/60">
            Notas, propinas e dados pessoais de menores exigem cuidado. A segurança faz
            parte da forma como o Kanda foi construído.
          </p>
          </SectionHead>

          <div data-shield className="relative mx-auto mt-10 aspect-square w-64 sm:w-72 lg:mx-0">
            <span data-shield-ring className="absolute inset-0 rounded-full border border-[#9956f6]/20" />
            <span data-shield-ring className="absolute inset-[12%] rounded-full border border-[#9956f6]/30" />
            <span className="absolute inset-[25%] rounded-full bg-[#9956f6]/25 blur-3xl" />
            <svg viewBox="0 0 120 140" aria-hidden="true" className="absolute inset-[18%] size-[64%] overflow-visible">
              <defs>
                <linearGradient id="shield-fill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#9956f6" stopOpacity="0.35" />
                  <stop offset="100%" stopColor="#9956f6" stopOpacity="0.05" />
                </linearGradient>
              </defs>
              <path
                data-shield-fill
                d="M60 6 L108 24 V68 C108 100 86 122 60 134 C34 122 12 100 12 68 V24 Z"
                fill="url(#shield-fill)"
              />
              <path
                data-shield-path
                d="M60 6 L108 24 V68 C108 100 86 122 60 134 C34 122 12 100 12 68 V24 Z"
                fill="none"
                stroke="#c9a2ff"
                strokeWidth="2"
                pathLength={1}
                strokeDasharray={1}
                style={{ filter: "drop-shadow(0 0 6px rgba(153,86,246,0.9))" }}
              />
              {[0, 1, 2].map((r) =>
                [0, 1, 2].map((c) => (
                  <rect
                    key={`${r}-${c}`}
                    data-shield-block
                    x={38 + c * 16}
                    y={46 + r * 16}
                    width="12"
                    height="12"
                    rx="2.5"
                    fill={(r + c) % 2 ? "#b57bff" : "#7c3aed"}
                    opacity={0.85}
                    style={{ transformBox: "fill-box", transformOrigin: "center" }}
                  />
                )),
              )}
            </svg>
          </div>
        </div>

        <div data-sec-list className="grid gap-3 sm:grid-cols-2">
          {ITEMS.map((it) => (
            <div key={it.title} data-sec-item>
              <Glass className="h-full p-5">
                <it.icon className="size-5 text-[#c9a2ff]" />
                <h3 className="mt-3 font-bold">{it.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-white/55">{it.text}</p>
              </Glass>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
