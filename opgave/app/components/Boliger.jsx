import { Suspense } from "react";
import { api } from "@/lib/api";
import Boligkort from "./Boligkort";
import "./Boliger.css";

function BoligerFallback() {
  return (
    <section className="boliger" aria-labelledby="boliger-title" aria-busy="true">
      <div className="boliger__inner">
        <h2 className="boliger__title" id="boliger-title">
          Udvalgte boliger
        </h2>
        <p className="boliger__intro">Henter boliger til salg...</p>
        <div className="Boligerparent" aria-hidden="true">
          {[1, 2, 3, 4].map((item) => (
            <div className="boliger-card boliger-card--loading" key={item} />
          ))}
        </div>
      </div>
    </section>
  );
}

async function BoligerContent() {
  const homes = await api.homes.list({ limit: 4 });

  return (
    <section className="boliger" aria-labelledby="boliger-title">
      <div className="boliger__inner">


        

        {homes.length > 0 ? (
          <div className="Boligerparent">
            {homes.map((home) => (
              <Boligkort key={home.id} home={home} />
            ))}
          </div>
        ) : (
          <p className="boliger__empty">Der er ingen boliger til salg lige nu.</p>
        )}
      </div>
    </section>
  );
}

export default function Boliger() {
  return (
    <Suspense fallback={<BoligerFallback />}>
      <BoligerContent />
    </Suspense>
  );
}
