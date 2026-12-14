import { Suspense } from "react";
import { notFound } from "next/navigation";
import Navtop from "@/app/components/NavTop";
import Fotter from "@/app/components/Fotter";
import MedarbejderProfil from "@/app/components/MedarbejderProfil";
import { ApiError, api } from "@/lib/api";

async function AgentDetails({ params }) {
  const { slug } = await params;
  let agent;

  try {
    agent = await api.agents.bySlug(slug);
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) {
      notFound();
    }

    throw error;
  }

  return <MedarbejderProfil agent={agent} />;
}

function AgentFallback() {
  return (
    <main className="agent-profile" aria-busy="true">
      <header className="agent-profile__banner">
        <h1>Henter medarbejder...</h1>
      </header>
      <p className="agent-profile__loading">Henter medarbejderoplysninger...</p>
    </main>
  );
}

export default function MedarbejderPage({ params }) {
  return (
    <>
      <Navtop />
      <Suspense fallback={<AgentFallback />}>
        <AgentDetails params={params} />
      </Suspense>
      <Fotter />
    </>
  );
}
