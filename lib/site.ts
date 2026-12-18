/**
 * Serralheria Joseph — fonte única de verdade do conteúdo do site.
 *
 * Os componentes apenas renderizam o que estiver aqui.
 *
 * PENDENTE antes de publicar (marcado com TODO):
 *  - domínio oficial (NEXT_PUBLIC_SITE_URL) e e-mail
 *  - trocar as imagens de banco/IA por fotos reais dos trabalhos
 */

/** Domínio usado quando NEXT_PUBLIC_SITE_URL não está configurada. */
const DOMINIO_PADRAO = "https://serralheriajoseph.com.br";

/**
 * Resolve o domínio canônico a partir da variável de ambiente.
 *
 * Isso roda em build e derruba o deploy inteiro quando dá errado:
 *
 * - a variável pode existir **vazia** no painel da hospedagem. `??` não
 *   pega isso, e `new URL("")` quebra o build com ERR_INVALID_URL;
 * - pode vir sem protocolo, o que também é inválido para `new URL`;
 * - pode vir com barra final ou caminho, gerando canonical com barra dupla.
 *
 * O `.origin` normaliza tudo e nunca deixa barra no fim.
 */
function resolverDominio(): string {
  const bruto = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (!bruto) return DOMINIO_PADRAO;

  const candidato = /^https?:\/\//i.test(bruto) ? bruto : `https://${bruto}`;
  try {
    return new URL(candidato).origin;
  } catch {
    console.warn(
      `[site] NEXT_PUBLIC_SITE_URL inválida (${JSON.stringify(bruto)}); ` +
        `usando ${DOMINIO_PADRAO}`,
    );
    return DOMINIO_PADRAO;
  }
}

export const site = {
  name: "Serralheria Joseph",
  tagline: "Serralheria sob medida",
  city: "Brasília",
  state: "DF",
  url: resolverDominio(),
  // TODO: e-mail real do cliente
  email: "contato@serralheriajoseph.com.br",
  phoneDisplay: "(61) 99339-1508",
  /** Formato internacional, apenas dígitos — usado no link do WhatsApp. */
  phoneE164: "5561993391508",
  phoneTel: "+5561993391508",
} as const;

export const cta = {
  /** CTA principal, consistente em todo o site. */
  primary: "Pedir orçamento no WhatsApp",
  primaryShort: "Pedir orçamento",
  whatsapp: "Falar no WhatsApp",
  final: "Falar com o Joseph",
  areas: "Consultar atendimento na minha região",
} as const;

export type NavItem = { label: string; href: string };

/**
 * Âncoras da home, prefixadas com "/" para funcionarem também a partir de
 * outra página.
 */
export const nav: NavItem[] = [
  { label: "Serviços", href: "/#servicos" },
  { label: "Trabalhos", href: "/#trabalhos" },
  { label: "Como funciona", href: "/#como-funciona" },
  { label: "Áreas atendidas", href: "/#areas" },
];

export type IconName = "portao" | "escada" | "cobertura" | "grade";

export type Service = {
  slug: string;
  title: string;
  description: string;
  icon: IconName;
  /** Caminho em /public/fotos quando houver foto. */
  photo?: string;
  photoAlt?: string;
};

export const services: Service[] = [
  {
    slug: "portoes",
    title: "Portões",
    description:
      "Portões de correr, basculantes e sociais, feitos sob medida para a sua entrada, com automação quando você quiser.",
    icon: "portao",
  },
  {
    slug: "grades-guarda-corpos",
    title: "Grades e guarda-corpos",
    description:
      "Grades de janela, de proteção e guarda-corpos de varanda e sacada, com segurança e acabamento limpo.",
    icon: "grade",
  },
  {
    slug: "escadas-corrimaos",
    title: "Escadas e corrimãos",
    description:
      "Escadas metálicas, corrimãos e rampas, medidos no local para encaixar certinho no seu espaço.",
    icon: "escada",
  },
  {
    slug: "coberturas-estruturas",
    title: "Coberturas e estruturas",
    description:
      "Coberturas de garagem, pergolados e estruturas metálicas para casas, comércios e galpões.",
    icon: "cobertura",
  },
];

export type Work = {
  slug: string;
  /** Etiqueta curta do tipo de serviço. */
  tag: string;
  title: string;
  caption: string;
  photo: string;
  alt: string;
  /**
   * Formato do cartão na galeria: "tall" e "medium" ocupam 2 colunas,
   * "wide" ocupa 3 (grade de 6). Cada fileira precisa somar 6.
   */
  shape: "tall" | "medium" | "wide";
};

/**
 * TODO: as imagens abaixo são ilustrativas (banco de imagens e IA). Trocar
 * por fotos reais dos trabalhos do Joseph antes de publicar de verdade.
 */
