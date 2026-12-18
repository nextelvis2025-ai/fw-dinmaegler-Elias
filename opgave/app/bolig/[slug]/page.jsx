import { Suspense } from "react";
import { notFound } from "next/navigation";
import Navtop from "@/app/components/NavTop";
import Detaljeside from "@/app/components/Detaljeside";
import Fotter from "@/app/components/Fotter";
import { ApiError, api } from "@/lib/api";

async function HomeDetail({ params }) {
  const { slug } = await params;
  let home;

  try {
    home = await api.homes.bySlug(slug);
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) {
      notFound();
    }

    throw error;
  }

  return <Detaljeside home={home} />;
}

function DetailFallback() {
  return (
    <main className="house-detail" aria-busy="true">
      <div className="house-detail__container">
        <div className="house-detail__loading-image" />
        <p className="house-detail__loading-text">Henter boligoplysninger...</p>
      </div>
    </main>
  );
}

export default function HousePage({ params }) {
  return (
    <>
      <Navtop />
      {/* Fetch and render the API-backed Detaljeside in the page content. */}
      <Suspense fallback={<DetailFallback />}>
        <HomeDetail params={params} />
      </Suspense>
      {/* This sibling renders after Detaljeside, so the footer follows the details. */}
      <Fotter />
    </>
  );
}
