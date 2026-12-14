"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useFavorites } from "@/lib/favorites-context";
import { useHydrated } from "@/lib/use-hydrated";
import "./FavoriteButton.css";

export default function FavoriteButton({
  homeId,
  homeName = "denne bolig",
  className = "",
}) {
  const router = useRouter();
  const hasHydrated = useHydrated();
  const {
    authReady,
    isAuthenticated,
    isFavorite,
    isLoading,
    loadError,
    toggleFavorite,
  } = useFavorites();
  const [isSaving, setIsSaving] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const clientIsAuthenticated = hasHydrated && isAuthenticated;
  const saved = clientIsAuthenticated && isFavorite(homeId);
  const disabled =
    !hasHydrated ||
    !authReady ||
    isSaving ||
    (clientIsAuthenticated && (isLoading || Boolean(loadError)));

  async function handleClick() {
    if (!clientIsAuthenticated) {
      router.push("/Logind");
      return;
    }

    setErrorMessage("");
    setIsSaving(true);
    try {
      await toggleFavorite(homeId);
    } catch (error) {
      setErrorMessage(
        error instanceof Error
          ? error.message
          : "Kunne ikke opdatere dine favoritter.",
      );
    } finally {
      setIsSaving(false);
    }
  }

  const label = !clientIsAuthenticated
    ? `Log ind for at gemme ${homeName}`
    : saved
      ? `Fjern ${homeName} fra favoritter`
      : `Gem ${homeName} som favorit`;

  return (
    <span className={`favorite-control ${className}`.trim()}>
      <button
        className={`favorite-button${saved ? " favorite-button--saved" : ""}`}
        type="button"
        aria-label={label}
        aria-pressed={saved}
        title={label}
        disabled={disabled}
        onClick={handleClick}
      >
        <i className="fa-solid fa-heart" aria-hidden="true" />
      </button>
      {(errorMessage || (clientIsAuthenticated && loadError)) && (
        <span className="favorite-button__feedback" role="alert">
          {errorMessage || loadError}
        </span>
      )}
    </span>
  );
}
