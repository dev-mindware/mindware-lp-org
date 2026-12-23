"use client";

import { Percent, RefreshCw } from "lucide-react";
import {
  COMMISSION_RULES,
  EARNINGS_EXAMPLES,
  GETTING_STARTED,
} from "@/data/affiliate";
import { AffiliateHeading } from "./heading";
import { Stagger, StaggerItem, scaleIn } from "./motion";

const cards = [
  {
    ...COMMISSION_RULES.firstPayment,
    icon: Percent,
  },
  {
    ...COMMISSION_RULES.recurring,
    icon: RefreshCw,
  },
];

export function AffiliateCommissions() {
  return (
    <section
      id="comissoes"
      className="relative z-10 scroll-mt-24 border-t border-border bg-background py-24 text-foreground sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-10">
        <AffiliateHeading
          index="01"
          label="Modelo de comissões"
          align="center"
          title={
            <>
              Incentivos recorrentes{" "}
              <span className="text-primary">sobre cada subscrição</span>
            </>
          }
          description="Refira clientes para o Mindgest e ganhe no primeiro pagamento e em todas as mensalidades seguintes — em BASE, SMART e PRO."
        />

        <Stagger className="mt-14 grid gap-6 md:grid-cols-2">
          {cards.map((card) => (
            <StaggerItem key={card.label} variants={scaleIn}>
              <div className="group relative h-full overflow-hidden border border-border bg-card p-8 transition-transform duration-500 hover:-translate-y-1">
                <div className="absolute inset-0 bg-linear-to-br from-primary/10 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                <div className="relative z-10">
                  <div className="mb-6 grid size-12 place-items-center bg-primary/10 text-primary transition-transform duration-300 group-hover:scale-110">
                    <card.icon className="size-6" />
                  </div>
                  <p className="text-xs font-bold tracking-[0.2em] text-primary uppercase">
                    {card.label}
                  </p>
                  <p className="mt-3 text-5xl font-black tracking-tight text-foreground">
                    {card.rate}
                  </p>
                  <p className="mt-4 leading-relaxed text-muted-foreground">
                    {card.detail}
                  </p>
                </div>
              </div>
            </StaggerItem>
          ))}
        </Stagger>

        <div className="mt-6 border border-border bg-card p-8">
          <h3 className="text-xl font-black tracking-tight">
            Quanto pode ganhar
          </h3>
          <p className="mt-1 text-sm text-muted-foreground">
            Exemplos com o plano SMART (11.998,22 Kz/mês), com clientes a pagar
            mensalmente. Os ganhos reais dependem dos clientes que mantiver
            activos.
          </p>
          <dl className="mt-6 divide-y divide-border">
            {EARNINGS_EXAMPLES.map((item) => (
              <div
                key={item.label}
                className="flex flex-wrap items-baseline justify-between gap-2 py-3"
              >
                <dt className="text-sm text-muted-foreground">{item.label}</dt>
                <dd className="font-mono font-bold text-primary">
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <h3 className="mt-16 text-center text-2xl font-black tracking-tight">
          Como começar
        </h3>
        <ol className="mt-8 grid gap-6 md:grid-cols-3">
          {GETTING_STARTED.map((item) => (
            <li key={item.step} className="border border-border bg-card p-6">
              <span className="text-4xl font-black tracking-tighter text-primary/25">
                {item.step}
              </span>
              <h4 className="mt-2 text-lg font-black tracking-tight">
                {item.title}
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {item.description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
