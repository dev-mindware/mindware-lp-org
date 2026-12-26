"use client";

import { useCallback, useEffect, useRef, useState, type ChangeEvent, type FormEvent, type PointerEvent, type ReactNode } from "react";
import { AlertCircle, ArrowRight, CheckCircle2, Loader2, MessageCircle, Send } from "lucide-react";
import Link from "next/link";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { WHATSAPP_URL } from "@/constants/site";
import { DEMO_HASH } from "@/data/kanda/site";
import { TRAINING_WHATSAPP_URL } from "@/data/kanda/training-center";
import { Glass, KandaMarkParts } from "./devices";
import { ANY_SIZE, buildOnEnter, glassBuild, gsap, logoBuild, useScene } from "./motion";
import { SectionHead } from "./section-head";

/** Textos e opções do pedido de demonstração, por público. */
const AUDIENCES = {
  school: {
    title: "A sua instituição está pronta para evoluir?",
    text: "Conheça uma nova forma de gerir a sua instituição com o Kanda. Mostramos o sistema com os casos reais da sua instituição.",
    whatsapp: WHATSAPP_URL,
    companyLabel: "Nome da instituição",
    companyExample: "Ex.: Instituto Horizonte",
    typeLabel: "Tipo de instituição",
    types: [
      "Colégio / escola privada",
      "Escola pública",
      "Instituto médio / técnico-profissional",
      "Centro de formação",
      "Grupo com várias instituições",
    ],
    sizeLabel: "Número de alunos",
    sizes: ["Até 300 alunos", "301 a 800 alunos", "801 a 1.500 alunos", "Mais de 1.500 alunos"],
    interests: [
      "Propinas e finanças",
      "Notas e pautas",
      "Secretaria e documentos",
      "Portal dos encarregados",
      "Tudo: gestão completa da instituição",
    ],
    service: "Kanda — Pedido de demonstração",
    origin: "página Kanda (mindware.ao/kanda)",
  },
  training: {
    title: "Veja o Kanda com um curso do seu centro.",
    text: "Diga-nos que cursos dá. Na demonstração mostramos o percurso completo, da inscrição ao certificado.",
    whatsapp: TRAINING_WHATSAPP_URL,
    companyLabel: "Nome do centro",
    companyExample: "Ex.: Centro Horizonte",
    typeLabel: "Tipo de centro",
    types: ["Formação profissional", "Escola de idiomas", "Informática", "Cursos livres", "Outro"],
    sizeLabel: "Número de formandos",
    sizes: ["Até 100 formandos", "101 a 300 formandos", "301 a 500 formandos", "Mais de 500 formandos"],
    interests: [
      "Inscrições e turmas",
      "Presenças e avaliações",
      "Certificados com QR Code",
      "Pagamentos",
      "Tudo: gestão completa do centro",
    ],
    service: "Kanda — Demonstração para centro de formação",
    origin: "página para centros (mindware.ao/kanda/centros-de-formacao)",
  },
};

const emptyForm = ({ types, sizes, interests }: (typeof AUDIENCES)[keyof typeof AUDIENCES]) => ({
  company: "",
  name: "",
  phone: "",
  email: "",
  institutionType: types[0],
  students: sizes[0],
  interest: interests[4],
  note: "",
  website_hp: "",
});

const field =
  "border-white/10 bg-white/[0.04] text-white placeholder:text-white/30 focus-visible:border-[#9956f6] focus-visible:ring-[#9956f6]/25";
const label = "text-[11px] font-bold tracking-[0.15em] text-white/60 uppercase";

