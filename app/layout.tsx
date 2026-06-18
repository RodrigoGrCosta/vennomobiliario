import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.vennomobiliario.com.br"),
  title: "Vénno Mobiliário | Móveis Planejados de Alto Padrão no Larcenter",
  description:
    "Conheça a Vénno Mobiliário, marca de móveis planejados de alto padrão no Larcenter. Projetos sob medida com conceito contemporâneo quente e atendimento consultivo.",
  keywords: [
    "móveis planejados alto padrão",
    "móveis planejados Larcenter",
    "Vénno Mobiliário",
    "móveis sob medida",
    "showroom móveis planejados",
    "cozinha planejada alto padrão",
    "closet planejado alto padrão",
    "móveis planejados São Paulo",
    "projetos planejados premium",
    "marcenaria alto padrão",
    "mobiliário sob medida",
  ],
  openGraph: {
    title: "Vénno Mobiliário | Mobiliário sob medida para casas com alma",
    description:
      "Projetos planejados de alto padrão com arquitetura, matéria-prima e acolhimento.",
    url: "https://www.vennomobiliario.com.br",
    siteName: "Vénno Mobiliário",
    locale: "pt_BR",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
