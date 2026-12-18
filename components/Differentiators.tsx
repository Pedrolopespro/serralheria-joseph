import { differentiators } from "@/lib/site";
import { CheckIcon } from "./Icons";

export function Differentiators() {
  return (
    <section className="section" id="diferenciais">
      <div className="shell diffs">
        <div className="diffs__media">
          <div className="diffs__video">
            <video
              controls
              playsInline
              preload="none"
              poster="/videos/joseph-obra-capa.webp"
              aria-label="Vídeo da Serralheria Joseph: serviço em obra"
            >
              <source src="/videos/joseph-obra.mp4" type="video/mp4" />
              Seu navegador não reproduz este vídeo.
            </video>
          </div>
        </div>

        <div>
          <div className="section-head">
            <span className="tag">Diferenciais</span>
            <h2>Do corte à instalação, tudo bem feito</h2>
          </div>

          <ul className="diff-list" style={{ marginTop: "2.5rem" }}>
            {differentiators.map((item) => (
              <li className="diff" key={item.title}>
                <span className="diff__icon" aria-hidden>
                  <CheckIcon />
                </span>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
