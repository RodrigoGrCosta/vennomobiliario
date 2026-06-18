import Image from "next/image";
import {
  detailCards,
  differentials,
  experienceSteps,
  showroomHighlights,
  brand,
} from "@/lib/content";
import { ContactForm } from "@/components/ContactForm";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { MotionBlock } from "@/components/Motion";
import { PictureImage } from "@/components/PictureImage";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { CTAButton } from "@/components/CTAButton";
import { MaterialsPan } from "@/components/MaterialsPan";
import { ParallaxImage } from "@/components/ParallaxImage";
import { AmbientesGrid } from "@/components/AmbientesGrid";

export default function Home() {
  const technicalBrands = [
    { slug: "blum", name: "Blum" },
    { slug: "hafele", name: "Häfele" },
    { slug: "hettich", name: "Hettich" },
    { slug: "grass", name: "GRASS" },
    { slug: "salice", name: "Salice" },
    { slug: "sugatsune", name: "Sugatsune" },
    { slug: "cinetto", name: "Cinetto" },
    { slug: "rometal", name: "Rometal" },
    { slug: "cinex", name: "Cinex" },
    { slug: "cebrace", name: "Cebrace" },
  ];

  return (
    <>
      <Header />
      <main id="inicio">

        {/* ── 1. Hero ── */}
        <Hero />

        {/* ── 2. Materials ── */}
        <section className="materials section-pad">
          <div className="container materials__grid">
            <MotionBlock className="materials__image-wrap">
              <MaterialsPan />
            </MotionBlock>
            <MotionBlock className="materials__heading">
              <h2>O luxo está na matéria,<br />no toque e no detalhe.</h2>
            </MotionBlock>
            <MotionBlock delay={0.05} className="materials__intro">
              <p className="eyebrow">Materiais e acabamentos</p>
            </MotionBlock>
            <MotionBlock delay={0.1} className="materials__body">
              <p>
                A Vénno valoriza materiais que carregam textura, profundidade e
                presença. Acabamentos naturais, tons quentes, superfícies marcantes e
                composições equilibradas ajudam a criar ambientes sofisticados sem perder
                o conforto visual.
              </p>
              <ul className="material-list">
                {[
                  "Madeiras naturais e amadeirados nobres",
                  "Pedras e superfícies de alto impacto",
                  "Vidros fumê e reflecta",
                  "Metais grafite e preto fosco",
                  "Fibras naturais, linho e couro",
                  "Iluminação integrada",
                  "Soluções de marcenaria sob medida",
                ].map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <p className="statement">Quando os materiais conversam, o ambiente ganha alma.</p>
            </MotionBlock>
          </div>
        </section>

        {/* ── 3. Conceito ── */}
        <section id="conceito" className="conceito section-pad">
          <div className="container conceito__inner">
            <MotionBlock className="conceito__manifesto">
              <p className="eyebrow">Conceito central</p>
              <h2>
                A Vénno nasce para quem procura mais do que marcenaria sob medida.
              </h2>
              <div className="conceito__manifesto-side">
                <p>
                  Procuramos desenhar ambientes com alma: contemporâneos nas linhas,
                  naturais nos materiais e quentes na experiência.
                </p>
                <p className="statement">
                  O resultado são espaços sofisticados sem frieza, elegantes sem excesso e
                  funcionais sem perder emoção.
                </p>
              </div>
            </MotionBlock>
            <div className="conceito__details">
              {[
                [
                  "Matéria",
                  "Madeira, pedra, vidro, fibras e luz entram como linguagem, não apenas acabamento.",
                ],
                [
                  "Presença",
                  "Cada ambiente precisa ter atmosfera: acolher, impressionar e permanecer vivo no uso real.",
                ],
                [
                  "Medida",
                  "O sob medida aparece na proporção, no encaixe, na função e nos detalhes silenciosos.",
                ],
              ].map(([title, text], index) => (
                <MotionBlock key={title} delay={index * 0.06} className="conceito__detail">
                  <span>0{index + 1}</span>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </MotionBlock>
              ))}
            </div>
          </div>
        </section>

        {/* ── 4. Manifesto ── */}
        <section className="manifesto section-pad">
          <ParallaxImage
            name="dormitorio-presenca"
            alt="Dormitório Vénno com madeira, pedra e iluminação acolhedora"
            className="manifesto__image"
            strength={12}
          />
          <div className="manifesto__shade" />
          <MotionBlock className="manifesto__inner">
            <p className="eyebrow">Arquitetura em cada detalhe</p>
            <blockquote>
              Mais do que preencher espaços, criamos ambientes com presença.
            </blockquote>
            <div className="manifesto__text">
              <p>
                A Vénno Mobiliário nasce para transformar ambientes em experiências.
                Cada projeto é pensado com atenção aos materiais, à rotina e
                à sensação que uma ambiente deve provocar.
              </p>
              <p>
                Inspirada pelo Contemporâneo Quente, a marca combina a precisão dos
                móveis planejados com a beleza das texturas naturais, da madeira, da
                pedra e da iluminação acolhedora.
              </p>
            </div>
          </MotionBlock>
        </section>

        {/* ── 5. Ambientes ── */}
        <section id="ambientes" className="ambientes section-pad">
          <div className="container">
            <MotionBlock className="section-heading section-heading--centered">
              <h2>Cada ambiente revela uma forma de viver.</h2>
              <p>
                Da cozinha ao closet, do living ao office, cada projeto Vénno é
                desenvolvido para unir estética, funcionalidade e identidade.
              </p>
            </MotionBlock>
            <AmbientesGrid />
          </div>
        </section>

        {/* ── 6. Showroom ── */}
        <section id="showroom" className="showroom section-pad section-dark">
          <div className="container showroom__grid">
            <MotionBlock>
              <p className="eyebrow">Showroom Larcenter</p>
              <h2>Uma experiência criada para inspirar seu projeto.</h2>
              <p>
                No Larcenter, a Vénno apresenta um showroom pensado como uma jornada.
                Cada ambiente foi criado para mostrar possibilidades reais de composição,
                acabamento, iluminação e uso dos materiais.
              </p>
              <p>
                Mais do que ver móveis, o visitante vivencia atmosferas: cozinha
                vitrine, closet, gourmet, living, offices e espaços de atendimento
                projetados para uma experiência consultiva e acolhedora.
              </p>
              <CTAButton href="#contato" variant="dark" location="showroom">
                Agendar visita ao showroom
              </CTAButton>
            </MotionBlock>
            <MotionBlock className="showroom__media" delay={0.1}>
              <PictureImage
                name="showroom"
                alt="Showroom premium com materiais naturais e atmosfera acolhedora"
                className="showroom__image"
              />
              <div className="showroom__highlights">
                {showroomHighlights.map((item) => {
                  const Icon = item.icon;
                  return (
                    <span key={item.label}>
                      <Icon size={17} />
                      <span className="showroom__highlight-text">
                        {item.label}
                        {"sublabel" in item && item.sublabel && (
                          <small className="showroom__highlight-sub">{item.sublabel}</small>
                        )}
                      </span>
                    </span>
                  );
                })}
              </div>
            </MotionBlock>
          </div>
        </section>

        {/* ── 7. Experiência ── */}
        <section id="experiencia" className="experiencia section-pad">
          <div className="container">
            <MotionBlock className="section-heading section-heading--narrow">
              <p className="eyebrow">Experiência Vénno</p>
              <h2>Do primeiro atendimento ao ambiente pronto, cada etapa importa.</h2>
            </MotionBlock>
            <div className="timeline">
              {experienceSteps.map((step, index) => {
                const Icon = step.icon;
                return (
                  <MotionBlock
                    className="timeline__item"
                    key={step.title}
                    delay={index * 0.1}
                    from={{ y: 32 }}
                  >
                    <div className="timeline__dot" />
                    <Icon size={22} className="timeline__icon" />
                    <span className="timeline__num">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <h3>{step.title}</h3>
                    <p>{step.text}</p>
                  </MotionBlock>
                );
              })}
            </div>
          </div>
        </section>

        {/* ── 8. Detalhes ── */}
        <section id="detalhes" className="detalhes section-pad">
          <div className="container">
            <MotionBlock className="section-heading section-heading--centered">
              <p className="eyebrow">Detalhes do alto padrão</p>
              <h2>A beleza aparece.<br />A precisão se sente.</h2>
              <p>
                Em um projeto de mobiliário premium, o que não aparece à primeira vista
                faz toda a diferença no uso diário. Ferragens, corrediças, sistemas de
                abertura, iluminação integrada e organização interna determinam a
                experiência real de viver o ambiente.
              </p>
            </MotionBlock>
            <div className="detail-grid">
              {detailCards.map((card, index) => {
                const Icon = card.icon;
                return (
                  <MotionBlock key={card.title} delay={index * 0.1}>
                    <div className="detail-card">
                      <PictureImage
                        name={card.image}
                        alt={`Detalhe técnico Vénno - ${card.title}`}
                        className="detail-card__image"
                      />
                      <div className="detail-card__body">
                        <Icon size={21} />
                        <h3>{card.title}</h3>
                        <p>{card.text}</p>
                      </div>
                    </div>
                  </MotionBlock>
                );
              })}
            </div>
          </div>

          {/* Carrossel de marcas — full width, fora do container */}
          <div className="brands-carousel">
            <p className="brands-carousel__label eyebrow">Referências técnicas</p>
            <div className="brands-marquee">
              <div className="brands-track" aria-hidden="true">
                {technicalBrands.map((brand) => (
                  <div key={brand.slug} className="brand-logo">
                    <Image
                      src={`/images/brands/${brand.slug}.svg`}
                      alt={brand.name}
                      width={190}
                      height={76}
                      style={{ objectFit: "contain" }}
                    />
                  </div>
                ))}
                {/* Duplicados para loop contínuo sem salto */}
                {technicalBrands.map((brand) => (
                  <div key={`${brand.slug}-b`} className="brand-logo" aria-hidden="true">
                    <Image
                      src={`/images/brands/${brand.slug}.svg`}
                      alt=""
                      width={190}
                      height={76}
                      style={{ objectFit: "contain" }}
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── 9. Arquitetos ── */}
        <section id="arquitetos" className="arquitetos section-pad section-dark">
          <div className="container arquitetos__grid">
            <MotionBlock>
              <p className="eyebrow">
                <img src="/icons/parceria-arquitetos.png" alt="" aria-hidden="true" />
                Arquitetos e parceiros
              </p>
              <h2>Uma marca preparada para construir junto.</h2>
              <p>
                A Vénno Mobiliário também nasce para caminhar ao lado de arquitetos e
                designers de interiores. Nosso atendimento, showroom e processo de
                desenvolvimento foram pensados para apoiar projetos autorais, respeitando
                a visão de cada profissional e elevando a experiência do cliente final.
              </p>
              <CTAButton href="#contato" variant="dark" location="arquitetos">
                Falar sobre parceria
              </CTAButton>
            </MotionBlock>
            <MotionBlock delay={0.1} className="arquitetos__frame">
              <PictureImage
                name="arquitetos"
                alt="Mesa de atendimento com amostras de materiais e planos de arquitetura"
                className="arquitetos__imagem"
              />
            </MotionBlock>
          </div>
        </section>

        {/* ── 10. Diferenciais ── */}
        <section id="diferenciais" className="diferenciais section-pad">
          <div className="container">
            <MotionBlock className="section-heading section-heading--centered">
              <p className="eyebrow">Diferenciais</p>
              <h2>Alto padrão é feito de escolhas precisas.</h2>
            </MotionBlock>
            <div className="diferenciais-grid">
              {differentials.map(([title, text], index) => (
                <MotionBlock className="diferencial-card" key={title} delay={index * 0.04}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </MotionBlock>
              ))}
            </div>
          </div>
        </section>

        {/* ── 11. Formulário ── */}
        <section id="contato" className="formulario section-pad">
          <PictureImage
            name="cta-final"
            alt="Ambiente Vénno com madeira, pedra e iluminação acolhedora"
            className="formulario__imagem"
          />
          <div className="formulario__shade" />
          <div className="container formulario__grid">
            <MotionBlock>
              <p className="eyebrow">Iniciar projeto</p>
              <h2>Seu próximo ambiente pode começar por uma conversa.</h2>
              <p>
                Agende um atendimento com a Vénno Mobiliário e conheça uma nova forma de
                planejar ambientes de alto padrão: mais sensorial, mais acolhedora e mais
                conectada ao seu estilo de vida.
              </p>
              <div className="contact-meta">
                <a href={`mailto:${brand.email}`}>{brand.email}</a>
                <a
                  href="https://www.instagram.com/venno.mobiliario"
                  target="_blank"
                  rel="noreferrer"
                >
                  {brand.instagram}
                </a>
                <span>{brand.address}</span>
              </div>
            </MotionBlock>
            <MotionBlock delay={0.1}>
              <ContactForm />
            </MotionBlock>
          </div>
        </section>

      </main>

      <footer className="site-footer">
        <div className="container footer__grid">
          <div>
            <Image
              src="/logos/Logo-Venno-transp.png"
              alt="Vénno Mobiliário sob medida"
              width={569}
              height={562}
              className="footer__logo"
            />
            <p>Mobiliário sob medida para casas com alma, presença e sofisticação.</p>
          </div>
          <nav aria-label="Rodapé">
            <a href="#conceito">Conceito</a>
            <a href="#ambientes">Ambientes</a>
            <a href="#showroom">Showroom</a>
            <a href="#experiencia">Experiência</a>
            <a href="#detalhes">Detalhes</a>
            <a href="#contato">Contato</a>
          </nav>
          <address>
            <strong>Showroom Larcenter</strong>
            <span>{brand.address}</span>
            <a href={`mailto:${brand.email}`}>{brand.email}</a>
            <a
              href="https://www.instagram.com/venno.mobiliario"
              target="_blank"
              rel="noreferrer"
            >
              {brand.instagram}
            </a>
          </address>
        </div>
        <div className="footer__bottom">
          <span>© Vénno Mobiliário. Todos os direitos reservados.</span>
          <span>{brand.domain}</span>
        </div>
      </footer>
      <WhatsAppButton />
    </>
  );
}
