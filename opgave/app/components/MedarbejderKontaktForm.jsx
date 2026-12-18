"use client";

import { useState } from "react";
import { ApiError, api } from "@/lib/api";

export default function MedarbejderKontaktForm({ agentName }) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [feedback, setFeedback] = useState(null);

  async function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    const subject = String(formData.get("subject") ?? "").trim();

    setIsSubmitting(true);
    setFeedback(null);

    try {
      await api.messages.create({
        name: String(formData.get("name") ?? "").trim(),
        email: String(formData.get("email") ?? "").trim(),
        subject: `Henvendelse til ${agentName}: ${subject}`,
        message: String(formData.get("message") ?? "").trim(),
      });
      form.reset();
      setFeedback({
        type: "success",
        message: `Tak for din besked. ${agentName} vender tilbage hurtigst muligt.`,
      });
    } catch (error) {
      setFeedback({
        type: "error",
        message:
          error instanceof ApiError
            ? error.message
            : error instanceof Error
              ? error.message
              : "Beskeden kunne ikke sendes. Prøv igen senere.",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form className="agent-contact-form" onSubmit={handleSubmit}>
      <h3>Kontakt {agentName}</h3>
      <div className="agent-contact-form__fields">
        <label>
          Navn
          <input
            name="name"
            type="text"
            autoComplete="name"
            placeholder="Indtast navn"
            required
            disabled={isSubmitting}
          />
        </label>
        <label>
          Email
          <input
            name="email"
            type="email"
            autoComplete="email"
            placeholder="Indtast email"
            required
            disabled={isSubmitting}
          />
        </label>
      </div>
      <label>
        Emne
        <input
          name="subject"
          type="text"
          placeholder="Hvad drejer din henvendelse sig om?"
          required
          disabled={isSubmitting}
        />
      </label>
      <label>
        Besked
        <textarea
          name="message"
          rows="5"
          placeholder="Skriv din besked her..."
          required
          disabled={isSubmitting}
        />
      </label>
      <button type="submit" disabled={isSubmitting}>
        {isSubmitting ? "Sender besked..." : "Send besked"}
      </button>
      {feedback && (
        <p
          className={`agent-contact-form__feedback agent-contact-form__feedback--${feedback.type}`}
          role={feedback.type === "error" ? "alert" : "status"}
        >
          {feedback.message}
        </p>
      )}
    </form>
  );
}
