import Navtop from "./components/NavTop";
import Fotter from "./components/Fotter";
import ErrorPage from "./components/ErrorPage";

export const metadata = {
  title: "Siden blev ikke fundet | Din Mægler",
  description: "Den ønskede side kunne ikke findes.",
};

export default function NotFound() {
  return (
    <>
      <Navtop />
      <ErrorPage
        title="404"
        message="Der er desværre ikke fundet noget på denne adresse."
        actionHref="/"
        actionLabel="Tilbage til forsiden"
      />
      <Fotter />
    </>
  );
}
