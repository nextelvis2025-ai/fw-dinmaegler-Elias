import Image from "next/image";
import { api } from "@/lib/api";
import FavoriteButton from "./FavoriteButton";
import "./Detaljeside.css";

const formatPrice = (price) =>
  `Kr. ${new Intl.NumberFormat("da-DK", {
    maximumFractionDigits: 0,
  }).format(price)}`;

function Fact({ label, value }) {
  if (value === undefined || value === null || value === "") {
    return null;
  }

  return (
    <div className="house-detail__fact">
      <dt>{label}</dt>
      <dd>{value}</dd>
    </div>
  );
}

// The route supplies the shared header and footer around this property content.
export default function Detaljeside({ home }) {
  const [mainImage] = home.images;
  const mainImageUrl = mainImage ? api.imageUrl(mainImage.path) : null;
  const floorplanUrl = home.floorplan
    ? api.imageUrl(home.floorplan.path)
    : null;
  const descriptionParagraphs = home.description
    .replace(/\\n/g, "\n")
    .split(/\n+/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);

  return (
    <main className="house-detail">
      {mainImage && (
        <section className="house-gallery" aria-label="Billeder af boligen">
          <a
            className="house-gallery__main"
            href={mainImageUrl}
            target="_blank"
            rel="noreferrer"
            aria-label={`Åbn stort billede af ${home.address1}`}
          >
            <Image
              src={mainImageUrl}
              alt={`${home.type} på ${home.address1}`}
              fill
              priority
              sizes="100vw"
            />
          </a>
        </section>
      )}

      <div className="house-detail__container">
        <section className="house-overview" aria-label="Boligens overblik">
          <div className="house-overview__address">
            <h1>{home.address1}</h1>
            <p>
              {home.postalcode} {home.city}
            </p>
          </div>
          <nav className="house-detail__quick-links" aria-label="Boliglinks">
            {mainImage && (
              <a
                href={mainImageUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="Åbn boligbilledet"
              >
                <i className="fa-solid fa-images"></i>
              </a>
            )}
            {home.floorplan && (
              <a
                href={floorplanUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="Åbn plantegningen"
              >
                <i className="fa-solid fa-layer-group"></i>
              </a>
            )}
            {home.lat != null && home.long != null && (
              <a
                href={`https://www.google.com/maps?q=${home.lat},${home.long}`}
                target="_blank"
                rel="noreferrer"
                aria-label="Vis boligens placering på kort"
              >
                <i className="fa-solid fa-location-dot"></i>
              </a>
            )}
            <FavoriteButton
              className="favorite-control--detail"
              homeId={home.id}
              homeName={home.address1}
            />
          </nav>
          <p className="house-overview__price">{formatPrice(home.price)}</p>
        </section>

        <section
          className="house-facts"
          id="boligfakta"
          aria-labelledby="house-facts-title"
        >
          <h2 id="house-facts-title">Boligfakta</h2>
          <div className="house-facts__grid">
            <dl>
              <Fact label="Boligtype" value={home.type} />
              <Fact
                label="Boligareal"
                value={
                  home.livingspace != null ? `${home.livingspace} m²` : null
                }
              />
              <Fact
                label="Grundareal"
                value={home.lotsize != null ? `${home.lotsize} m²` : null}
              />
              <Fact label="Værelser" value={home.rooms} />
            </dl>
            <dl>
              <Fact
                label="Kælder"
                value={
                  home.basementsize != null ? `${home.basementsize} m²` : null
                }
              />
              <Fact label="Byggeår" value={home.built} />
              <Fact label="Ombygget" value={home.remodel} />
              <Fact label="Energimærke" value={home.energylabel} />
            </dl>
            <dl>
              <Fact label="Udbetaling" value={formatPrice(home.payment)} />
              <Fact label="Brutto" value={`${formatPrice(home.gross)} / md.`} />
              <Fact label="Netto" value={`${formatPrice(home.netto)} / md.`} />
              <Fact
                label="Ejerudgift"
                value={`${formatPrice(home.cost)} / md.`}
              />
            </dl>
          </div>
        </section>

        <div className="house-detail__lower">
          <section
            className="house-description"
            aria-labelledby="house-description-title"
          >
            <h2 id="house-description-title">Beskrivelse</h2>
            {descriptionParagraphs.map((paragraph, index) => (
              <p key={`${index}-${paragraph.slice(0, 20)}`}>{paragraph}</p>
            ))}
          </section>

          <aside
            className="house-agent"
            aria-labelledby="house-agent-title"
          >
            <h2 id="house-agent-title">Ansvarlig mægler</h2>
            <div className="house-agent__card">
              <div className="house-agent__image">
                <Image
                  src={api.imageUrl(home.agent.image.path)}
                  alt={home.agent.name}
                  fill
                  sizes="120px"
                />
              </div>
              <div className="house-agent__info">
                <h3>{home.agent.name}</h3>
                <p>{home.agent.title}</p>
                <a href={`tel:${home.agent.phone.replace(/[^\d+]/g, "")}`}>
                  {home.agent.phone}
                </a>
                <a href={`mailto:${home.agent.email}`}>
                  {home.agent.email}
                </a>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}