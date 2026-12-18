import { areas, site } from "@/lib/site";

/**
 * Bloco de contexto local. Existe para dar ao Google e ao visitante a
 * relacao explicita entre servicos e regioes, sem repeticao artificial de
 * palavra-chave. Cada link ja aponta para as rotas locais planejadas em
 * docs/03_SEO/SEO-LOCAL.md — habilitar quando as paginas existirem.
 */
export function LocalSeo() {
  return (
    <section className="section section--tight local-seo" aria-labelledby="seo-local">
      <div className="shell">
        <h2 id="seo-local">
          Serralheria em {site.city} e região
        </h2>
        <p>
          A {site.name} faz serralheria residencial e comercial no Distrito
          Federal: portões de correr e basculantes, grades de janela e de
          proteção, guarda-corpos, escadas e corrimãos metálicos, coberturas de
          garagem e pergolados. Tudo é medido no local, fabricado sob medida
          e instalado com acabamento cuidadoso.
        </p>
        <p>
          Regiões atendidas: {areas.join(", ")}.
        </p>
      </div>
    </section>
  );
}
