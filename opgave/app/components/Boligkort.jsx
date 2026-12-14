"use client";

import Image from "next/image";
import Link from "next/link";
import { api } from "@/lib/api";
import FavoriteButton from "./FavoriteButton";

const formatPrice = (price) =>
  new Intl.NumberFormat("da-DK", {
    style: "currency",
    currency: "DKK",
    maximumFractionDigits: 0,
  }).format(price);

export default function Boligkort({ home }) {
  return (
    <article className="boliger-card">
      <Link
        className="boliger-card__link"
        href={`/bolig/${encodeURIComponent(home.slug)}`}
      >
        <div className="boliger-card__image">
          <Image
            src={api.imageUrl(home.thumbnail.path)}
            alt={`Bolig på ${home.address1}`}
            fill
            sizes="(max-width: 700px) 100vw, 50vw"
          />
        </div>
        <div className="boliger-card__body">
          <h3 className="boliger-card__address">
            {home.address1}
            {home.address2 && <> · {home.address2}</>}
          </h3>
          <p className="boliger-card__location">
            {home.postalcode} {home.city}
          </p>
          <p className="boliger-card__type">
            <strong>{home.type}</strong>
            <span aria-hidden="true"> · </span>
            Ejerudgift: {formatPrice(home.cost)}
          </p>
          <div className="boliger-card__details">
            <span className="boliger-card__energy">{home.energylabel}</span>
            <span>{home.rooms} værelser</span>
            <strong className="boliger-card__price">
              {formatPrice(home.price)}
            </strong>
          </div>
        </div>
      </Link>
      <FavoriteButton
        className="favorite-control--card"
        homeId={home.id}
        homeName={home.address1}
      />
    </article>
  );
}