/** Botão com atracção magnética ao cursor (microinteracção). */
function Magnetic({ children }: { children: ReactNode }) {
  const move = (e: PointerEvent<HTMLSpanElement>) => {
    if (e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.18}px, ${(e.clientY - r.top - r.height / 2) * 0.3}px)`;
  };
  return (
    <span
      className="inline-block w-full whitespace-nowrap transition-transform duration-200 ease-out sm:w-auto"
      onPointerMove={move}
      onPointerLeave={(e) => (e.currentTarget.style.transform = "")}
    >
      {children}
    </span>
  );
}

/** Cena 10 — Final Conversion: pedido de demonstração, enviado pelo mesmo canal de leads do site. */
export function FinalCta({ audience = "school" }: { audience?: keyof typeof AUDIENCES }) {
  const copy = AUDIENCES[audience];
  const [form, setForm] = useState(() => emptyForm(copy));
  const [mountedAt, setMountedAt] = useState(0);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [error, setError] = useState<string | null>(null);

  useEffect(() => setMountedAt(Date.now()), []);

  // fecho da história: o logótipo volta a montar-se e o formulário constrói-se
  const root = useRef<HTMLElement>(null);
  const setup = useCallback((mm: ReturnType<typeof gsap.matchMedia>, el: HTMLElement) => {
    mm.add(ANY_SIZE, () => {
      const mark = el.querySelector("[data-final-mark]") as HTMLElement;
      const card = el.querySelector("[data-final-form]") as HTMLElement;
      buildOnEnter(mark, logoBuild(mark));
      buildOnEnter(card, glassBuild(card));
    });
  }, []);
  useScene(root, setup);

  const onChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
    if (status === "error") {
      setStatus("idle");
      setError(null);
    }
  };

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!form.company.trim() || !form.name.trim() || !form.phone.trim() || !form.email.includes("@")) {
      setStatus("error");
      setError("Preencha a instituição, o seu nome, o contacto e um email válido.");
      return;
    }
    setStatus("loading");
    setError(null);
    const message = [
      `${copy.typeLabel}: ${form.institutionType}`,
      `${copy.sizeLabel}: ${form.students}`,
      `Interesse principal: ${form.interest}`,
      `Origem: ${copy.origin}`,
      form.note.trim() ? `Observações: ${form.note.trim()}` : "",
    ]
      .filter(Boolean)
      .join("\n");
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          phone: form.phone,
          company: form.company,
          serviceType: copy.service,
          message,
          website_hp: form.website_hp,
          _t: mountedAt,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "Não foi possível enviar o pedido.");
      setStatus("success");
      setForm(emptyForm(copy));
    } catch (err) {
      setStatus("error");
      setError(
        err instanceof Error
          ? err.message
          : "Não foi possível enviar o pedido. Tente novamente ou fale connosco pelo WhatsApp.",
      );
    }
  };

  return (
    <section id={DEMO_HASH} ref={root} className="relative scroll-mt-20 overflow-hidden bg-[#0d0d0d] py-24 text-white lg:py-32">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_100%,rgba(153,86,246,0.3),transparent_70%)]"
      />
      <div className="relative mx-auto grid max-w-6xl gap-12 px-5 sm:px-8 lg:grid-cols-[1fr_1.1fr] lg:items-start">
        <div className="lg:sticky lg:top-28">
          <div data-final-mark>
            <KandaMarkParts className="size-14 drop-shadow-[0_0_30px_rgba(153,86,246,0.8)]" />
          </div>
          <SectionHead>
          <h2 className="mt-6 text-4xl leading-[1.05] font-black tracking-tight text-balance sm:text-5xl">
            {copy.title}
          </h2>
          <p className="mt-5 max-w-md text-lg text-white/65">{copy.text}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Magnetic>
              <a
                href="#form-demo"
                className="group inline-flex w-full items-center justify-center gap-2 bg-[#9956f6] px-7 py-3.5 font-bold shadow-[0_8px_40px_rgba(153,86,246,0.55)] transition-colors hover:bg-[#a76bff] sm:w-auto"
              >
                Solicitar demonstração
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </a>
            </Magnetic>
            <Magnetic>
              <a
                href={copy.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 border border-white/15 px-7 py-3.5 font-semibold transition-colors hover:border-[#9956f6] hover:text-[#c9a2ff] sm:w-auto"
              >
                <MessageCircle className="size-4" />
                Falar com a Mindware
              </a>
            </Magnetic>
          </div>
          <p className="mt-10 text-sm text-white/40">
            Kanda é um produto <span className="font-semibold text-white/70">Mindware</span>.
          </p>
          </SectionHead>
        </div>

        <div data-final-form>
        <Glass className="p-6 sm:p-8">
          {status === "success" ? (
            <div className="py-10 text-center">
              <CheckCircle2 className="mx-auto size-12 text-[#b57bff]" />
              <h3 className="mt-4 text-2xl font-black">Pedido recebido</h3>
              <p className="mx-auto mt-2 max-w-sm text-white/60">
                A equipa da Mindware vai contactá-lo para marcar a demonstração.
              </p>
              <button
                type="button"
                onClick={() => setStatus("idle")}
                className="mt-6 border border-white/15 px-5 py-2.5 text-sm font-semibold hover:border-[#9956f6]"
              >
                Enviar outro pedido
              </button>
            </div>
          ) : (
            <form id="form-demo" onSubmit={onSubmit} className="scroll-mt-28 space-y-5" noValidate>
              <div className="sr-only" aria-hidden="true">
                <label htmlFor="ms-website">Website</label>
                <input id="ms-website" name="website_hp" tabIndex={-1} autoComplete="off" value={form.website_hp} onChange={onChange} />
              </div>
              <h3 className="text-xl font-black">Agendar demonstração</h3>

              <div className="space-y-2">
                <label htmlFor="ms-company" className={label}>{copy.companyLabel}</label>
                <Input id="ms-company" name="company" required placeholder={copy.companyExample} value={form.company} onChange={onChange} className={field} />
              </div>
              <div className="grid gap-5 sm:grid-cols-2">
                <div className="space-y-2">
                  <label htmlFor="ms-name" className={label}>Nome do responsável</label>
                  <Input id="ms-name" name="name" required autoComplete="name" value={form.name} onChange={onChange} className={field} />
                </div>
                <div className="space-y-2">
                  <label htmlFor="ms-phone" className={label}>Telefone / WhatsApp</label>
                  <Input id="ms-phone" name="phone" type="tel" required autoComplete="tel" placeholder="+244 9XX XXX XXX" value={form.phone} onChange={onChange} className={field} />
                </div>
              </div>
              <div className="space-y-2">
                <label htmlFor="ms-email" className={label}>Email</label>
                <Input id="ms-email" name="email" type="email" required autoComplete="email" value={form.email} onChange={onChange} className={field} />
              </div>
              <div className="grid gap-5 sm:grid-cols-2">
                {(
                  [
                    ["ms-type", "institutionType", copy.typeLabel, copy.types],
                    ["ms-students", "students", copy.sizeLabel, copy.sizes],
                  ] as const
                ).map(([id, name, text, options]) => (
                  <div key={id} className="space-y-2">
                    <label htmlFor={id} className={label}>{text}</label>
                    <select
                      id={id}
                      name={name}
                      value={form[name]}
                      onChange={onChange}
                      className={`h-9 w-full rounded-md border px-3 text-sm outline-none ${field}`}
                    >
                      {options.map((o) => (
                        <option key={o} className="bg-[#121212]">{o}</option>
                      ))}
                    </select>
                  </div>
                ))}
              </div>
              <div className="space-y-2">
                <label htmlFor="ms-interest" className={label}>Interesse principal</label>
                <select id="ms-interest" name="interest" value={form.interest} onChange={onChange} className={`h-9 w-full rounded-md border px-3 text-sm outline-none ${field}`}>
                  {copy.interests.map((o) => (
                    <option key={o} className="bg-[#121212]">{o}</option>
                  ))}
                </select>
              </div>
              <div className="space-y-2">
                <label htmlFor="ms-note" className={label}>
                  Observações <span className="font-normal tracking-normal normal-case">(opcional)</span>
                </label>
                <Textarea id="ms-note" name="note" rows={3} value={form.note} onChange={onChange} className={`min-h-20 ${field}`} />
              </div>

              {status === "error" && error ? (
                <p role="alert" className="flex items-start gap-2 rounded-md border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-300">
                  <AlertCircle className="mt-0.5 size-4 shrink-0" />
                  {error}
                </p>
              ) : null}

              <button
                type="submit"
                disabled={status === "loading"}
                className="inline-flex w-full items-center justify-center gap-2 bg-[#9956f6] px-6 py-3.5 font-bold transition-colors hover:bg-[#a76bff] disabled:opacity-60"
              >
                {status === "loading" ? <Loader2 className="size-4 animate-spin" /> : <Send className="size-4" />}
                {status === "loading" ? "A enviar..." : "Solicitar demonstração"}
              </button>
              <p className="text-[11px] leading-relaxed text-white/40">
                Usamos estes dados apenas para responder ao seu pedido, nos termos da{" "}
                <Link href="/privacy-policy" className="text-[#c9a2ff] hover:underline">Política de Privacidade</Link>.
              </p>
            </form>
          )}
        </Glass>
        </div>
      </div>
    </section>
  );
}
