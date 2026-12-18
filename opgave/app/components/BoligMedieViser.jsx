"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { api } from "@/lib/api";
import FavoriteButton from "./FavoriteButton";

export default function BoligMedieViser({ home, priceLabel }) {
  const images = home.images ?? [];
  const firstImage = images[0];
  const [activeView, setActiveView] = useState(null);
  const [imageIndex, setImageIndex] = useState(0);
  const closeButtonRef = useRef(null);
  const panelRef = useRef(null);
  const triggerRef = useRef(null);

  const openView = (view, event) => {
    if (!activeView) {
      triggerRef.current = event.currentTarget;
    }
    if (view === "gallery") {
      setImageIndex(0);
    }
    setActiveView(view);
  };

  const closeView = () => setActiveView(null);

  useEffect(() => {
    if (!activeView) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    function handleKeyDown(event) {
      if (event.key === "Escape") {
        setActiveView(null);
        return;
      }

      if (event.key === "Tab") {
        const focusableElements =
          panelRef.current?.querySelectorAll("button:not(:disabled), iframe");
        if (!focusableElements?.length) {
          return;
        }

        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];
        if (event.shiftKey && document.activeElement === firstElement) {
          event.preventDefault();
          lastElement.focus();
        } else if (!event.shiftKey && document.activeElement === lastElement) {
          event.preventDefault();
          firstElement.focus();
        }
      }
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      triggerRef.current?.focus();
    };
  }, [activeView]);

  const hasFloorplan = Boolean(home.floorplan?.path);
  const hasLocation = home.lat != null && home.long != null;
  const activeImage = images[imageIndex];
  const mapUrl = hasLocation
    ? `https://maps.google.com/maps?q=${encodeURIComponent(
        `${home.lat},${home.long}`,
      )}&z=15&output=embed`
    : null;

  return (
    <>
      {firstImage && (
        <section className="house-gallery" aria-label="Billeder af boligen">
          <button
            className="house-gallery__main"
            type="button"
            onClick={(event) => openView("gallery", event)}
            aria-label={`Åbn billedgalleri for ${home.address1}`}
          >
            <Image
              src={api.imageUrl(firstImage.path)}
              alt={`${home.type} på ${home.address1}`}
              fill
              priority
              sizes="100vw"
            />
          </button>
        </section>
      )}

      <section className="house-overview" aria-label="Boligens overblik">
        <div className="house-overview__address">
          <h1>{home.address1}</h1>
          <p>
            {home.postalcode} {home.city}
          </p>
        </div>
        <nav className="house-detail__quick-links" aria-label="Boligmedier">
          {images.length > 0 && (
            <button
              type="button"
              onClick={(event) => openView("gallery", event)}
              aria-label="Åbn billedgalleri"
            >
              <i className="fa-solid fa-images" aria-hidden="true" />
            </button>
          )}
          {hasFloorplan && (
            <button
              type="button"
              onClick={(event) => openView("floorplan", event)}
              aria-label="Vis plantegning"
            >
              <i className="fa-solid fa-layer-group" aria-hidden="true" />
            </button>
          )}
          {hasLocation && (
            <button
              type="button"
              onClick={(event) => openView("map", event)}
              aria-label="Vis boligens placering på kort"
            >
              <i className="fa-solid fa-location-dot" aria-hidden="true" />
            </button>
          )}
          <FavoriteButton
            className="favorite-control--detail"
            homeId={home.id}
            homeName={home.address1}
          />
        </nav>
        <p className="house-overview__price">{priceLabel}</p>
      </section>

      {activeView && (
        <div
          className="house-media-overlay"
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              closeView();
            }
          }}
        >
          <section
            ref={panelRef}
            className="house-media-overlay__panel"
            role="dialog"
            aria-modal="true"
            aria-label={
              activeView === "gallery"
                ? "Billedgalleri"
                : activeView === "floorplan"
                  ? "Plantegning"
                  : "Boligens placering på kort"
            }
          >
            <button
              ref={closeButtonRef}
              className="house-media-overlay__close"
              type="button"
              onClick={closeView}
              aria-label="Luk visning"
            >
              <i className="fa-solid fa-xmark" aria-hidden="true" />
            </button>

            <div
              className={`house-media-overlay__content house-media-overlay__content--${activeView}`}
            >
              {activeView === "gallery" && activeImage && (
                <>
                  <Image
                    className="house-media-overlay__image"
                    src={api.imageUrl(activeImage.path)}
                    alt={`${home.type} på ${home.address1}, billede ${
                      imageIndex + 1
                    }`}
                    fill
                    sizes="(max-width: 900px) 96vw, 1100px"
                    priority
                  />
                  {images.length > 1 && (
                    <>
                      <button
                        className="house-media-overlay__arrow house-media-overlay__arrow--previous"
                        type="button"
                        onClick={() =>
                          setImageIndex(
                            (current) =>
                              (current - 1 + images.length) % images.length,
                          )
                        }
                        aria-label="Forrige billede"
                      >
                        <i className="fa-solid fa-chevron-left" aria-hidden="true" />
                      </button>
                      <button
                        className="house-media-overlay__arrow house-media-overlay__arrow--next"
                        type="button"
                        onClick={() =>
                          setImageIndex((current) => (current + 1) % images.length)
                        }
                        aria-label="Næste billede"
                      >
                        <i className="fa-solid fa-chevron-right" aria-hidden="true" />
                      </button>
                      <p className="house-media-overlay__counter" aria-live="polite">
                        {imageIndex + 1} / {images.length}
                      </p>
                    </>
                  )}
                </>
              )}

              {activeView === "floorplan" && hasFloorplan && (
                <Image
                  className="house-media-overlay__image house-media-overlay__image--contain"
                  src={api.imageUrl(home.floorplan.path)}
                  alt={`Plantegning for ${home.address1}`}
                  fill
                  sizes="(max-width: 900px) 96vw, 1100px"
                />
              )}

              {activeView === "map" && mapUrl && (
                <iframe
                  className="house-media-overlay__map"
                  src={mapUrl}
                  title={`Kort over ${home.address1}, ${home.city}`}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              )}
            </div>

            <nav className="house-media-overlay__toolbar" aria-label="Boligmedier">
              {images.length > 0 && (
                <button
                  className={activeView === "gallery" ? "is-active" : ""}
                  type="button"
                  onClick={(event) => openView("gallery", event)}
                  aria-label="Vis billedgalleri"
                  aria-pressed={activeView === "gallery"}
                >
                  <i className="fa-solid fa-images" aria-hidden="true" />
                </button>
              )}
              {hasFloorplan && (
                <button
                  className={activeView === "floorplan" ? "is-active" : ""}
                  type="button"
                  onClick={(event) => openView("floorplan", event)}
                  aria-label="Vis plantegning"
                  aria-pressed={activeView === "floorplan"}
                >
                  <i className="fa-solid fa-layer-group" aria-hidden="true" />
                </button>
              )}
              {hasLocation && (
                <button
                  className={activeView === "map" ? "is-active" : ""}
                  type="button"
                  onClick={(event) => openView("map", event)}
                  aria-label="Vis kort"
                  aria-pressed={activeView === "map"}
                >
                  <i className="fa-solid fa-location-dot" aria-hidden="true" />
                </button>
              )}
              <FavoriteButton
                homeId={home.id}
                homeName={home.address1}
                className="favorite-control--overlay"
              />
            </nav>
          </section>
        </div>
      )}
    </>
  );
}
