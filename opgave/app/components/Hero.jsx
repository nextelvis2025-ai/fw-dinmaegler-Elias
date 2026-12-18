import { Suspense } from "react";
import Image from "next/image";
import { api } from "@/lib/api";
import "./Hero.css";

function HeroFallback() {
  return (
    <section className="hero" aria-labelledby="hero-title" aria-busy="true">
      <div className="hero__scrim" aria-hidden="true" />
      <div className="hero__content">
        <h1 className="hero__title" id="hero-title">
          Søg efter din drømmebolig
        </h1>
        <div className="hero__search-box hero__search-box--loading">
          <p className="hero__statistics">Henter boliger til salg...</p>
        </div>
      </div>
    </section>
  );
}

async function HeroContent() {
  const [featuredHome, { count }] = await Promise.all([
  api.homes.bySlug("norensvejen-23"),
  api.homes.count(),
]);

const backgroundImage = featuredHome.images[0];

  return (
    <section className="hero" aria-labelledby="hero-title">
      {backgroundImage && (
        <Image
          className="hero__image"
          src={api.imageUrl(backgroundImage.path)}
          alt=""
          fill
          preload
          sizes="100vw"
        />
      )}
      <div className="hero__scrim" aria-hidden="true" />
      <div className="hero__content">
        <h1 className="hero__title" id="hero-title">
          Søg efter din drømmebolig
        </h1>
        <div className="hero__search-box">
          <p className="hero__statistics">
            <span>Søg</span> blandt{" "}
            <strong>{count.toLocaleString("da-DK")}</strong> boliger til salg i{" "}
            <strong>74</strong> butikker
          </p>
          <label className="hero__label" htmlFor="hero-search">
            Hvad skal din næste bolig indeholde
          </label>
          <div className="hero__search">
            <input
              className="hero__input"
              id="hero-search"
              type="search"
              placeholder="Søg på fx. glaskeramisk komfur, bryggers, kælder eller lignende"
            />
            <button className="hero__button" type="button">
              Søg
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Hero() {
  return (
    <Suspense fallback={<HeroFallback />}>
      <HeroContent />
    </Suspense>
  );
}