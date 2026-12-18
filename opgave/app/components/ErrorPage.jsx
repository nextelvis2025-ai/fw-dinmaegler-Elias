"use client";

import Link from "next/link";
import "./ErrorPage.css";

export default function ErrorPage({
  title = "Hov!",
  message = "Det ser ud til, at noget gik galt.",
  actionHref = "/",
  actionLabel = "Tilbage til forsiden",
  onRetry,
}) {
  return (
    <main className="error-page" aria-labelledby="error-page-title">
      <div className="error-page__inner">
        <h1 className="error-page__title" id="error-page-title">
          {title}
        </h1>
        <p className="error-page__message">{message}</p>
        {onRetry ? (
          <button className="error-page__button" type="button" onClick={onRetry}>
            {actionLabel}
          </button>
        ) : (
          <Link className="error-page__button" href={actionHref}>
            {actionLabel}
          </Link>
        )}
      </div>
    </main>
  );
}
