"use client";

import { useState } from "react";
import { ApiError, api } from "@/lib/api";
import "./Kontakt.css";

export default function Kontakt( {agentName }) {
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
    <main className="kontakt-page">
      <section className="kontakt-page__hero">
        <h1>Kontakt os</h1>
      </section>

      <div className="kontakt-page__content">
        <div className="kontakt-page__columns">
          <div className="kontakt-page__intro">
            <h2>Vi sidder klar til at besvare dine spørgsmål</h2>
            <p>
              Der kan opstå tvivl om mange ting nå man gerne vil, eller er i
              gang med at sælge sin bolig. Vores medarbejdere sider klar alle
              ugens dage til at svare på dine spørgsmål.
            </p>
          </div>

          <form className="agent-contact-form" onSubmit={handleSubmit}>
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

          <section className="contact-details" aria-label="Kontakt os">
            <div className="contact-details__item">
              <div className="contact-details__icon" aria-hidden="true">
                <i className="fa-solid fa-phone" />
              </div>
              <p className="contact-details__label">Ring til os</p>
              <p className="contact-details__value">+45 7070 4000</p>
            </div>

            <div className="contact-details__item">
              <div className="contact-details__icon" aria-hidden="true">
                <i className="fa-solid fa-paper-plane" />
              </div>
              <p className="contact-details__label">Send en mail</p>
              <p className="contact-details__value">4000@dinmaegler.com</p>
            </div>

            <div className="contact-details__item">
              <div className="contact-details__icon" aria-hidden="true">
                <i className="fa-solid fa-location-dot" />
              </div>
              <p className="contact-details__label">Butik</p>
              <p className="contact-details__value">
                Stændertorvet 78, 4000 Roskilde
              </p>
            </div>
          </section>
        </div>

        <iframe
          className="kontakt-page__map"
          title="Kort over butikken"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d913.0258557000674!2d90.37300684976947!3d23.743691072662163!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3755bf4b6ad74cc5%3A0x515306dd4f339496!2sKFC%20Dhanmondi!5e0!3m2!1sen!2sdk!4v1797237742988!5m2!1sen!2sdk"
        />
      </div>
    </main>
  );
}
