"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { api } from "@/lib/api";
import { useFavorites } from "@/lib/favorites-context";
import { useHydrated } from "@/lib/use-hydrated";
import Boligkort from "./Boligkort";
import "./Boliger.css";
import "./FavoriteList.css";

export default function FavoriteList() {
  const hasHydrated = useHydrated();
  const {
    authReady,
    isAuthenticated,
    favoriteIds,
    isLoading: favoritesLoading,
    loadError,
  } = useFavorites();
  const [homeResult, setHomeResult] = useState({
    favoriteIdsKey: "",
    homes: [],
    error: "",
  });
  const favoriteIdsArray = useMemo(
    () => Array.from(favoriteIds).sort(),
    [favoriteIds],
  );
  const favoriteIdsKey = JSON.stringify(favoriteIdsArray);
  const clientAuthReady = hasHydrated && authReady;
  const clientIsAuthenticated = hasHydrated && isAuthenticated;

  useEffect(() => {
    if (
      !clientAuthReady ||
      !clientIsAuthenticated ||
      favoritesLoading ||
      loadError ||
      favoriteIdsArray.length === 0
    ) {
      return;
    }

    let cancelled = false;

    api.homes
      .list({ limit: 100 })
      .then((allHomes) => {
        if (!cancelled) {
          const currentFavorites = new Set(favoriteIdsArray);
          setHomeResult({
            favoriteIdsKey,
            homes: allHomes.filter((home) => currentFavorites.has(home.id)),
            error: "",
          });
        }
      })
      .catch((error) => {
        if (!cancelled) {
          setHomeResult({
            favoriteIdsKey,
            homes: [],
            error:
              error instanceof Error
                ? error.message
                : "Kunne ikke hente dine favoritboliger.",
          });
        }
      });

    return () => {
      cancelled = true;
    };
  }, [
    authReady,
    favoriteIds,
    favoritesLoading,
    clientAuthReady,
    clientIsAuthenticated,
    favoriteIdsArray,
    favoriteIdsKey,
    loadError,
  ]);

  const isLoadingHomes =
    favoriteIdsArray.length > 0 &&
    homeResult.favoriteIdsKey !== favoriteIdsKey;

  return (
    <main className="favorite-list">
      <div className="favorite-list__inner">
        <h1>Mine favoritter</h1>
        {!clientAuthReady ? (
          <p role="status">Kontrollerer login...</p>
        ) : !clientIsAuthenticated ? (
          <p>
            Du skal <Link href="/Logind">logge ind</Link> for at se dine
            favoritboliger.
          </p>
        ) : loadError ? (
          <p className="favorite-list__error" role="alert">
            {loadError}
          </p>
        ) : favoritesLoading || isLoadingHomes ? (
          <p role="status">Henter dine favoritboliger...</p>
        ) : homeResult.error && homeResult.favoriteIdsKey === favoriteIdsKey ? (
          <p className="favorite-list__error" role="alert">
            {homeResult.error}
          </p>
        ) : favoriteIdsArray.length === 0 ? (
          <p>Du har ikke gemt nogen favoritboliger endnu.</p>
        ) : homeResult.homes.length > 0 ? (
          <div className="Boligerparent">
            {homeResult.homes.map((home) => (
              <Boligkort key={home.id} home={home} />
            ))}
          </div>
        ) : (
          <p>Kunne ikke finde dine favoritboliger blandt boligerne til salg.</p>
        )}
      </div>
    </main>
  );
}
