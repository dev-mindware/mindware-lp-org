import { Fragment, type CSSProperties } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle, Zap } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { cn } from "@/lib/utils";
import { HeroProducts } from "./hero-products";
import s from "./home.module.css";

const TITLE = [
  { word: "Transformamos" },
  { word: "ideias" },
  { word: "em" },
  { word: "realidade", highlight: true },
  { word: "digital", highlight: true },
];

const TRUST_MARKERS = ["Processo ágil", "Código escalável", "Suporte contínuo"];

export function Hero() {
  return (
    <section
      id="home"
      className="grain relative scroll-mt-20 overflow-hidden bg-background text-foreground"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 80% 50% at 50% -10%, rgba(153,86,246,0.28), transparent 70%), radial-gradient(ellipse 40% 30% at 85% 20%, rgba(124,58,237,0.15), transparent 70%)",
        }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)",
          backgroundSize: "72px 72px",
        }}
      />

      {/* O header é `fixed h-20`: o `pt` tem de somar essa altura mais o
          espaço de respiro. Fica curto para os produtos espreitarem na dobra. */}
      <div className="relative mx-auto max-w-6xl px-6 pt-36 pb-24 sm:px-10 sm:pt-40 sm:pb-32">
        <div className="mx-auto max-w-3xl text-center">
          <div
            className="animate-fade-up inline-flex items-center gap-2 border border-primary/30 bg-primary/10 px-4 py-1.5 text-xs font-semibold text-primary"
            style={{ animationDelay: "0ms" }}
          >
            <Zap className="size-3.5" />
            Parceiro de inovação digital em Angola
          </div>

          <h1 className="mt-7 text-4xl leading-[1.05] font-black tracking-tight text-balance text-foreground sm:mt-8 sm:text-5xl lg:text-6xl">
            {TITLE.map(({ word, highlight }, i) => (
              <Fragment key={word}>
                <span
                  className={cn(s.word, highlight && "text-primary sm:italic")}
                  style={{ "--d": `${100 + i * 70}ms` } as CSSProperties}
                >
                  {word}
                </span>{" "}
              </Fragment>
            ))}
          </h1>

          <p
            className="animate-fade-up mx-auto mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground sm:text-xl"
            style={{ animationDelay: "350ms" }}
          >
            Somos a empresa angolana por trás do Mindgest, para facturar e
            gerir negócios, e do Kanda, para gerir escolas. E também
            construímos software à sua medida.
          </p>

          <div
            className="animate-fade-up mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4"
            style={{ animationDelay: "450ms" }}
          >
            <Link
              href="/mindgest"
              className="group inline-flex items-center gap-2 bg-primary px-7 py-3.5 text-base font-bold text-primary-foreground shadow-[0_8px_32px_rgba(153,86,246,0.5)] transition-all hover:bg-primary/90 hover:shadow-[0_8px_44px_rgba(153,86,246,0.7)]"
            >
              Conhecer o Mindgest
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              href="/kanda"
              className="inline-flex items-center gap-2 border border-border px-7 py-3.5 text-base font-semibold text-foreground transition-colors hover:border-primary hover:text-primary"
            >
              Conhecer o Kanda
            </Link>
          </div>
        </div>

        <div className="mt-14 sm:mt-16">
          <HeroProducts />
        </div>

        <Reveal>
          <ul className="mt-12 flex flex-wrap items-center justify-center gap-x-10 gap-y-4 text-sm font-medium text-muted-foreground">
            {TRUST_MARKERS.map((marker) => (
              <li key={marker} className="flex items-center gap-2">
                <CheckCircle className="size-5 text-primary" />
                {marker}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
