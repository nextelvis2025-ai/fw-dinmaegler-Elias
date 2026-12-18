"use client";

import { useEffect } from "react";
import Navtop from "./components/NavTop";
import Fotter from "./components/Fotter";
import ErrorPage from "./components/ErrorPage";

export default function Error({ error, retry }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <>
      <Navtop />
      <ErrorPage
        title="Hov!"
        message="Noget gik galt under indlæsningen. Prøv igen, eller gå tilbage til forsiden."
        actionLabel="Prøv igen"
        onRetry={retry}
      />
      <Fotter />
    </>
  );
}
