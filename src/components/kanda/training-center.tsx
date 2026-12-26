import { Award, CalendarCheck, Check, ClipboardList, CreditCard, GraduationCap, MessageCircle, Smartphone } from "lucide-react";
import { DEMO_HASH } from "@/data/kanda/site";
import { ADDONS, ANNUAL_BILLED_MONTHS, formatKz, type Plan } from "@/data/kanda/plans";
import { TRAINING_FAQ, TRAINING_WHATSAPP_URL } from "@/data/kanda/training-center";
import { Glass, KandaMark } from "./devices";
import { SectionHead } from "./section-head";

const STEPS = [
  {
    icon: ClipboardList,
    title: "Inscrições",
    text: "Crie o curso, abra a turma ou edição e inscreva os formandos. Se já tem a lista em Excel, importa-a.",
  },
  {
    icon: CalendarCheck,
    title: "Presenças",
    text: "Horários e assiduidade por turma, no lugar das folhas soltas que ninguém encontra no fim do curso.",
  },
  {
    icon: GraduationCap,
    title: "Avaliações",
    text: "Avaliação simplificada e conclusão directa da formação, sem os passos que só fazem sentido numa escola.",
  },
  {
    icon: Award,
    title: "Certificados com QR Code",
    text: "Concluída a formação, emita o certificado com a marca do centro. Quem o recebe confirma-o pelo QR Code.",
  },
  {
    icon: CreditCard,
    title: "Pagamentos",
    text: "Mensalidades, comprovativos e facturação. Veja quem pagou, quem deve e quanto.",
  },
  {
    icon: Smartphone,
    title: "Portal do formando",
    text: "Cada formando consulta a sua informação e recebe os comunicados do centro no telemóvel.",
  },
];

function WhatsAppButton({ label }: { label: string }) {
  return (
    <a
      href={TRAINING_WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center justify-center gap-2 bg-[#9956f6] px-7 py-3.5 font-bold shadow-[0_8px_40px_rgba(153,86,246,0.55)] transition-colors hover:bg-[#a76bff]"
    >
      <MessageCircle className="size-4" />
      {label}
    </a>
  );
}

/** Desenho decorativo no lugar do QR Code: não é um código legível. */
function QrDrawing() {
  const size = 21;
  const inFinder = (x: number, y: number) => (x < 8 && y < 8) || (x > 12 && y < 8) || (x < 8 && y > 12);
  const cells = Array.from({ length: size * size }, (_, i) => [i % size, Math.floor(i / size)]).filter(
    ([x, y]) => !inFinder(x, y) && (x * 7 + y * 11 + x * y * 3) % 5 < 2,
  );
  return (
    <svg viewBox="0 0 21 21" aria-hidden="true" shapeRendering="crispEdges" className="size-16 shrink-0 sm:size-20">
      {[[0, 0], [14, 0], [0, 14]].map(([x, y]) => (
        <g key={`${x}-${y}`}>
          <rect x={x + 0.5} y={y + 0.5} width="6" height="6" fill="none" stroke="currentColor" />
          <rect x={x + 2} y={y + 2} width="3" height="3" fill="currentColor" />
        </g>
      ))}
      {cells.map(([x, y]) => (
        <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" fill="currentColor" />
      ))}
    </svg>
  );
}

function CertificateExample() {
  return (
    <figure>
      <div className="relative bg-[#faf8ff] p-3 text-[#1c1330] shadow-[0_40px_120px_-30px_rgba(153,86,246,0.8)] lg:rotate-2">
        <div className="border-2 border-[#9956f6]/60 px-5 py-7 text-center sm:px-8 sm:py-9">
          <p className="text-xs font-bold text-[#6b2fc4]">Centro de Formação Exemplo</p>
          <p className="mt-4 text-2xl font-black tracking-tight sm:text-3xl">Certificado de Formação</p>
          <p className="mt-5 text-sm text-[#1c1330]/70">Certifica-se que</p>
          <p className="mt-1 text-xl font-bold">Nome do Formando</p>
          <p className="mx-auto mt-3 max-w-xs text-sm text-[#1c1330]/70">
            concluiu com aproveitamento o curso de Informática na Óptica do Utilizador.
          </p>
          <div className="mt-7 flex items-end justify-between gap-6 text-left">
            <div className="flex-1 border-t border-[#1c1330]/40 pt-2 text-xs text-[#1c1330]/70">A Direcção</div>
            <QrDrawing />
          </div>
        </div>
      </div>
      <figcaption className="mt-5 text-center text-xs text-white/50">Exemplo ilustrativo, com dados fictícios.</figcaption>
    </figure>
  );
}

export function TrainingHero({ monthly }: { monthly: number }) {
  return (
    <section className="relative overflow-hidden pt-32 pb-20 lg:pt-40 lg:pb-28">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(ellipse_60%_60%_at_75%_35%,rgba(153,86,246,0.28),transparent_70%)]"
      />
      <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1.15fr_1fr]">
        <div>
          <p className="flex items-center gap-3 font-semibold text-[#d9c2ff]">
            <KandaMark className="size-9" />
            Kanda para centros de formação
          </p>
          <h1 className="mt-6 text-5xl leading-[1.02] font-black tracking-tight text-balance sm:text-6xl">
            Do primeiro inscrito ao certificado.
          </h1>
          <p className="mt-6 max-w-lg text-lg text-white/70">
            Quantos certificados ainda faz à mão? Inscrições, presenças, pagamentos e certificados com QR Code num
            só sistema, para cursos livres, idiomas e formação profissional.
          </p>
          <p className="mt-7 text-3xl font-black tracking-tight">
            {formatKz(monthly)} <span className="text-base font-medium text-white/60">por mês, até 300 formandos</span>
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <WhatsAppButton label="Falar no WhatsApp" />
            <a
              href={`#${DEMO_HASH}`}
              className="inline-flex items-center justify-center border border-white/15 px-7 py-3.5 font-semibold transition-colors hover:border-[#9956f6] hover:text-[#c9a2ff]"
            >
              Pedir demonstração
            </a>
          </div>
        </div>
        <CertificateExample />
      </div>
    </section>
  );
}