export const works: Work[] = [
  {
    slug: "escada-metalica",
    tag: "Escadas",
    title: "Escada metálica",
    caption: "Estrutura em aço, degraus de madeira e corrimão sob medida.",
    photo: "/fotos/escada.webp",
    alt: "Escada metálica com degraus de madeira e corrimão preto em uma casa moderna",
    shape: "tall",
  },
  {
    slug: "grade-janela",
    tag: "Grades",
    title: "Grade de janela e sacada",
    caption: "Proteção para a janela e guarda-corpo na mesma linha de design.",
    photo: "/fotos/grade.webp",
    alt: "Grade de proteção em ferro preto numa janela e guarda-corpo de sacada",
    shape: "tall",
  },
  {
    slug: "grade-oficina",
    tag: "Na oficina",
    title: "Peça trabalhada na forja",
    caption: "Detalhes e ornamentos são moldados na oficina, peça por peça.",
    photo: "/fotos/oficina-grade.webp",
    alt: "Serralheiro moldando uma peça de metal em brasa sobre a bigorna, na oficina",
    shape: "tall",
  },
  {
    slug: "portao-correr",
    tag: "Portões",
    title: "Portão de correr",
    caption: "Lâminas horizontais em aço preto para garagem de casa.",
    photo: "/fotos/portao.webp",
    alt: "Portão de correr em aço preto com lâminas horizontais na entrada de uma casa de tijolos",
    shape: "wide",
  },
  {
    slug: "cobertura-garagem",
    tag: "Coberturas",
    title: "Cobertura e pergolado",
    caption: "Estrutura metálica para garagem e entrada da casa.",
    photo: "/fotos/cobertura.webp",
    alt: "Pergolado de estrutura metálica preta cobrindo a garagem de uma casa moderna",
    shape: "wide",
  },
  {
    slug: "fabricacao-portoes",
    tag: "Na oficina",
    title: "Fabricação de portões",
    caption: "Os portões são montados e soldados na própria oficina.",
    photo: "/fotos/oficina-portoes.webp",
    alt: "Dois serralheiros montando um portão metálico na oficina",
    shape: "medium",
  },
  {
    slug: "solda",
    tag: "Na oficina",
    title: "Solda e acabamento",
    caption: "Solda reforçada e acabamento antes da pintura.",
    photo: "/fotos/oficina-soldador.webp",
    alt: "Soldador com máscara de proteção soldando uma peça de metal na oficina",
    shape: "medium",
  },
  {
    slug: "corte-esmerilhamento",
    tag: "Na oficina",
    title: "Corte e esmerilhamento",
    caption: "Cortes precisos para que tudo encaixe no dia da instalação.",
    photo: "/fotos/oficina-faiscas-corte.webp",
    alt: "Serralheiro esmerilhando uma peça de aço, com faíscas",
    shape: "medium",
  },
];

export const processSteps = [
  {
    number: "01",
    title: "Peça seu orçamento",
    description: "Conte o que precisa pelo WhatsApp e, se puder, mande uma foto do local.",
  },
  {
    number: "02",
    title: "Medimos no local",
    description: "Vamos até você tirar as medidas e combinar modelo, material e acabamento.",
  },
  {
    number: "03",
    title: "Fabricamos sob medida",
    description: "A peça é feita na oficina, com o prazo combinado antes de começar.",
  },
  {
    number: "04",
    title: "Instalamos e entregamos",
    description: "Instalação cuidadosa e conferência final para você receber tudo pronto.",
  },
] as const;

export const differentiators = [
  {
    title: "Tudo sob medida",
    description:
      "Nada de peça pronta forçada no vão: medimos o seu local e fabricamos para encaixar certinho.",
  },
  {
    title: "Orçamento sem enrolação",
    description:
      "A conversa pelo WhatsApp começa pelo essencial: o que você precisa e onde fica, para agendar a medição.",
  },
  {
    title: "Solda e estrutura reforçadas",
    description:
      "Segurança vem da estrutura. Cada peça é soldada e conferida antes de sair da oficina.",
  },
  {
    title: "Acabamento que dura",
    description:
      "Preparação do metal e pintura própria para o tempo, o sol e a chuva do Planalto Central.",
  },
  {
    title: "Instalação limpa",
    description:
      "Instalamos com cuidado, protegemos o ambiente e deixamos o local limpo ao final do serviço.",
  },
] as const;

/** Regiões atendidas, na ordem em que aparecem no site. */
export const areas = [
  "Sobradinho",
  "Planaltina",
  "Paranoá",
  "Itapuã",
  "São Sebastião",
  "Lago Sul",
  "Lago Norte",
  "Cruzeiro",
] as const;

export const faq = [
  {
    question: "Como funciona o orçamento?",
    answer:
      "Você chama no WhatsApp e conta o que precisa, de preferência com uma foto do local. Para fechar o valor com precisão, vamos até lá tirar as medidas, sem compromisso.",
  },
  {
    question: "Vocês atendem qual região?",
    answer:
      "Sobradinho, Planaltina, Paranoá, Itapuã, São Sebastião, Lago Sul, Lago Norte e Cruzeiro, no Distrito Federal. Se a sua região não estiver na lista, consulte pelo WhatsApp.",
  },
  {
    question: "Os serviços são feitos sob medida?",
    answer:
      "Sim. Portões, grades, escadas e coberturas são fabricados de acordo com as medidas e o estilo do seu espaço.",
  },
  {
    question: "Vocês fazem a instalação?",
    answer:
      "Sim. O serviço inclui fabricação e instalação, e você acompanha as etapas e o prazo combinados desde o início.",
  },
  {
    question: "Dá para automatizar o portão?",
    answer:
      "Dá, sim. Consulte pelo WhatsApp para combinar o tipo de motor e a instalação junto com o portão.",
  },
] as const;

export const seo = {
  title: "Serralheria em Brasília e região | Serralheria Joseph",
  description:
    "Portões, grades, escadas, corrimãos e coberturas metálicas sob medida em Sobradinho, Planaltina, Lago Sul, Lago Norte e região. Peça seu orçamento no WhatsApp.",
  ogTitle: "Serralheria Joseph | Serralheria sob medida no DF",
  ogDescription:
    "Portões, grades, escadas e coberturas metálicas sob medida. Orçamento rápido pelo WhatsApp.",
} as const;
