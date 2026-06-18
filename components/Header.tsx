"use client";

import Image from "next/image";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { navItems } from "@/lib/content";
import { trackEvent } from "@/lib/tracking";

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`site-header ${scrolled || open ? "site-header--solid" : ""}`}>
      <div className="header-center">
        <a
          href="#inicio"
          className="brand-mark"
          aria-label="Ir para o início"
          onClick={() => trackEvent("navigation_click", { menu_item: "Início" })}
        >
          <Image
            src="/logos/Logo-Venno-transp.png"
            alt="Vénno Mobiliário"
            width={569}
            height={562}
            priority
          />
        </a>

        <nav className="desktop-nav" aria-label="Menu principal">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => trackEvent("navigation_click", { menu_item: item.label })}
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>

      <a
        className="header-cta"
        href="#contato"
        onClick={() =>
          trackEvent("schedule_visit_click", {
            location: "header",
            button_text: "Agendar visita",
          })
        }
      >
        Agendar visita
      </a>

      <button className="menu-toggle" onClick={() => setOpen((value) => !value)}>
        {open ? <X size={18} strokeWidth={1.75} /> : <Menu size={18} strokeWidth={1.75} />}
        <span>{open ? "Fechar menu" : "Abrir menu"}</span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            className="mobile-menu"
            initial={{ opacity: 0, y: -10, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.98 }}
            transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
          >
            {navItems.map((item, index) => (
              <motion.a
                key={item.href}
                href={item.href}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1], delay: index * 0.04 }}
                onClick={() => {
                  setOpen(false);
                  trackEvent("navigation_click", { menu_item: item.label });
                }}
              >
                {item.label}
              </motion.a>
            ))}
            <motion.a
              href="#contato"
              className="mobile-menu__cta"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.22, delay: navItems.length * 0.04 }}
              onClick={() => setOpen(false)}
            >
              Agendar atendimento
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