export function TrainingSteps() {
  return (
    <section id="como-funciona" className="scroll-mt-20 border-t border-white/10 py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHead className="max-w-2xl">
          <h2 className="text-4xl leading-[1.05] font-black tracking-tight text-balance sm:text-5xl">
            O curso inteiro no mesmo sítio.
          </h2>
          <p className="mt-4 text-lg text-white/65">Cada etapa usa os dados da anterior. Ninguém volta a escrever o mesmo nome.</p>
        </SectionHead>
        <ul className="mt-12 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {STEPS.map(({ icon: Icon, title, text }) => (
            <li key={title} className="border-t border-white/15 pt-5">
              <Icon aria-hidden="true" className="size-6 text-[#b57bff]" />
              <h3 className="mt-4 text-xl font-bold">{title}</h3>
              <p className="mt-2 text-white/65">{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function TrainingPlan({ plan, monthly }: { plan: Plan; monthly: number }) {
  return (
    <section id="preco" className="scroll-mt-20 py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHead className="max-w-2xl">
          <h2 className="text-4xl leading-[1.05] font-black tracking-tight text-balance sm:text-5xl">
            Um plano, com o preço à vista.
          </h2>
        </SectionHead>
        <Glass className="mt-10 p-6 sm:p-10">
          <div className="grid gap-10 lg:grid-cols-[1fr_1.3fr]">
            <div>
              <h3 className="text-xl font-bold">Plano {plan.name}</h3>
              <p className="mt-4 text-5xl font-black tracking-tight">{formatKz(monthly)}</p>
              <p className="mt-1 text-white/60">por mês, por centro</p>
              <p className="mt-4 text-sm text-white/65">
                No pagamento anual paga {ANNUAL_BILLED_MONTHS} meses e usa 12: {formatKz(monthly * ANNUAL_BILLED_MONTHS)} por ano.
              </p>
              <div className="mt-7 flex flex-col items-stretch sm:items-start">
                <WhatsAppButton label="Falar no WhatsApp" />
              </div>
            </div>
            <div className="grid gap-8 sm:grid-cols-[1.4fr_1fr]">
              <div>
                <h4 className="font-bold">O que inclui</h4>
                <ul className="mt-4 space-y-3 text-white/80">
                  {plan.features.flatMap((group) => group.items).map((item) => (
                    <li key={item} className="flex gap-2.5">
                      <Check aria-hidden="true" className="mt-1 size-4 shrink-0 text-[#b57bff]" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="font-bold">Até</h4>
                <ul className="mt-4 space-y-3 text-white/80">
                  {plan.limits.map((limit) => (
                    <li key={limit}>{limit}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </Glass>
        <ul className="mt-6 flex flex-col gap-2 text-sm text-white/60 sm:flex-row sm:flex-wrap sm:gap-x-8">
          {ADDONS.map((addon) => (
            <li key={addon.name}>
              {addon.name.replace("alunos", "formandos")}: mais {formatKz(addon.monthly)} por mês
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function TrainingFaq() {
  return (
    <section id="perguntas" className="scroll-mt-20 border-t border-white/10 py-20 lg:py-28">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 sm:px-8 lg:grid-cols-[1fr_1.6fr]">
        <h2 className="text-4xl leading-[1.05] font-black tracking-tight text-balance">Perguntas frequentes</h2>
        <dl className="divide-y divide-white/10">
          {TRAINING_FAQ.map(({ question, answer }) => (
            <div key={question} className="py-6 first:pt-0">
              <dt className="text-lg font-bold">{question}</dt>
              <dd className="mt-2 text-white/65">{answer}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
