"use client";
 
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { ApiError, api } from "@/lib/api";
import "./LogInd.css"
 
function getAuthToken(response) {
  const token =
    response?.token ??
    response?.accessToken ??
    response?.user?.token ??
    response?.user?.accessToken;

  return typeof token === "string" && token ? token : null;
}
 
export default function LogIn({ initialMode = "login" }) {
  const router = useRouter();
  const [isRegistering, setIsRegistering] = useState(initialMode === "register");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
 
  async function handleSubmit(event) {
    event.preventDefault();
    setErrorMessage("");
    setSuccessMessage("");
    setIsSubmitting(true);
 
    const form = event.currentTarget;
    const formData = new FormData(form);
    const email = String(formData.get("email") ?? "").trim();
    const password = String(formData.get("password") ?? "");
    const name = String(formData.get("name") ?? "").trim();
    const confirmPassword = String(formData.get("confirmPassword") ?? "");
 
    try {
      if (isRegistering) {
        if (password !== confirmPassword) {
          throw new Error("Adgangskoderne er ikke ens.");
        }

        const response = await api.auth.register({ name, email, password });
        form.reset();

        const token = getAuthToken(response);
        if (token) {
          sessionStorage.setItem("authToken", token);
          window.dispatchEvent(new Event("dinmaegler-auth-changed"));
          router.replace("/");
        } else {
          setIsRegistering(false);
          setSuccessMessage(
            "Din konto er oprettet. Log ind med din email og adgangskode.",
          );
        }
      } else {
        const response = await api.auth.login({ email, password });
        const token = getAuthToken(response);

        if (!token) {
          throw new Error("Login lykkedes ikke: API'et returnerede ingen token.");
        }

        sessionStorage.setItem("authToken", token);
        window.dispatchEvent(new Event("dinmaegler-auth-changed"));
        router.replace("/");
      }
    } catch (error) {
      setErrorMessage(
        error instanceof ApiError
          ? error.message
          : error instanceof Error
            ? error.message
            : "Der opstod en fejl. Prøv igen.",
      );
    } finally {
      setIsSubmitting(false);
    }
  }
 
  return (
    <article className="login-wrapper">
      <article className="login-header">
        <h2>{isRegistering ? "Opret bruger" : "Log ind"}</h2>
      </article>
      <article className="login">
        <h1>{isRegistering ? "Opret en konto" : "Log ind på din konto"}</h1>
 
        <form onSubmit={handleSubmit}>
          {isRegistering && (
            <div className="form-flex">
              <label htmlFor="name">Navn</label>
              <input
                id="name"
                name="name"
                type="text"
                placeholder="Dit navn"
                autoComplete="name"
                required
                disabled={isSubmitting}
              />
            </div>
          )}
          <div className="form-flex">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              name="email"
              type="email"
              placeholder="Email"
              autoComplete="email"
              required
              disabled={isSubmitting}
            />
          </div>
 
          <div className="form-flex">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              name="password"
              type="password"
              placeholder="Password"
              autoComplete={isRegistering ? "new-password" : "current-password"}
              minLength={isRegistering ? 6 : undefined}
              required
              disabled={isSubmitting}
            />
          </div>

          {isRegistering && (
            <div className="form-flex">
              <label htmlFor="confirmPassword">Gentag password</label>
              <input
                id="confirmPassword"
                name="confirmPassword"
                type="password"
                placeholder="Gentag password"
                autoComplete="new-password"
                minLength={6}
                required
                disabled={isSubmitting}
              />
            </div>
          )}
 
          {errorMessage && (
            <p className="login-feedback login-feedback--error" role="alert">
              {errorMessage}
            </p>
          )}
          {successMessage && (
            <p className="login-feedback login-feedback--success" role="status">
              {successMessage}
            </p>
          )}
 
          <button type="submit" disabled={isSubmitting}>
            {isSubmitting
              ? isRegistering
                ? "Opretter konto..."
                : "Logger ind..."
              : isRegistering
                ? "Opret konto"
                : "Log ind"}
          </button>
        </form>
        {!isRegistering && (
          <section className="social-login">
            <p>Log ind med</p>
            <div className="social-login-buttons">
              <button className="social-google" type="button">
                Google
              </button>
              <button className="social-facebook" type="button">
                Facebook
              </button>
              <button className="social-twitter" type="button">
                Twitter
              </button>
            </div>
          </section>
        )}
        <p className="login-register-link">
          {isRegistering ? (
            <>
              Har du allerede en konto? <Link href="/Logind">Log ind.</Link>
            </>
          ) : (
            <>
              Har du ikke en konto? <Link href="/register">Opret bruger.</Link>
            </>
          )}
        </p>
      </article>
    </article>
  );
}