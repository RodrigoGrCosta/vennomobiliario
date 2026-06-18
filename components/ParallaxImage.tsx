"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { PictureImage } from "@/components/PictureImage";

type Props = {
  name: string;
  alt: string;
  className?: string;
  strength?: number;
};

export function ParallaxImage({ name, alt, className, strength = 80 }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const scale = useTransform(scrollYProgress, [0, 1], [1, 1 + strength / 100]);

  return (
    <div ref={ref} className="parallax-track">
      <motion.div className="parallax-inner" style={{ scale }}>
        <PictureImage name={name} alt={alt} className={className} />
      </motion.div>
    </div>
  );
}
