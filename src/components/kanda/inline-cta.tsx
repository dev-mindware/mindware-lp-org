import { ArrowRight } from "lucide-react";

/** Ponto de conversão entre cenas. */
export function InlineCta({ text, label, href }: { text: string; label: string; href: string }) {
  const external = href.startsWith("http");
  return (
    <div className="bg-[#0d0d0d] px-5 text-white sm:px-8">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 border-y border-white/10 py-7 sm:flex-row sm:items-center">
        <p className="text-lg font-semibold text-white/80">{text}</p>
        <a
          href={href}
          {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          className="group inline-flex shrink-0 items-center gap-2 border border-[#9956f6]/50 bg-[#9956f6]/10 px-5 py-2.5 text-sm font-bold text-[#d9c2ff] transition-colors hover:bg-[#9956f6] hover:text-white"
        >
          {label}
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
        </a>
      </div>
    </div>
  );
}
