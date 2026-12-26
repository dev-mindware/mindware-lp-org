"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties, type MouseEvent } from "react";
import Link from "next/link";
import { ArrowRight, Check, Info, MessageCircle, Minus, Sparkles } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import { WHATSAPP_URL } from "@/constants/site";
import { DEMO_HASH } from "@/data/kanda/site";
import {
  ADDONS,
  ANNUAL_BILLED_MONTHS,
  OTHER_PLANS,
  SCHOOL_PLANS,
  TRIAL_DAYS,
  formatKz,
  type Plan,
} from "@/data/kanda/plans";
import { Glass } from "./devices";
import { DESKTOP, EASE, MOBILE, buildOnEnter, glassBuild, gsap, useScene } from "./motion";
import { SectionHead } from "./section-head";
import s from "./kanda.module.css";

type Period = "mensal" | "anual";

/** Valor mensal a mostrar: no anual paga-se 10 de 12 meses. */
const shownMonthly = (plan: Plan, period: Period) =>
  plan.monthly === null ? null : period === "anual" ? (plan.monthly * ANNUAL_BILLED_MONTHS) / 12 : plan.monthly;

/** Número que desliza para o novo valor quando se muda o período (movimento dentro do ecrã). */
function PriceCounter({ value }: { value: number }) {
  const el = useRef<HTMLSpanElement>(null);
  const current = useRef(value);

  useEffect(() => {
    const node = el.current;
    if (!node || current.current === value) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const state = { v: current.current };
    current.current = value;
    if (reduce) {
      node.textContent = formatKz(value);
      return;
    }
    const tween = gsap.to(state, {
      v: value,
      duration: 0.6,
      ease: EASE.move,
      onUpdate: () => {
        node.textContent = formatKz(state.v);
      },
    });
    gsap.fromTo(node, { y: -6, opacity: 0.6 }, { y: 0, opacity: 1, duration: 0.45, ease: EASE.enter });
    return () => {
      tween.kill();
    };
  }, [value]);

  return (
    <span ref={el} className="tabular-nums">
      {formatKz(value)}
    </span>
  );
}

function PeriodToggle({ period, onChange }: { period: Period; onChange: (p: Period) => void }) {
  return (
    <div role="radiogroup" aria-label="Período de facturação" className="relative inline-grid grid-cols-2 rounded-full border border-white/10 bg-white/[0.04] p-1 text-sm">
      <span
        aria-hidden="true"
        className="absolute inset-y-1 left-1 w-[calc(50%-4px)] rounded-full bg-[#9956f6] shadow-[0_6px_20px_-6px_rgba(153,86,246,0.9)] transition-transform duration-500 [transition-timing-function:cubic-bezier(0.2,0,0,1)]"
        style={{ transform: period === "anual" ? "translateX(100%)" : "translateX(0)" }}
      />
      {(["mensal", "anual"] as const).map((p) => (
        <button
          key={p}
          type="button"
          role="radio"
          aria-checked={period === p}
          onClick={() => onChange(p)}
          className={cn(
            "relative z-10 rounded-full px-5 py-2 font-semibold transition-colors",
            period === p ? "text-white" : "text-white/60 hover:text-white",
          )}
        >
          {p === "mensal" ? "Mensal" : "Anual"}
          {p === "anual" ? <span className="ml-1.5 text-[11px] font-bold text-[#e3d0ff]">2 meses grátis</span> : null}
        </button>
      ))}
    </div>
  );
}

function PriceBlock({ plan, period, large }: { plan: Plan; period: Period; large?: boolean }) {
  const value = shownMonthly(plan, period);
  if (value === null) {
    return <p className={cn("font-black tracking-tight", large ? "text-3xl" : "text-2xl")}>Preço sob consulta</p>;
  }
  return (
    <div>
      <p className={cn("font-black tracking-tight", large ? "text-4xl" : "text-3xl")}>
        <PriceCounter value={value} />
        <span className="ml-1 text-sm font-medium text-white/50">/mês</span>
      </p>
      <p className="mt-1 h-4 text-xs text-white/45">
        {period === "anual" && plan.monthly !== null
          ? `${formatKz(plan.monthly * ANNUAL_BILLED_MONTHS)} por ano, em vez de ${formatKz(plan.monthly * 12)}`
          : "Facturação mensal, por instituição"}
      </p>
    </div>
  );
}

