import { differentiators } from "@/lib/site";
import { CheckIcon } from "./Icons";
import Image from "next/image";

export function Differentiators() {
  return (
    <section className="section" id="diferenciais">
      <div className="shell diffs">
        <div className="diffs__media">
          <div className="diffs__photo">
            <Image
              src="/fotos/oficina-grade.webp"
              alt="Serralheiro moldando uma peça de metal em brasa sobre a bigorna, na oficina"
              width={1100}
              height={734}
              sizes="(max-width: 979px) 360px, 380px"
              loading="lazy"
            />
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
