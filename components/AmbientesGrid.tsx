"use client";

import { AnimatePresence } from "framer-motion";
import { useState } from "react";
import { environments } from "@/lib/content";
import { MotionBlock } from "@/components/Motion";
import { PictureImage } from "@/components/PictureImage";
import { Lightbox } from "@/components/Lightbox";

const fromDirs = [
  { x: -56, y: 0 },
  { x: 56, y: 0 },
  { x: -40, y: 24 },
  { x: 40, y: 24 },
  { x: -32, y: 48 },
  { x: 32, y: 48 },
];

export function AmbientesGrid() {
  const [active, setActive] = useState<null | { name: string; alt: string; title: string }>(null);

  return (
    <>
      <div className="ambientes-grid">
        {environments.map((item, index) => (
          <MotionBlock
            key={item.title}
            delay={index * 0.07}
            from={fromDirs[index]}
            className={`ambiente-card ambiente-card--${index + 1}`}
            mobileStatic
          >
            <button
              className="ambiente-card__trigger"
              onClick={() => setActive({ name: item.image, alt: `Ambiente Vénno - ${item.title}`, title: item.title })}
              aria-label={`Ver imagem de ${item.title}`}
            >
              <PictureImage
                name={item.image}
                alt={`Ambiente Vénno - ${item.title}`}
                className="ambiente-card__image"
              />
            </button>
            <div className="ambiente-card__body">
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </div>
          </MotionBlock>
        ))}
      </div>

      <AnimatePresence>
        {active && (
          <Lightbox
            name={active.name}
            alt={active.alt}
            title={active.title}
            onClose={() => setActive(null)}
          />
        )}
      </AnimatePresence>
    </>
  );
}