/** Rola até ao formulário depois de o modal fechar (o Radix bloqueia o scroll enquanto está aberto). */
function goToDemo(e: MouseEvent, close: () => void) {
  e.preventDefault();
  close();
  window.setTimeout(() => document.getElementById(DEMO_HASH)?.scrollIntoView({ behavior: "smooth" }), 260);
}

function PlanDialog({ plan, period, onClose }: { plan: Plan | null; period: Period; onClose: () => void }) {
  return (
    <Dialog open={plan !== null} onOpenChange={(v) => !v && onClose()}>
      <DialogContent className="dark max-h-[90svh] overflow-y-auto border-white/10 bg-[#121212] p-0 text-white sm:max-w-2xl">
        {plan ? (
          <div className="relative">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-[radial-gradient(ellipse_70%_100%_at_30%_0%,rgba(153,86,246,0.28),transparent_70%)]"
            />
            <div className="relative p-6 sm:p-8">
              <div className={`${s.fadeIn} flex flex-wrap items-center gap-2`} style={{ "--d": "40ms" } as CSSProperties}>
                <DialogTitle className="text-2xl font-black tracking-tight">{plan.name}</DialogTitle>
                {plan.badge ? (
                  <span className="rounded-full bg-[#9956f6]/20 px-2.5 py-0.5 text-[11px] font-bold tracking-wide text-[#d9c2ff] uppercase">
                    {plan.badge}
                  </span>
                ) : null}
                {plan.trial ? (
                  <span className="rounded-full bg-emerald-400/10 px-2.5 py-0.5 text-[11px] font-bold tracking-wide text-emerald-300 uppercase">
                    {TRIAL_DAYS} dias grátis
                  </span>
                ) : null}
              </div>
              <DialogDescription className={`${s.fadeIn} mt-2 text-white/65`} style={{ "--d": "90ms" } as CSSProperties}>
                {plan.tagline} {plan.audience}
              </DialogDescription>

              <div className={`${s.fadeIn} mt-5`} style={{ "--d": "140ms" } as CSSProperties}>
                <PriceBlock plan={plan} period={period} large />
              </div>

              <div className={`${s.fadeIn} mt-6`} style={{ "--d": "190ms" } as CSSProperties}>
                <p className="text-[11px] font-bold tracking-[0.18em] text-white/45 uppercase">Limites</p>
                <ul className="mt-2.5 flex flex-wrap gap-2">
                  {plan.limits.map((l) => (
                    <li key={l} className="rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 text-xs text-white/75">
                      {l}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 space-y-5">
                {plan.includes ? (
                  <p className={`${s.fadeIn} flex items-center gap-2 text-sm font-semibold text-[#d9c2ff]`} style={{ "--d": "240ms" } as CSSProperties}>
                    <Sparkles className="size-4" />
                    Tudo o que o plano {plan.includes} inclui, e ainda:
                  </p>
                ) : null}
                {plan.features.map((g, gi) => (
                  <div key={g.group} className={s.fadeIn} style={{ "--d": `${260 + gi * 60}ms` } as CSSProperties}>
                    <p className="text-[11px] font-bold tracking-[0.18em] text-[#b57bff] uppercase">{g.group}</p>
                    <ul className="mt-2 space-y-1.5">
                      {g.items.map((it) => (
                        <li key={it} className="flex gap-2.5 text-sm text-white/80">
                          <Check className="mt-0.5 size-4 shrink-0 text-[#b57bff]" />
                          {it}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
                {plan.notIncluded?.length ? (
                  <div className={s.fadeIn} style={{ "--d": `${260 + plan.features.length * 60}ms` } as CSSProperties}>
                    <p className="text-[11px] font-bold tracking-[0.18em] text-white/45 uppercase">Não inclui</p>
                    <ul className="mt-2 space-y-1.5">
                      {plan.notIncluded.map((it) => (
                        <li key={it} className="flex gap-2.5 text-sm text-white/55">
                          <Minus className="mt-0.5 size-4 shrink-0" />
                          {it}
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : null}
              </div>
            </div>

            <div className="sticky bottom-0 flex flex-col gap-2 border-t border-white/10 bg-[#121212]/95 p-4 backdrop-blur sm:flex-row sm:justify-end sm:px-8">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 border border-white/15 px-5 py-3 text-sm font-semibold transition-colors hover:border-[#9956f6] hover:text-[#c9a2ff]"
              >
                <MessageCircle className="size-4" />
                Tirar dúvidas
              </a>
              <a
                href={`#${DEMO_HASH}`}
                onClick={(e) => goToDemo(e, onClose)}
                className="group inline-flex items-center justify-center gap-2 bg-[#9956f6] px-5 py-3 text-sm font-bold transition-colors hover:bg-[#a76bff]"
              >
                {plan.trial ? `Pedir demonstração e ${TRIAL_DAYS} dias grátis` : "Pedir demonstração"}
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </a>
            </div>
          </div>
        ) : null}
      </DialogContent>
    </Dialog>
  );
}

/** Secção de planos: cartões construídos ao entrar no ecrã e detalhe completo em modal. */
export function Plans() {
  const root = useRef<HTMLElement>(null);
  const [period, setPeriod] = useState<Period>("mensal");
  const [open, setOpen] = useState<Plan | null>(null);

  const setup = useCallback((mm: ReturnType<typeof gsap.matchMedia>, el: HTMLElement) => {
    const build = (step: number) =>
      gsap.utils
        .toArray<HTMLElement>("[data-plan]", el)
        .forEach((card, i) => buildOnEnter(card, glassBuild(card), { delay: (i % 3) * step }));
    mm.add(DESKTOP, () => build(0.12));
    mm.add(MOBILE, () => build(0));
  }, []);
  useScene(root, setup);

  return (
    <section id="planos" ref={root} className="relative scroll-mt-20 overflow-hidden bg-[#0d0d0d] py-24 text-white lg:py-32">
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-1/3 h-2/3 bg-[radial-gradient(ellipse_55%_50%_at_50%_45%,rgba(153,86,246,0.14),transparent_70%)]"
      />
      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHead className="max-w-2xl">
            <p className="text-xs font-bold tracking-[0.25em] text-[#b57bff] uppercase">Planos</p>
            <h2 className="mt-4 text-4xl leading-[1.05] font-black tracking-tight text-balance sm:text-5xl">
              Um plano para cada instituição.
            </h2>
            <p className="mt-4 text-white/60">
              Comece pelo Essencial com {TRIAL_DAYS} dias grátis e suba de plano quando a instituição crescer. Os dados vêm consigo.
            </p>
          </SectionHead>
          <PeriodToggle period={period} onChange={setPeriod} />
        </div>

        <div className="mt-12 grid gap-4 lg:grid-cols-3">
          {SCHOOL_PLANS.map((plan) => {
            const featured = Boolean(plan.badge);
            return (
              <div key={plan.code} data-plan className={cn("relative", featured && "lg:-mt-4")}>
                <Glass
                  className={cn(
                    "flex h-full flex-col p-6 sm:p-7",
                    featured && "shadow-[0_0_0_1px_rgba(153,86,246,0.55),0_30px_80px_-30px_rgba(153,86,246,0.7)]",
                  )}
                >
                  <div className="flex items-center justify-between">
                    <h3 className="text-xl font-black">{plan.name}</h3>
                    {plan.badge ? (
                      <span className="rounded-full bg-[#9956f6] px-2.5 py-0.5 text-[11px] font-bold tracking-wide uppercase">
                        {plan.badge}
                      </span>
                    ) : plan.trial ? (
                      <span className="rounded-full bg-emerald-400/10 px-2.5 py-0.5 text-[11px] font-bold tracking-wide text-emerald-300 uppercase">
                        {TRIAL_DAYS} dias grátis
                      </span>
                    ) : null}
                  </div>
                  <p className="mt-2 min-h-10 text-sm text-white/60">{plan.tagline}</p>
                  <div className="mt-5">
                    <PriceBlock plan={plan} period={period} />
                  </div>
                  <ul className="mt-5 space-y-2 border-t border-white/10 pt-5 text-sm text-white/80">
                    {plan.includes ? (
                      <li className="flex gap-2.5 font-semibold text-[#d9c2ff]">
                        <Sparkles className="mt-0.5 size-4 shrink-0" />
                        Tudo do {plan.includes}
                      </li>
                    ) : null}
                    {plan.limits.slice(0, 2).map((l) => (
                      <li key={l} className="flex gap-2.5">
                        <Check className="mt-0.5 size-4 shrink-0 text-[#b57bff]" />
                        {l}
                      </li>
                    ))}
                    {plan.features.slice(0, 3).map((g) => (
                      <li key={g.group} className="flex gap-2.5">
                        <Check className="mt-0.5 size-4 shrink-0 text-[#b57bff]" />
                        {g.items[0]}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto flex flex-col gap-2 pt-6">
                    <button
                      type="button"
                      onClick={() => setOpen(plan)}
                      className={cn(
                        "inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-bold transition-colors",
                        featured
                          ? "bg-[#9956f6] hover:bg-[#a76bff]"
                          : "border border-white/15 hover:border-[#9956f6] hover:text-[#c9a2ff]",
                      )}
                    >
                      <Info className="size-4" />
                      Ver o que inclui
                    </button>
                  </div>
                </Glass>
              </div>
            );
          })}
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {OTHER_PLANS.map((plan) => (
            <div key={plan.code} data-plan>
              <Glass className="flex h-full flex-col justify-between gap-4 p-6 sm:flex-row sm:items-center">
                <div>
                  <h3 className="text-lg font-black">{plan.name}</h3>
                  <p className="mt-1 text-sm text-white/60">{plan.tagline}</p>
                  {plan.monthly !== null ? (
                    <p className="mt-2 text-sm font-bold text-white">
                      <PriceCounter value={shownMonthly(plan, period) ?? plan.monthly} />
                      <span className="ml-1 font-medium text-white/50">/mês</span>
                    </p>
                  ) : null}
                  {plan.page ? (
                    <Link
                      href={plan.page}
                      className="mt-2 mb-3 inline-flex items-center gap-1.5 text-sm font-semibold text-[#c9a2ff] hover:underline"
                    >
                      Ver a página deste plano
                      <ArrowRight className="size-3.5" />
                    </Link>
                  ) : null}
                </div>
                <button
                  type="button"
                  onClick={() => setOpen(plan)}
                  className="inline-flex shrink-0 items-center justify-center gap-2 border border-white/15 px-4 py-2.5 text-sm font-semibold transition-colors hover:border-[#9956f6] hover:text-[#c9a2ff]"
                >
                  <Info className="size-4" />
                  Ver detalhes
                </button>
              </Glass>
            </div>
          ))}
        </div>

        <div className="mt-10 border-t border-white/10 pt-8">
          <p className="text-[11px] font-bold tracking-[0.18em] text-white/45 uppercase">Extras para qualquer plano</p>
          <ul className="mt-4 grid gap-3 sm:grid-cols-3">
            {ADDONS.map((a) => (
              <li key={a.name} className="text-sm">
                <p className="font-semibold text-white/85">
                  {a.name} <span className="font-normal text-white/45">· {formatKz(a.monthly)}/mês</span>
                </p>
                <p className="mt-1 text-white/50">{a.text}</p>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-xs text-white/40">Valores mensais por instituição. No pagamento anual paga 10 meses e usa 12.</p>
        </div>
      </div>

      <PlanDialog plan={open} period={period} onClose={() => setOpen(null)} />
    </section>
  );
}
