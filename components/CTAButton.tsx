"use client";

import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";
import { trackEvent } from "@/lib/tracking";

type CTAButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "dark";
  eventName?: string;
  location?: string;
};

export function CTAButton({
  href,
  children,
  variant = "primary",
  eventName = "schedule_visit_click",
  location = "site",
}: CTAButtonProps) {
  return (
    <a
      href={href}
      className={`cta-button cta-button--${variant}`}
      onClick={() =>
        trackEvent(eventName, {
          location,
          button_text: typeof children === "string" ? children : "cta",
        })
      }
    >
      <span>{children}</span>
      <ArrowUpRight size={18} strokeWidth={1.7} />
    </a>
  );
}
