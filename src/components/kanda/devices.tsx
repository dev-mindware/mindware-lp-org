import Image from "next/image";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import type { Shot } from "@/data/kanda/site";

/** Imagem de ecrã que preenche a moldura, alinhada ao topo. */
export function ScreenImage({
  shot,
  priority,
  sizes = "(min-width: 1024px) 900px, 100vw",
  className,
}: {
  shot: Shot;
  priority?: boolean;
  sizes?: string;
  className?: string;
}) {
  return (
    <Image
      src={shot.src}
      alt={shot.alt}
      width={shot.width}
      height={shot.height}
      priority={priority}
      sizes={sizes}
      quality={90}
      className={cn("h-full w-full object-cover object-top", className)}
    />
  );
}

/**
 * Portátil em CSS, proporcional à largura (unidades `cqw`): tampa em alumínio
 * com moldura de vidro preto e notch, ecrã 16:10 (a proporção exacta das
 * capturas), dobradiça e base com recorte frontal e sombra no chão.
 * O conteúdo do ecrã vem por `children`, para as cenas poderem trocá-lo.
 */
export function Laptop({
  children,
  className,
  screenClassName,
  glare = true,
}: {
  children: ReactNode;
  className?: string;
  screenClassName?: string;
  /** Reflexo diagonal no vidro. */
  glare?: boolean;
}) {
  return (
    <div className={cn("relative isolate [container-type:inline-size]", className)}>
      {/* tampa */}
      <div
        className="relative mx-[4.5cqw] bg-[#050506]"
        style={{
          padding: "1.15cqw 1.15cqw 1.55cqw",
          borderRadius: "2.1cqw 2.1cqw 0.7cqw 0.7cqw",
          boxShadow:
            "0 0 0 0.16cqw #5d5d64, 0 0 0 0.32cqw #2a2a2f, inset 0 0 0 0.1cqw rgba(255,255,255,0.07), 0 3cqw 9cqw -2cqw rgba(153,86,246,0.38)",
        }}
      >
        {/* notch com câmara */}
        <div
          aria-hidden="true"
          className="absolute top-0 left-1/2 z-20 -translate-x-1/2 bg-[#050506]"
          style={{ width: "8.5cqw", height: "1.75cqw", borderRadius: "0 0 0.8cqw 0.8cqw" }}
        >
          <span
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#1b1b2a] shadow-[inset_0_0_0_1px_rgba(120,120,255,0.25)]"
            style={{ width: "0.55cqw", height: "0.55cqw" }}
          />
        </div>
        <div
          className={cn("relative aspect-[16/10] overflow-hidden bg-[#0d0d0d]", screenClassName)}
          style={{ borderRadius: "0.9cqw 0.9cqw 0.25cqw 0.25cqw" }}
        >
          {children}
          {glare ? (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-10 bg-[linear-gradient(118deg,rgba(255,255,255,0.09)_0%,rgba(255,255,255,0.025)_30%,transparent_46%)]"
            />
          ) : null}
        </div>
      </div>

      {/* dobradiça */}
      <div
        aria-hidden="true"
        className="relative mx-[9cqw] bg-gradient-to-b from-[#1a1a1d] to-[#3a3a40]"
        style={{ height: "0.55cqw", borderRadius: "0 0 0.4cqw 0.4cqw" }}
      />

      {/* base */}
      <div
        aria-hidden="true"
        className="relative -mt-[0.2cqw]"
        style={{
          height: "1.9cqw",
          borderRadius: "0.3cqw 0.3cqw 50% 50% / 0.3cqw 0.3cqw 100% 100%",
          background: "linear-gradient(to bottom, #f1f1f4 0%, #c3c3ca 18%, #9a9aa2 55%, #5b5b62 100%)",
          boxShadow: "inset 0 0.08cqw 0 rgba(255,255,255,0.9), inset 0 -0.15cqw 0.3cqw rgba(0,0,0,0.35)",
        }}
      >
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 bg-gradient-to-b from-[#8a8a92] to-[#b9b9c0]"
          style={{ width: "13cqw", height: "0.75cqw", borderRadius: "0 0 1.2cqw 1.2cqw" }}
        />
      </div>

      {/* sombra no chão */}
      <div
        aria-hidden="true"
        className="absolute left-[6%] right-[6%] -z-10 rounded-[50%] bg-black/70 blur-2xl"
        style={{ bottom: "-2.2cqw", height: "3.5cqw" }}
      />
    </div>
  );
}

export function Phone({
  shot,
  className,
}: {
  shot: Shot;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "relative aspect-[390/844] rounded-[14%/6.5%] bg-[#111] p-[3.2%] shadow-[0_30px_80px_-20px_rgba(0,0,0,0.8),0_0_0_1px_rgba(255,255,255,0.12)_inset]",
        className,
      )}
    >
      <div className="relative h-full overflow-hidden rounded-[11%/5.2%] bg-[#0d0d0d]">
        <ScreenImage shot={shot} sizes="(min-width: 1024px) 260px, 45vw" />
        <div
          aria-hidden="true"
          className="absolute top-[1.4%] left-1/2 h-[3.4%] w-[30%] -translate-x-1/2 rounded-full bg-black"
        />
      </div>
    </div>
  );
}

export function Tablet({
  shot,
  className,
}: {
  shot: Shot;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "relative aspect-[834/1112] rounded-[6%/4.5%] bg-[#151515] p-[3%] shadow-[0_30px_80px_-20px_rgba(0,0,0,0.8),0_0_0_1px_rgba(255,255,255,0.1)_inset]",
        className,
      )}
    >
      <div className="relative h-full overflow-hidden rounded-[3%/2.2%] bg-[#0d0d0d]">
        <ScreenImage shot={shot} sizes="(min-width: 1024px) 420px, 60vw" />
      </div>
    </div>
  );
}

/**
 * Painel de vidro (liquid glass) usado nas cenas. Tem três camadas que a
 * animação de construção (`glassBuild`) revela por ordem: a aresta luminosa
 * (`data-glass-edge`), a superfície de vidro (`data-glass-surface`) e o
 * conteúdo (`data-glass-content`). Sem JavaScript tudo fica visível.
 */
export function Glass({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div data-glass className={cn("relative rounded-2xl", className)}>
      <div
        data-glass-surface
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit] border border-white/10 bg-white/[0.04] shadow-[0_1px_0_0_rgba(255,255,255,0.08)_inset,0_20px_60px_-20px_rgba(0,0,0,0.6)] backdrop-blur-xl"
      >
        <div className="absolute inset-0 bg-[linear-gradient(140deg,rgba(255,255,255,0.10),transparent_40%)]" />
      </div>
      <span
        data-glass-edge
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[inherit] border border-[#c9a2ff]/80 opacity-0 shadow-[0_0_24px_rgba(153,86,246,0.55),inset_0_0_18px_rgba(153,86,246,0.25)]"
      />
      <div data-glass-content className="relative">
        {children}
      </div>
    </div>
  );
}

/** A mesma marca com as peças separadas, para `logoBuild` as montar uma a uma. */
export function KandaMarkParts({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 974 974" role="img" aria-label="Kanda" className={cn("overflow-visible", className)}>
      {["arc", "body", "cap", "head"].map((part) => (
        <use key={part} data-logo-part={part} href={`/kanda/logo.svg#kanda-${part}`} />
      ))}
    </svg>
  );
}

/** Marca Kanda (versão para fundo escuro). */
export function KandaMark({ className }: { className?: string }) {
  return (
    <Image
      src="/kanda/logo.svg"
      alt="Kanda"
      width={974}
      height={974}
      className={className}
    />
  );
}
