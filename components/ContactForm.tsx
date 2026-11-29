"use client";

import { useLocale, useTranslations } from "next-intl";
import { useState } from "react";
import { WhatsAppIcon } from "@/components/ui/icons";
import type { Locale } from "@/i18n/routing";
import { contactMessage, whatsappUrl } from "@/lib/whatsapp";

/** There is no email backend: the form composes a WhatsApp message and opens it for the visitor to send. */
export default function ContactForm() {
  const t = useTranslations("contact");
  const locale = useLocale() as Locale;
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState(false);

  return (
    <form
      className="grid gap-[18px]"
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        if (!message.trim()) {
          setError(true);
          return;
        }
        window.open(whatsappUrl(contactMessage(name.trim(), message.trim(), locale)), "_blank", "noopener");
      }}
    >
      <div className="field">
        <label htmlFor="c-name">{t("name")}</label>
        <input id="c-name" className="input" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} />
      </div>
      <div className="field">
        <label htmlFor="c-message">{t("message")}</label>
        <textarea
          id="c-message"
          className="input"
          rows={5}
          aria-invalid={error}
          aria-describedby={error ? "c-message-error" : undefined}
          value={message}
          onChange={(e) => {
            setMessage(e.target.value);
            if (error) setError(false);
          }}
        />
        {error && (
          <p id="c-message-error" role="alert" className="text-sm text-danger">
            {t("messageError")}
          </p>
        )}
      </div>
      <button type="submit" className="btn w-full">
        <WhatsAppIcon /> {t("submit")}
      </button>
    </form>
  );
}
