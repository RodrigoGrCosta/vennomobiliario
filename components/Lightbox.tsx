"use client";

import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { useEffect } from "react";
import { PictureImage } from "@/components/PictureImage";

type Props = {
  name: string;
  alt: string;
  title: string;
  onClose: () => void;
};

export function Lightbox({ name, alt, title, onClose }: Props) {
  useEffect(() => {
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  return (
    <motion.div
      className="lightbox"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.28, ease: "easeOut" }}
      onClick={onClose}
    >
      <motion.div
        className="lightbox__frame"
        initial={{ scale: 0.92, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.94, opacity: 0 }}
        transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
        onClick={(e) => e.stopPropagation()}
      >
        <PictureImage name={name} alt={alt} className="lightbox__image" />
        <div className="lightbox__caption">{title}</div>
      </motion.div>
      <button className="lightbox__close" onClick={onClose} aria-label="Fechar">
        <X size={20} strokeWidth={1.75} />
      </button>
    </motion.div>
  );
}
