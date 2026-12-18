import { Figure } from "./Figure";
import { ArrowUpRight } from "./Icons";

type Card = {
  tag: string;
  title: string;
  href: string;
  alt: string;
  accent?: boolean;
  /** Foto real; sem ela o Figure desenha o espaço reservado da marca. */
  photo?: string;
  /** Enquadramento da foto, quando o corte centralizado não serve. */
  focus?: string;
  variant?: 0 | 1 | 2 | 3 | 4;
  tone?: "dark" | "light";
  note?: string;
};

const cards: Card[] = [
  {
    tag: "Quem somos",
    title: "Serralheria sob medida, da oficina à instalação",
    href: "#diferenciais",
    photo: "/fotos/oficina-soldador.webp",
    focus: "50% 35%",
    alt: "Soldador com máscara de proteção trabalhando uma peça de metal na oficina",
  },
  {
    tag: "Trabalhos",
    title: "Veja portões, grades e escadas",
    href: "#trabalhos",
    photo: "/fotos/portao.webp",
    alt: "Portão de correr em aço preto com lâminas horizontais na entrada de uma casa",
    accent: true,
  },
  {
    tag: "Onde atendemos",
    title: "Atendimento no DF: Sobradinho, Planaltina, Lago Sul e mais",
    href: "#areas",
    photo: "/fotos/oficina-portoes.webp",
    focus: "50% 40%",
    alt: "Dois serralheiros montando um portão metálico na oficina",
  },
];

export function Highlights() {
  return (
    <section className="section section--tight">
      <div className="shell">
        <ul className="highlights">
          {cards.map((card) => (
            <li key={card.tag}>
              <article className={`hcard${card.accent ? " hcard--accent" : ""}`}>
                <div className="hcard__top">
                  <div>
                    <span className="tag">{card.tag}</span>
                    <h3>{card.title}</h3>
                  </div>
                  <a
                    className="btn-arrow btn-arrow--light"
                    href={card.href}
                    aria-label={`Ver ${card.tag.toLowerCase()}`}
                  >
                    <ArrowUpRight />
                  </a>
                </div>

                <div className="hcard__media">
                  <Figure
                    src={card.photo}
                    alt={card.alt}
                    focus={card.focus}
                    variant={card.variant}
                    tone={card.tone}
                    note={card.note}
                    width={800}
                    height={600}
                  />
                </div>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
