import Image from "next/image";
// import Link from "next/link";
import { api } from "@/lib/api";
import MedarbejderKontaktForm from "./MedarbejderKontaktForm";
import "./MedarbejderProfil.css";

export default function MedarbejderProfil({ agent }) {
  const paragraphs = agent.description
    .replace(/\\n/g, "\n")
    .split(/\n+/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);

  return (
    <main className="agent-profile">
      <header className="agent-profile__banner">
        <h1>Kontakt en medarbejder</h1>
      </header>

      <div className="agent-profile__layout">
        <div className="agent-profile__main">
          <section className="agent-profile__card" aria-label={agent.name}>
            <div className="agent-profile__image">
              <Image
                src={api.imageUrl(agent.image.path)}
                alt={agent.name}
                fill
                priority
                sizes="(max-width: 700px) 100vw, 260px"
              />
            </div>
            <div className="agent-profile__details">
              <h2>{agent.name}</h2>
              <p>{agent.title}</p>
              <a href={`tel:${agent.phone.replace(/[^\d+]/g, "")}`}>
                {agent.phone}
              </a>
              <a href={`mailto:${agent.email}`}>{agent.email}</a>
            </div>
          </section>

          <section className="agent-profile__about">
            <h2>Om {agent.name}</h2>
            {paragraphs.map((paragraph, index) => (
              <p key={`${index}-${paragraph.slice(0, 20)}`}>{paragraph}</p>
            ))}
          </section>

          <MedarbejderKontaktForm agentName={agent.name} />
        </div>

        <aside className="agent-profile__sidebar">
          
          <div className="agent-profile__callout">
            <h2>Find The Best Property
For Rent Or Buy</h2>
            <span>Call Us Now</span>
            <p>+00 123 456 789</p>
          </div>
        </aside>
      </div>
    </main>
  );
}
