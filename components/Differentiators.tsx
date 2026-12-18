import { differentiators } from "@/lib/site";
import { CheckIcon } from "./Icons";

const INSTAGRAM_POST = "https://www.instagram.com/p/DM813GgSaIb/";

export function Differentiators() {
  return (
    <section className="section" id="diferenciais">
      <div className="shell diffs">
        <div className="diffs__media">
          <div className="diffs__video">
            <iframe
              src={`${INSTAGRAM_POST}embed/`}
              title="Vídeo da Serralheria Joseph no Instagram"
              loading="lazy"
              allow="encrypted-media; fullscreen; picture-in-picture"
              allowFullScreen
              referrerPolicy="strict-origin-when-cross-origin"
            />
            <a
              className="diffs__video-link"
              href={INSTAGRAM_POST}
              target="_blank"
              rel="noopener noreferrer"
            >
              Ver no Instagram
            </a>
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
