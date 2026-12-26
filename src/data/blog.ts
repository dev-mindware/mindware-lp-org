export interface Author {
  id: string;
  name: string;
  avatarUrl: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
}

export interface Post {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  coverImage: string;
  createdAt: string;
  readingTime: string;
  featured?: boolean;
  author: Author;
  category: Category;
}

const mockAuthors: Author[] = [
  {
    id: "mindware",
    name: "Equipa Mindware",
    avatarUrl: "/logo.png",
  },
  {
    id: "gti",
    name: "GTI Labs",
    avatarUrl: "/images/testimonials/avatar-1.jpg",
  },
];

export const mockCategories: Category[] = [
  {
    id: "ai",
    name: "Inteligência Artificial",
    slug: "inteligencia-artificial",
  },
  { id: "frontend", name: "Front-end", slug: "front-end" },
  { id: "backend", name: "Back-end", slug: "back-end" },
  { id: "soft-skills", name: "Soft Skills", slug: "soft-skills" },
  { id: "gestao-escolar", name: "Gestão Escolar", slug: "gestao-escolar" },
];

export const mockPosts: Post[] = [
  {
    id: "1",
    title:
      "Visão computacional com Python: do reconhecimento de imagens à prática",
    slug: "visao-computacional-com-python",
    excerpt:
      "Descubra como criar sistemas de reconhecimento e processamento de imagens usando as melhores práticas da atualidade num guia prático.",
    content: `<h2>O que é Visão Computacional?</h2><p>A Visão Computacional é um campo fascinante da IA...</p>`,
    coverImage:
      "https://images.unsplash.com/photo-1555949963-aa79dcee981c?q=80&w=1470&auto=format&fit=crop",
    createdAt: "2024-03-01T10:00:00Z",
    readingTime: "5 min de leitura",
    featured: true,
    author: mockAuthors[0],
    category: mockCategories[0],
  },
  {
    id: "2",
    title: "Além do Copilot: o que são Workflows Agênticos na prática",
    slug: "alem-do-copilot-workflows-agenticos",
    excerpt:
      "A evolução da automação com IA. Entenda como múltiplos agentes cooperam para resolver problemas de software complexos.",
    content:
      "<h2>A era dos Agentes</h2><p>A inteligência artificial evoluiu de simples chatbots para agentes autônomos...</p>",
    coverImage:
      "https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=1632&auto=format&fit=crop",
    createdAt: "2024-03-02T14:30:00Z",
    readingTime: "8 min de leitura",
    featured: true,
    author: mockAuthors[0],
    category: mockCategories[0],
  },
  {
    id: "3",
    title: "Como a IA está mudando o jeito de aprender programação do zero",
    slug: "como-ia-muda-aprendizado-programacao",
    excerpt:
      "Estudar com IA funciona mesmo? Veja as metodologias mais eficientes para aprender a codar com a ajuda do ChatGPT e Claude.",
    content:
      "<h2>O fim do stack overflow?</h2><p>Não, mas sim o início de uma nova era de tutoriais individualizados...</p>",
    coverImage:
      "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=1565&auto=format&fit=crop",
    createdAt: "2024-03-03T09:15:00Z",
    readingTime: "4 min de leitura",
    featured: true,
    author: mockAuthors[0],
    category: mockCategories[0],
  },
  {
    id: "4",
    title: "Seu primeiro projeto com Angular: Guia essencial",
    slug: "seu-primeiro-projeto-com-angular",
    excerpt:
      "Guia rápido com os comandos essenciais para iniciar a sua carreira no framework TypeScript da Google.",
    content: `<h2>Preparando o ambiente</h2><p>Começar com Angular CLI é um ótimo caminho...</p>`,
    coverImage:
      "https://images.unsplash.com/photo-1605379399642-870262d3d051?q=80&w=1506&auto=format&fit=crop",
    createdAt: "2024-02-28T11:00:00Z",
    readingTime: "6 min de leitura",
    featured: false,
    author: mockAuthors[1],
    category: mockCategories[1],
  },
  {
    id: "5",
    title: "JavaScript: desvende objetos de uma vez por todas!",
    slug: "javascript-desvende-objetos",
    excerpt:
      "Tudo o que precisa de saber para dominar objetos em JS, métodos imutáveis e manipulação de estado.",
    content: "<h2>Objetos no Core</h2><p>É impossível fugir deles em JS...</p>",
    coverImage:
      "https://images.unsplash.com/photo-1555099962-4199c345e5dd?q=80&w=1470&auto=format&fit=crop",
    createdAt: "2024-02-25T16:20:00Z",
    readingTime: "10 min de leitura",
    featured: false,
    author: mockAuthors[0],
    category: mockCategories[1],
  },
  {
    id: "6",
    title: "Além do código, por que deveria investir em Soft Skills?",
    slug: "porque-investir-soft-skills",
    excerpt:
      "A comunicação e a empatia são as verdadeiras linguagens universais do desenvolvimento em equipe.",
    content:
      "<h2>Trabalho em equipe</h2><p>Soft skills ditam a dinâmica real de um time tech...</p>",
    coverImage:
      "https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1470&auto=format&fit=crop",
    createdAt: "2024-02-15T09:00:00Z",
    readingTime: "3 min de leitura",
    featured: false,
    author: mockAuthors[0],
    category: mockCategories[3],
  },
  {
    id: "7",
    title: "Como escolher software de gestão escolar em Angola",
    slug: "como-escolher-software-gestao-escolar-angola",
    excerpt:
      "Guia para directores de escolas, colégios e centros de formação: o que exigir, que perguntas fazer e quanto custa.",
    content: `<p>Matrículas em papel, notas em folhas de Excel, propinas num caderno: quando cada área da escola guarda a sua própria informação, fechar o trimestre ou saber quem tem pagamentos em atraso demora dias. Um software de gestão escolar junta tudo num só sistema. Este guia ajuda a direcção a escolher um.</p>
<h2>1. Comece pelos seus problemas</h2>
<p>Antes de ver demonstrações, escreva os três problemas que mais tempo ou dinheiro custam à instituição. Por exemplo:</p>
<ul><li>propinas em atraso que ninguém sabe somar;</li><li>pautas trimestrais feitas à mão;</li><li>filas na secretaria para pedir declarações;</li><li>encarregados que só sabem das faltas no fim do período.</li></ul>
<p>Peça a cada fornecedor que mostre como resolve exactamente esses três.</p>
<h2>2. O que o sistema deve cobrir</h2>
<ul><li><strong>Secretaria:</strong> candidaturas, matrículas, processo do aluno, declarações e certificados.</li><li><strong>Pedagogia:</strong> turmas, horários, notas, pautas trimestrais, assiduidade e boletins.</li><li><strong>Finanças:</strong> propinas, multas, recibos, comprovativos e dívidas por antiguidade.</li><li><strong>Famílias:</strong> um portal onde o aluno e o encarregado consultam notas e pagamentos.</li><li><strong>Direcção:</strong> um painel com os números da escola e relatórios para exportar.</li></ul>
<h2>3. Perguntas a fazer antes de assinar</h2>
<ul><li>Funciona no navegador ou é preciso instalar em cada computador?</li><li>Que acontece quando a internet falha?</li><li>Consigo importar os alunos que já tenho em Excel?</li><li>Cada pessoa vê apenas o que lhe compete? Fica registado quem alterou uma nota?</li><li>Produz os mapas que o MED pede à minha instituição? Mostre-me um.</li><li>Como são emitidos os documentos de pagamento e que certificação da AGT têm?</li><li>Quem dá formação e apoio, e em quanto tempo responde?</li><li>Se deixar o serviço, como recupero os meus dados?</li></ul>
<h2>4. Calcule o custo de um ano</h2>
<p>Compare o valor anual e não só a mensalidade. Some os limites de alunos e utilizadores, os extras, a formação, a migração dos dados e o equipamento.</p>
<h2>5. Mude por fases</h2>
<p>Não precisa de mudar tudo de uma vez. A meio do ano lectivo pode começar pela cobrança e migrar a parte académica antes do ano seguinte. Escolha uma pessoa responsável, importe os dados, confirme-os numa turma e só depois alargue.</p>
<h2>Como o Kanda responde</h2>
<p>O <a href="/kanda">Kanda</a> é o software de gestão escolar da Mindware. Funciona no navegador e reúne matrículas, notas e pautas trimestrais, propinas, secretaria, portal dos encarregados e importação a partir de Excel.</p>
<p>Preços mensais dos planos:</p>
<ul><li><strong>Centro de Formação:</strong> 12.000 Kz (até 300 formandos);</li><li><strong>Cobrança:</strong> 14.900 Kz (até 300 alunos, só cobrança de propinas);</li><li><strong>Essencial:</strong> 20.000 Kz (até 300 alunos);</li><li><strong>Profissional:</strong> 49.900 Kz (até 1.500 alunos, com alerta de risco de abandono escolar);</li><li><strong>Enterprise:</strong> 99.900 Kz (alunos ilimitados e várias escolas).</li></ul>
<p>No pagamento anual paga 10 meses e usa 12. Confirme os limites e o que cada plano inclui na <a href="/kanda#planos">página de planos</a>.</p>
<p><strong><a href="/kanda#demonstracao">Peça uma demonstração</a></strong> e leve os seus três problemas.</p>`,
    coverImage: "/kanda/ecras/dashboard.png",
    createdAt: "2026-12-23T09:00:00Z",
    readingTime: "4 min de leitura",
    featured: true,
    author: mockAuthors[0],
    category: mockCategories[4],
  },
];

// Funções Helpers (Serviços Mockados)
export async function getPosts(): Promise<Post[]> {
  // Simulando DB delay
  await new Promise((resolve) => setTimeout(resolve, 500));
  return mockPosts.sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
  );
}

export async function getFeaturedPosts(): Promise<Post[]> {
  const posts = await getPosts();
  return posts.filter((post) => post.featured).slice(0, 3);
}

export async function getPostsByCategory(
  categorySlug: string,
): Promise<Post[]> {
  const posts = await getPosts();
  return posts.filter((post) => post.category.slug === categorySlug);
}

export async function getPostBySlug(slug: string): Promise<Post | undefined> {
  const posts = await getPosts();
  return posts.find((post) => post.slug === slug);
}
