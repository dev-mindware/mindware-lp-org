"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useRef } from "react";
import { ArrowRight } from "lucide-react";
import { DESKTOP, gsap, useScene } from "@/components/kanda/motion";
import { SHOTS } from "@/data/kanda/site";
import s from "./home.module.css";

const PRODUCTS = [
  {
    name: "Mindgest",
    tagline: "Facturação, stock e vendas para empresas",
    href: "/mindgest",
    image: "/mindgest/relatorios.png",
    alt: "Relatório de vendas e facturação do Mindgest",
  },
  {
    name: "Kanda",
    tagline: "Gestão completa para escolas e centros de formação",
    href: "/kanda",
    image: SHOTS.dashboard.src,
    alt: SHOTS.dashboard.alt,
  },
];

/** Os dois produtos da casa: abrem como um livro e afastam-se com o scroll. */
export function HeroProducts() {
  const root = useRef<HTMLUListElement>(null);

  const setup = useCallback((mm: ReturnType<typeof gsap.matchMedia>, el: HTMLElement) => {
    mm.add(DESKTOP, () => {
      // profundidade: cada ecrã desliza dentro da sua moldura
      gsap.to("[data-product-shot]", {
        yPercent: -7,
        ease: "none",
        scrollTrigger: { trigger: el, start: "top 80%", end: "bottom top", scrub: 0.6 },
      });
    });
  }, []);
  useScene(root, setup);

  return (
    <ul ref={root} className="grid gap-5 text-left md:grid-cols-2 lg:gap-7">
      {PRODUCTS.map((product) => (
        <li key={product.name} className={s.product}>
          <Link
            href={product.href}
            className="group block h-full overflow-hidden border border-border bg-card shadow-[0_40px_80px_-40px_rgba(153,86,246,0.45)] transition-colors duration-300 hover:border-primary"
          >
            <div className="aspect-[16/9] overflow-hidden border-b border-border bg-[#0d0d0d]">
              <div data-product-shot>
                <Image
                  src={product.image}
                  alt={product.alt}
                  width={1440}
                  height={900}
                  quality={90}
                  sizes="(min-width: 1152px) 540px, (min-width: 768px) 50vw, 100vw"
                  className="aspect-[16/10] w-full object-cover object-left-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
              </div>
            </div>
            <div className="flex items-center justify-between gap-4 p-5 sm:p-6">
              <div>
                <p className="text-lg font-black tracking-tight text-foreground">{product.name}</p>
                <p className="mt-1 text-sm text-muted-foreground">{product.tagline}</p>
              </div>
              <span className="inline-flex size-10 shrink-0 items-center justify-center bg-primary/10 text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-primary-foreground">
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
              </span>
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
}
