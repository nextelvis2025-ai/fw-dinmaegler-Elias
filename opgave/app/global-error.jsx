"use client";

import { useEffect } from "react";
import Script from "next/script";
import "./globals.css";
import "./components/ErrorPage.css";
import "./components/NavTop.css";
import "./components/Fotter.css";
import Navtop from "./components/NavTop";
import Fotter from "./components/Fotter";
import ErrorPage from "./components/ErrorPage";
import { FavoritesProvider } from "@/lib/favorites-context";

export default function GlobalError({ error, retry }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <html lang="da">
      <body className="min-h-full flex flex-col">
        <FavoritesProvider>
          <Navtop />
          <ErrorPage
            title="Hov!"
            message="Noget gik galt under indlæsningen. Prøv igen, eller gå tilbage til forsiden."
            actionLabel="Prøv igen"
            onRetry={retry}
          />
          <Fotter />
        </FavoritesProvider>
        <Script
          src="https://kit.fontawesome.com/b9d7df8302.js"
          crossOrigin="anonymous"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
