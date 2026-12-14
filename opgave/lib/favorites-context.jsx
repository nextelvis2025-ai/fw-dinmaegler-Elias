"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import { api } from "@/lib/api";

const FavoritesContext = createContext(null);
const AUTH_CHANGED_EVENT = "dinmaegler-auth-changed";
const EMPTY_FAVORITE_IDS = new Set();

function getHomeId(favorite) {
  if (typeof favorite === "string") {
    return favorite;
  }

  if (typeof favorite !== "object" || favorite === null) {
    return null;
  }

  const home =
    favorite.home && typeof favorite.home === "object"
      ? favorite.home
      : favorite.house && typeof favorite.house === "object"
        ? favorite.house
        : null;
  const id =
    favorite.homeId ??
    favorite.home_id ??
    favorite.houseId ??
    (typeof favorite.home === "string" ? favorite.home : null) ??
    home?.id ??
    favorite.id;

  return typeof id === "string" ? id : null;
}

function getFavoriteIds(favorites) {
  if (!Array.isArray(favorites)) {
    throw new Error("The favorites API returned an invalid list.");
  }

  const ids = favorites.map(getHomeId);
  if (ids.some((id) => !id)) {
    throw new Error("The favorites API returned an item without a home ID.");
  }

  return ids;
}

export function FavoritesProvider({ children }) {
  const [token, setToken] = useState(null);
  const [authReady, setAuthReady] = useState(false);
  const [favoriteIds, setFavoriteIds] = useState(() => new Set());
  const [loadedToken, setLoadedToken] = useState(null);
  const [loadErrorState, setLoadErrorState] = useState(null);

  useEffect(() => {
    function syncToken() {
      setToken(window.sessionStorage.getItem("authToken"));
      setAuthReady(true);
    }

    syncToken();
    window.addEventListener(AUTH_CHANGED_EVENT, syncToken);
    window.addEventListener("storage", syncToken);

    return () => {
      window.removeEventListener(AUTH_CHANGED_EVENT, syncToken);
      window.removeEventListener("storage", syncToken);
    };
  }, []);

  useEffect(() => {
    if (!authReady || !token || loadedToken === token) {
      return;
    }

    let cancelled = false;

    api.favorites
      .list(token)
      .then((favorites) => {
        if (!cancelled) {
          setFavoriteIds(new Set(getFavoriteIds(favorites)));
          setLoadedToken(token);
          setLoadErrorState(null);
        }
      })
      .catch((error) => {
        if (!cancelled) {
          setLoadedToken(token);
          setLoadErrorState({
            token,
            message:
              error instanceof Error
                ? error.message
                : "Kunne ikke hente dine favoritter.",
          });
        }
      });

    return () => {
      cancelled = true;
    };
  }, [authReady, loadedToken, token]);

  const loadError =
    loadErrorState?.token === token ? loadErrorState.message : "";
  const isLoading =
    !authReady || Boolean(token && loadedToken !== token && !loadError);
  const visibleFavoriteIds =
    token && loadedToken === token && !loadError
      ? favoriteIds
      : EMPTY_FAVORITE_IDS;

  const toggleFavorite = useCallback(
    async (homeId) => {
      if (!token) {
        throw new Error("Log ind for at gemme en bolig som favorit.");
      }
      if (loadedToken !== token) {
        throw new Error("Dine favoritter indlæses stadig. Prøv igen om lidt.");
      }

      if (visibleFavoriteIds.has(homeId)) {
        await api.favorites.remove(homeId, token);
        setFavoriteIds((currentIds) => {
          const nextIds = new Set(currentIds);
          nextIds.delete(homeId);
          return nextIds;
        });
      } else {
        await api.favorites.add(homeId, token);
        setFavoriteIds((currentIds) => new Set(currentIds).add(homeId));
      }
    },
    [loadedToken, token, visibleFavoriteIds],
  );

  const value = {
    authReady,
    isAuthenticated: authReady && Boolean(token),
    favoriteIds: visibleFavoriteIds,
    isFavorite: (homeId) => visibleFavoriteIds.has(homeId),
    isLoading,
    loadError,
    toggleFavorite,
  };

  return (
    <FavoritesContext.Provider value={value}>
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites() {
  const context = useContext(FavoritesContext);
  if (!context) {
    throw new Error("useFavorites must be used inside FavoritesProvider.");
  }

  return context;
}
