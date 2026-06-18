"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export function MaterialsPan() {
  const ref = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  // Imagem tem 160% da largura do container.
  // Translada -37.5% da própria largura = desloca 60% do container → vai da borda esq à dir.
  const x = useTransform(scrollYProgress, [0, 0.95], ["0%", "-37.5%"]);

  return (
    <div ref={ref} className="materials__pan-track">
      <motion.div className="materials__pan-inner" style={{ x }}>
        <Image
          src="/images/desktop/materiais-desktop.webp"
          alt="Moodboard de madeira, pedra, couro, linho e fibras naturais"
          fill
          className="materials__pan-image"
        />
      </motion.div>
    </div>
  );
}
