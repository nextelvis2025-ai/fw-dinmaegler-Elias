import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { api } from "@/lib/api";
import "./Medarbejdere.css";

function chooseRandomAgents(agents, amount) {
  const shuffled = [...agents];

  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const randomIndex = Math.floor(Math.random() * (index + 1));
    [shuffled[index], shuffled[randomIndex]] = [
      shuffled[randomIndex],
      shuffled[index],
    ];
  }

  return shuffled.slice(0, amount);
}

function AgentCards({ agents, randomize }) {
  const displayedAgents = randomize ? chooseRandomAgents(agents, 3) : agents;

  return (
    <div className="medarbejdere__grid">
      {displayedAgents.map((agent) => (
        <article className="medarbejder-card" key={agent.id}>
          <Link
            className="medarbejder-card__link"
            href={`/Arbejdere/${encodeURIComponent(agent.slug)}`}
          >
            <div className="medarbejder-card__image">
              <Image
                src={api.imageUrl(agent.image.path)}
                alt={agent.name}
                fill
                sizes="(max-width: 700px) 100vw, (max-width: 1000px) 50vw, 33vw"
              />
            </div>
            <div className="medarbejder-card__body">
              <h3 className="medarbejder-card__name">{agent.name}</h3>
              <p className="medarbejder-card__title">{agent.title}</p>
            </div>
          </Link>
        </article>
      ))}
    </div>
  );
}

function MedarbejdereFallback() {
  return (
    <div
      className="medarbejdere__grid"
      aria-label="Henter medarbejdere"
      aria-busy="true"
    >
      {[1, 2, 3].map((item) => (
        <div
          className="medarbejder-card medarbejder-card--loading"
          key={item}
        />
      ))}
    </div>
  );
}

async function MedarbejdereList({ randomize }) {
  const agents = await api.agents.list();
  return <AgentCards agents={agents} randomize={randomize} />;
}

export default function Medarbejdere({ randomize = true }) {
  return (
    <section
      className="medarbejdere"
      aria-labelledby="medarbejdere-title"
    >
      <div className="medarbejdere__inner">
        
        <Suspense fallback={<MedarbejdereFallback />}>
          <MedarbejdereList randomize={randomize} />
        </Suspense>
      </div>
    </section>
  );
}