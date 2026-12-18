import { cta, site } from "@/lib/site";
import { ArrowUpRight, WhatsAppIcon } from "./Icons";
import { WhatsAppLink } from "./WhatsAppLink";

const chips = [
  { label: "Portões", index: "01" },
  { label: "Grades", index: "02" },
  { label: "Escadas", index: "03" },
  { label: "Coberturas", index: "04" },
];

export function Hero() {
  return (
    <section className="hero" id="topo">
      <div className="hero__media">
        {/*
          Imagem de destaque, e candidata a LCP: fetchpriority alto, sem lazy.
          O celular recebe um recorte vertical próprio (menos bytes e o
          enquadramento certo); width/height reservam o espaço e evitam CLS.
        */}
        <picture>
          <source media="(min-width: 768px)" srcSet="/fotos/hero.webp" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className="hero__img"
            src="/fotos/hero-mobile.webp"
            alt=""
            width={900}
            height={1203}
            fetchPriority="high"
            decoding="async"
          />
        </picture>
      </div>
      <div className="hero__overlay" aria-hidden />

      <div className="shell hero__inner">
        <div className="hero__body">
          <p className="hero__eyebrow">{site.name}</p>

          <h1>Serralheria sob medida em Brasília e região</h1>

          <p className="hero__lede">
            Portões, grades, escadas e coberturas feitos na medida do seu
            espaço. Peça seu orçamento rápido pelo WhatsApp.
          </p>

          <div className="cta-pair">
            <WhatsAppLink className="btn btn--primary btn--lg" botao="hero_primary">
              {cta.primary}
            </WhatsAppLink>
            <WhatsAppLink className="btn-arrow" botao="hero_secondary" aria-label="Falar no WhatsApp">
              <ArrowUpRight />
            </WhatsAppLink>
          </div>

          <p className="hero__support">
            <WhatsAppIcon size={16} />
            Atendimento rápido pelo WhatsApp.
          </p>
        </div>

        <ul className="hero__strip">
          {chips.map((chip) => (
            <li key={chip.label}>
              <a className="hero__chip" href="#servicos">
                <span>{chip.label}</span>
                <span aria-hidden>{chip.index}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
