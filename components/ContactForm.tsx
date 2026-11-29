"use client";

import { useState } from "react";
import { WhatsAppIcon } from "@/components/ui/icons";
import { whatsappUrl } from "@/lib/whatsapp";

/** There is no email backend: the form composes a WhatsApp message and opens it for the visitor to send. */
export default function ContactForm() {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState(false);

  return (
    <form
      style={{ display: "grid", gap: 18 }}
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        if (!message.trim()) {
          setError(true);
          return;
        }
        const text = `Hello SARAYA,${name.trim() ? ` this is ${name.trim()}.` : ""}\n\n${message.trim()}`;
        window.open(whatsappUrl(text), "_blank", "noopener");
      }}
    >
      <div className="field">
        <label htmlFor="c-name">Your name</label>
        <input id="c-name" className="input" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} />
      </div>
      <div className="field">
        <label htmlFor="c-message">Message</label>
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
          <p id="c-message-error" role="alert" style={{ fontSize: "0.875rem", color: "#8a2f1f" }}>
            Write a message before sending.
          </p>
        )}
      </div>
      <button type="submit" className="btn btn-block">
        <WhatsAppIcon /> Continue in WhatsApp
      </button>
    </form>
  );
}
