import Image from "next/image";
import { api } from "@/lib/api";
import BoligMedieViser from "./BoligMedieViser";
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

export default function Detaljeside({ home }) {
  const descriptionParagraphs = home.description
    .replace(/\\n/g, "\n")
    .split(/\n+/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);

  return (
    <main className="house-detail">
      <div className="house-detail__container">
        <BoligMedieViser home={home} priceLabel={formatPrice(home.price)} />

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