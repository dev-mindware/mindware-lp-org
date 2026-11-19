import Image from "next/image";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import type { Shot } from "@/data/mindschool/site";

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
      className={cn("h-full w-full object-cover object-top", className)}
    />
  );
}

/**
 * Portátil em CSS: ecrã 16:10 com moldura, reflexo de vidro e base.
 * O conteúdo do ecrã vem por `children`, para as cenas poderem trocá-lo.
 */
export function Laptop({
  children,
  className,
  screenClassName,
}: {
  children: ReactNode;
  className?: string;
  screenClassName?: string;
}) {
  return (
    <div className={cn("relative", className)}>
      <div className="relative rounded-[1.4%/2.2%] bg-gradient-to-b from-[#3a3a3e] to-[#1c1c1f] p-[1.6%] shadow-[0_40px_120px_-20px_rgba(153,86,246,0.35),0_0_0_1px_rgba(255,255,255,0.08)_inset]">
        <div
          className={cn(
            "relative aspect-[16/10] overflow-hidden rounded-[0.6%/1%] bg-[#0d0d0d]",
            screenClassName,
          )}
        >
          {children}
          {/* reflexo de vidro */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[linear-gradient(115deg,rgba(255,255,255,0.10)_0%,rgba(255,255,255,0.02)_28%,transparent_45%)]"
          />
        </div>
        <div
          aria-hidden="true"
          className="absolute top-[0.6%] left-1/2 h-[1.1%] w-[1.1%] -translate-x-1/2 rounded-full bg-black/80"
        />
      </div>
      <div
        aria-hidden="true"
        className="relative mx-[-6%] h-[clamp(8px,1.6vw,18px)] rounded-b-[40%_100%] bg-gradient-to-b from-[#c9c9cf] via-[#8d8d94] to-[#4a4a50]"
      >
        <div className="absolute top-0 left-1/2 h-[45%] w-[16%] -translate-x-1/2 rounded-b-xl bg-black/25" />
      </div>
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

/** Painel de vidro (liquid glass) usado nas cenas. */
export function Glass({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] shadow-[0_1px_0_0_rgba(255,255,255,0.08)_inset,0_20px_60px_-20px_rgba(0,0,0,0.6)] backdrop-blur-xl",
        className,
      )}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(140deg,rgba(255,255,255,0.10),transparent_40%)]"
      />
      <div className="relative">{children}</div>
    </div>
  );
}

/** Marca MindSchool (versão para fundo escuro). */
export function MindSchoolMark({ className }: { className?: string }) {
  return (
    <Image
      src="/mindschool/logo.svg"
      alt="MindSchool"
      width={974}
      height={974}
      className={className}
    />
  );
}
