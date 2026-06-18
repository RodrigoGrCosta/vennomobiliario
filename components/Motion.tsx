"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { useEffect, useState } from "react";

type MotionBlockProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  from?: { x?: number; y?: number; scale?: number };
  mobileStatic?: boolean;
};

export function MotionBlock({ children, className, delay = 0, from, mobileStatic }: MotionBlockProps) {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    setIsMobile(window.matchMedia("(max-width: 767px)").matches);
  }, []);

  if (mobileStatic && isMobile) {
    return <div className={className}>{children}</div>;
  }

  const initial = { opacity: 0, x: 0, y: 24, scale: 1, ...from };
  return (
    <motion.div
      className={className}
      initial={initial}
      whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1], delay }}
    >
      {children}
    </motion.div>
  );
}
