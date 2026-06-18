"use client";

import { Send } from "lucide-react";
import { FormEvent, useState } from "react";
import { trackEvent } from "@/lib/tracking";

const environments = [
  "Cozinha",
  "Closet",
  "Living",
  "Área gourmet",
  "Office",
  "Projeto completo",
  "Outro",
];

export function ContactForm() {
  const [sent, setSent] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSent(true);
    trackEvent("generate_lead", {
      form_name: "contato_venno",
      lead_type: "planejados_alto_padrao",
      environment: "site",
    });
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <div className="form-grid">
        <label>
          Nome
          <input name="name" type="text" placeholder="Seu nome" required />
        </label>
        <label>
          WhatsApp
          <input name="phone" type="tel" placeholder="(00) 00000-0000" required />
        </label>
        <label>
          E-mail
          <input name="email" type="email" placeholder="seu@email.com" />
        </label>
        <label>
          Tipo de ambiente
          <select name="environment" defaultValue="">
            <option value="" disabled>
              Selecione
            </option>
            {environments.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
        </label>
      </div>
      <label>
        Cidade / região
        <input name="city" type="text" placeholder="Onde será o projeto?" />
      </label>
      <label>
        Mensagem
        <textarea
          name="message"
          rows={3}
          placeholder="Conte um pouco sobre o ambiente que deseja planejar."
        />
      </label>
      <button type="submit" className="form-submit">
        <span>Enviar interesse</span>
        <Send size={17} />
      </button>
      {sent && (
        <p className="form-success">
          Recebemos seu contato. Em breve, um consultor Vénno falará com você para
          entender melhor o seu projeto.
        </p>
      )}
    </form>
  );
}
