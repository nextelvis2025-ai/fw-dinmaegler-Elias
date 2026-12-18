"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useFavorites } from "@/lib/favorites-context";
import { useHydrated } from "@/lib/use-hydrated";
import "./NavTop.css";

export default function Navtop() {
  const router = useRouter();
  const hasHydrated = useHydrated();
  const { authReady, isAuthenticated } = useFavorites();
  const clientIsAuthenticated =
    hasHydrated && authReady && isAuthenticated;

  function handleLogout() {
    window.sessionStorage.removeItem("authToken");
    window.dispatchEvent(new Event("dinmaegler-auth-changed"));
    router.replace("/");
  }

  return (
    <header className="site-header">
      <nav className="navtopBlue" aria-label="Kontaktoplysninger">
        <div className="navtopBlue__grid">
          <div className="navtopBlue__item navtopBlue__email">
            <i className="fa-solid fa-paper-plane" aria-hidden="true" />
            <span>4000@dinmaegler.com</span>
          </div>
          <div className="navtopBlue__item navtopBlue__phone">
            <i className="fa-solid fa-phone" aria-hidden="true" />
            <span>+45 7070 4000</span>
          </div>
          {clientIsAuthenticated ? (
            <button
              className="navtopBlue__item navtopBlue__login"
              type="button"
              onClick={handleLogout}
            >
              <i className="fa-solid fa-user" aria-hidden="true" />
              <span>Log ud</span>
            </button>
          ) : (
            <Link className="navtopBlue__item navtopBlue__login" href="/Logind">
              <i className="fa-solid fa-user" aria-hidden="true" />
              <span>Log ind</span>
            </Link>
          )}
        </div>
      </nav>

      <nav className="navtop" aria-label="Hovednavigation">
        <Link className="navtop__logo" href="/" aria-label="Din Mægler - Forside">
          <img src="/content/Logo.png" alt="Din Mægler" />
        </Link>
        <div className="navtop__links">
          <Link href="/BoligSalg">Boliger til salg</Link>
          <Link href="/Arbejdere">Mæglere</Link>
          {clientIsAuthenticated && (
            <Link href="/favoritter">Mine favoritter</Link>
          )}
          <Link href="/KontaktOs">Kontakt os</Link>
        </div>
      </nav>
    </header>
  );
}
