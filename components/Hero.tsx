"use client";

import { useEffect, useRef } from "react";
import { PictureImage } from "@/components/PictureImage";

export function Hero() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    let frame = 0;

    function update() {
      if (!element) return;
      const rect = element.getBoundingClientRect();
      const distance = Math.max(1, element.offsetHeight - window.innerHeight);
      const progress = Math.min(1, Math.max(0, -rect.top / distance));

      element.style.setProperty("--hero-copy-y", `${-18 * Math.min(progress / 0.42, 1)}%`);
      element.style.setProperty(
        "--hero-copy-opacity",
        String(Math.max(0, 1 - Math.max(0, progress - 0.22) / 0.34)),
      );
    }

    function requestUpdate() {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    }

    update();
    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", requestUpdate);
      window.removeEventListener("resize", requestUpdate);
    };
  }, []);

  return (
    <section ref={ref} className="hero hero-scroll section-dark">
      <div className="hero__sticky">
        <div className="hero__image-motion">
          <PictureImage
            name="cta-final"
            alt="Ambiente Vénno com madeira, pedra e iluminação quente"
            className="hero__image"
            loading="eager"
          />
        </div>
        <div className="hero__shade" />
        <div className="hero__content">
          <div className="hero__copy">
            <p className="eyebrow">Vénno Mobiliário</p>
            <h1>
              Entre o contemporâneo<br />e o natural, nasce uma nova forma de planejar o seu ambiente.
            </h1>
            <ul className="hero__differentials">
              <li>Projeto personalizado para o seu espaço</li>
              <li>Materiais nobres e acabamentos exclusivos</li>
              <li>Showroom no Shooping Lar Center</li>
            </ul>
            <div className="hero__actions">
              <a href="#contato" className="hero__cta">Agendar atendimento</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
