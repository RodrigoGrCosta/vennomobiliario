"use client";

import { MessageCircle } from "lucide-react";
import { brand } from "@/lib/content";
import { trackEvent } from "@/lib/tracking";

export function WhatsAppButton() {
  const disabled = !brand.whatsappNumber;
  const href = disabled
    ? "#contato"
    : `https://wa.me/${brand.whatsappNumber}?text=${encodeURIComponent(
        brand.whatsappMessage,
      )}`;

  return (
    <a
      href={href}
      className={`whatsapp-float ${disabled ? "whatsapp-float--pending" : ""}`}
      aria-label="Falar com a Vénno"
      onClick={() =>
        trackEvent("click_whatsapp", {
          location: "floating_button",
          button_text: "WhatsApp",
        })
      }
    >
      <MessageCircle size={22} />
      <span>{disabled ? "Contato" : "WhatsApp"}</span>
    </a>
  );
}
